"""
GUI berbasis web (Modern Academic Elegance) untuk Sistem Manajemen Akademik — Kelompok 4.

Backend memakai modul bawaan Python (http.server, json) sehingga TIDAK membutuhkan
library eksternal. Seluruh operasi data tetap dijalankan oleh AcademicSystem beserta
7 struktur data buatan sendiri; frontend (folder gui/) hanya bertugas menampilkan.

Cara menjalankan:
    python gui_server.py               # lalu buka http://localhost:8000
    python gui_server.py --port 9000   # ganti port
    python gui_server.py --seed        # langsung muat data simulasi
"""
import argparse
import json
import os
import platform
import sys
import threading
import webbrowser
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlparse

import benchmark
from academic_system import AcademicSystem

GUI_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "gui")

sistem = AcademicSystem()
kunci = threading.Lock()  # satu permintaan mengubah data pada satu waktu


class ApiError(Exception):
    def __init__(self, message: str, status: int = 400):
        super().__init__(message)
        self.status = status


# ---------------------------------------------------------------------------
# Helper validasi input & serialisasi objek model ke JSON
# ---------------------------------------------------------------------------
def ambil_teks(data: dict, key: str, wajib: bool = True) -> str:
    nilai = str(data.get(key, "") or "").strip()
    if wajib and not nilai:
        raise ApiError(f"Field '{key}' tidak boleh kosong.")
    return nilai


def ambil_int(data: dict, key: str, wajib: bool = True):
    mentah = str(data.get(key, "") or "").strip()
    if not mentah:
        if wajib:
            raise ApiError(f"Field '{key}' tidak boleh kosong.")
        return None
    try:
        return int(mentah)
    except ValueError:
        raise ApiError(f"Field '{key}' harus berupa bilangan bulat.")


def hasil(pasangan) -> dict:
    ok, pesan = pasangan
    return {"ok": bool(ok), "message": pesan}


def mhs_dict(m) -> dict:
    return {"nim": m.nim, "nama": m.nama, "prodi": m.prodi, "semester": m.semester}


def mk_dict(m) -> dict:
    return {"kode_mk": m.kode_mk, "nama": m.nama, "sks": m.sks}


def dosen_dict(d) -> dict:
    return {"id_dosen": d.id_dosen, "nama": d.nama, "bidang_keahlian": d.bidang_keahlian}


def krs_dict(k) -> dict:
    mhs = sistem.cari_mahasiswa(k.nim)
    mk = sistem.cari_matkul(k.kode_mk)
    return {
        "id_krs": k.id_krs,
        "nim": k.nim,
        "nama_mhs": mhs.nama if mhs else "-",
        "kode_mk": k.kode_mk,
        "nama_mk": mk.nama if mk else "-",
        "semester": k.semester,
        "status": k.status,
    }


def riwayat_dict(r) -> dict:
    return {
        "timestamp": r.timestamp,
        "id_krs": r.id_krs,
        "nim": r.nim,
        "kode_mk": r.kode_mk,
        "aksi": r.aksi,
        "keterangan": r.keterangan,
    }


def aksi_dict(a) -> dict:
    return {
        "tipe": a.tipe_aksi,
        "id_krs": a.krs_obj.id_krs,
        "nim": a.krs_obj.nim,
        "kode_mk": a.krs_obj.kode_mk,
        "sebelum": a.status_sebelumnya,
        "sesudah": a.status_sesudah,
    }


def tiket_dict(t) -> dict:
    mhs = sistem.cari_mahasiswa(t.nim)
    return {
        "no_antrean": t.no_antrean,
        "nim": t.nim,
        "nama": mhs.nama if mhs else "-",
        "keperluan": t.keperluan,
        "waktu_daftar": t.waktu_daftar,
    }


# ---------------------------------------------------------------------------
# Helper visualisasi (hanya membaca struktur data, tidak mengubahnya)
# ---------------------------------------------------------------------------
def bst_node_dict(node, depth: int, max_depth: int):
    if node is None:
        return None
    data = {
        "key": node.key,
        "nama": getattr(node.data, "nama", ""),
        "left": None,
        "right": None,
        "more": False,
    }
    if depth + 1 < max_depth:
        data["left"] = bst_node_dict(node.left, depth + 1, max_depth)
        data["right"] = bst_node_dict(node.right, depth + 1, max_depth)
    else:
        data["more"] = node.left is not None or node.right is not None
    return data


def jalur_bst(nim: str):
    """Kunci-kunci yang dibandingkan saat mencari NIM dari root."""
    jalur = []
    curr = sistem.mahasiswa_bst.root
    while curr is not None:
        jalur.append(curr.key)
        if nim == curr.key:
            break
        curr = curr.left if nim < curr.key else curr.right
    return jalur


def info_hash() -> dict:
    ht = sistem.matkul_hash
    buckets = []
    for i in range(ht.capacity):
        chain = []
        curr = ht.buckets[i]
        while curr is not None:
            chain.append(curr.key)
            curr = curr.next
        buckets.append(chain)
    return {
        "n": ht.size,
        "m": ht.capacity,
        "load_factor": ht.load_factor(),
        "max_load_factor": ht.max_load_factor,
        "buckets": buckets,
        "resize_logs": list(ht.resize_logs),
    }


def info_graph() -> dict:
    g = sistem.prasyarat_graph
    vertices = []
    for kode in g.get_vertices():
        mk = sistem.cari_matkul(kode)
        vertices.append({
            "kode": kode,
            "nama": mk.nama if mk else "",
            "keluar": g.get_neighbors(kode),
            "prasyarat": g.get_direct_prerequisites(kode),
        })
    edges = [[v["kode"], tujuan] for v in vertices for tujuan in v["keluar"]]
    return {"vertices": vertices, "edges": edges}


# ---------------------------------------------------------------------------
# Handler endpoint API
# ---------------------------------------------------------------------------
def api_overview(q, b):
    s = sistem
    graph = info_graph()
    return {
        "seeded": s._seeded,
        "mahasiswa": len(s.mahasiswa_array),
        "array_capacity": s.mahasiswa_array.capacity,
        "bst_height": s._bst_height(),
        "matkul": len(s.matkul_array),
        "hash_m": s.matkul_hash.capacity,
        "hash_lf": s.matkul_hash.load_factor(),
        "dosen": len(s.dosen_array),
        "krs": len(s.krs_array),
        "riwayat": len(s.riwayat_krs),
        "undo": len(s.undo_stack),
        "antrean": len(s.antrean_registrasi),
        "graph_v": len(graph["vertices"]),
        "graph_e": len(graph["edges"]),
    }


# --- Mahasiswa (Dynamic Array + BST) ---
def api_mhs_list(q, b):
    return {
        "items": [mhs_dict(m) for m in sistem.tampilkan_semua_mahasiswa()],
        "capacity": sistem.mahasiswa_array.capacity,
    }


def api_mhs_cari(q, b):
    nim = ambil_teks(q, "nim")
    mhs = sistem.cari_mahasiswa(nim)
    jalur = jalur_bst(nim)
    if mhs is None:
        return {"found": False, "path": jalur, "message": f"Mahasiswa dengan NIM {nim} tidak ditemukan ({len(jalur)} perbandingan)."}
    return {"found": True, "item": mhs_dict(mhs), "path": jalur}


def api_mhs_traversal(q, b):
    def ringkas(daftar):
        return [{"nim": m.nim, "nama": m.nama} for m in daftar]

    return {mode: ringkas(sistem.traversal_mahasiswa(mode)) for mode in ("preorder", "inorder", "postorder")}


def api_mhs_tree(q, b):
    depth = ambil_int(q, "depth", wajib=False) or 4
    depth = max(1, min(depth, 8))
    return {
        "root": bst_node_dict(sistem.mahasiswa_bst.root, 0, depth),
        "height": sistem._bst_height(),
        "size": len(sistem.mahasiswa_bst),
    }


def api_mhs_tambah(q, b):
    return hasil(sistem.tambah_mahasiswa(
        ambil_teks(b, "nim"), ambil_teks(b, "nama"), ambil_teks(b, "prodi"), ambil_int(b, "semester")
    ))


def api_mhs_ubah(q, b):
    return hasil(sistem.ubah_mahasiswa(
        ambil_teks(b, "nim"), ambil_teks(b, "nama", False), ambil_teks(b, "prodi", False), ambil_int(b, "semester", False)
    ))


def api_mhs_hapus(q, b):
    return hasil(sistem.hapus_mahasiswa(ambil_teks(b, "nim")))


# --- Mata Kuliah (Dynamic Array + Hash Table) ---
def api_mk_list(q, b):
    return {"items": [mk_dict(m) for m in sistem.tampilkan_semua_matkul()]}


def api_mk_cari(q, b):
    kode = ambil_teks(q, "kode").upper()
    ht = sistem.matkul_hash
    idx = ht.hash_function(kode)
    posisi = 0
    curr = ht.buckets[idx]
    while curr is not None:
        posisi += 1
        if curr.key == kode:
            break
        curr = curr.next
    mk = sistem.cari_matkul(kode)
    if mk is None:
        return {"found": False, "bucket": idx, "message": f"Kode MK {kode} tidak ditemukan (bucket {idx} diperiksa)."}
    return {"found": True, "item": mk_dict(mk), "bucket": idx, "position": posisi}


def api_mk_hash(q, b):
    return info_hash()


def api_mk_tambah(q, b):
    return hasil(sistem.tambah_matkul(ambil_teks(b, "kode_mk"), ambil_teks(b, "nama"), ambil_int(b, "sks")))


def api_mk_ubah(q, b):
    return hasil(sistem.ubah_matkul(ambil_teks(b, "kode_mk"), ambil_teks(b, "nama", False), ambil_int(b, "sks", False)))


def api_mk_hapus(q, b):
    return hasil(sistem.hapus_matkul(ambil_teks(b, "kode_mk")))


# --- Dosen (Dynamic Array) ---
def api_dosen_list(q, b):
    return {"items": [dosen_dict(d) for d in sistem.tampilkan_semua_dosen()]}


def api_dosen_cari(q, b):
    id_dosen = ambil_teks(q, "id").upper()
    idx, dsn = sistem.dosen_array.linear_search(lambda d: d.id_dosen, id_dosen)
    if dsn is None:
        return {"found": False, "message": f"Dosen {id_dosen} tidak ditemukan ({len(sistem.dosen_array)} elemen diperiksa)."}
    return {"found": True, "item": dosen_dict(dsn), "index": idx}


def api_dosen_tambah(q, b):
    return hasil(sistem.tambah_dosen(ambil_teks(b, "id_dosen"), ambil_teks(b, "nama"), ambil_teks(b, "bidang_keahlian")))


def api_dosen_ubah(q, b):
    return hasil(sistem.ubah_dosen(ambil_teks(b, "id_dosen"), ambil_teks(b, "nama", False), ambil_teks(b, "bidang_keahlian", False)))


def api_dosen_hapus(q, b):
    return hasil(sistem.hapus_dosen(ambil_teks(b, "id_dosen")))


# --- KRS ---
def api_krs_list(q, b):
    nim = ambil_teks(q, "nim", wajib=False)
    daftar = sistem.lihat_krs_mahasiswa(nim) if nim else sistem.krs_array.to_list()
    return {"items": [krs_dict(k) for k in daftar]}


def api_krs_tambah(q, b):
    return hasil(sistem.tambah_krs(ambil_teks(b, "nim"), ambil_teks(b, "kode_mk"), status="TERDAFTAR", catat_undo=True))


def api_krs_batal(q, b):
    return hasil(sistem.batal_krs(ambil_teks(b, "nim"), ambil_teks(b, "kode_mk")))


def api_krs_lulus(q, b):
    return hasil(sistem.tambah_krs(ambil_teks(b, "nim"), ambil_teks(b, "kode_mk"), status="LULUS", catat_undo=False))


# --- Riwayat (Linked List) & Undo (Stack) ---
def api_riwayat(q, b):
    return {
        "riwayat": [riwayat_dict(r) for r in sistem.lihat_riwayat_krs()],
        "stack": [aksi_dict(a) for a in sistem.lihat_stack_undo()],
    }


def api_undo(q, b):
    return hasil(sistem.undo_aksi_terakhir())


# --- Antrean (Queue) ---
def api_antrean(q, b):
    return {"items": [tiket_dict(t) for t in sistem.lihat_antrean()]}


def api_antrean_daftar(q, b):
    return hasil(sistem.daftar_antrean(ambil_teks(b, "nim"), ambil_teks(b, "keperluan")))


def api_antrean_layani(q, b):
    ok, isi = sistem.layani_antrean()
    if not ok:
        return {"ok": False, "message": isi}
    return {"ok": True, "message": f"Tiket #{isi.no_antrean:03d} (NIM {isi.nim}) sedang dilayani.", "tiket": tiket_dict(isi)}


# --- Prasyarat (Directed Graph) ---
def api_graph(q, b):
    return info_graph()


def api_graph_telusuri(q, b):
    start = ambil_teks(q, "start").upper()
    mode = ambil_teks(q, "mode", wajib=False).lower() or "bfs"
    urutan = sistem.telusuri_dfs(start) if mode == "dfs" else sistem.telusuri_bfs(start)
    if not urutan:
        raise ApiError(f"Simpul {start} tidak ditemukan pada graph.", 404)
    return {"mode": mode, "start": start, "order": urutan}


def api_graph_demo(q, b):
    return sistem.demo_variasi_graph()


def api_graph_tambah(q, b):
    return hasil(sistem.tambah_prasyarat(ambil_teks(b, "prasyarat"), ambil_teks(b, "lanjutan")))


def api_graph_hapus(q, b):
    return hasil(sistem.hapus_prasyarat(ambil_teks(b, "prasyarat"), ambil_teks(b, "lanjutan")))


# --- Simulasi & Benchmark ---
def api_seed(q, b):
    return hasil(sistem.seed_data())


def api_reset(q, b):
    global sistem
    sistem = AcademicSystem()
    return {"ok": True, "message": "Seluruh data berhasil direset ke kondisi awal."}


def api_benchmark(q, b):
    scales = (100, 1000, 10000)
    ins, cari, hapus = benchmark.run_benchmark(scales=scales, search_count=100)
    return {
        "ok": True,
        "message": "Benchmark selesai dijalankan.",
        "scales": list(scales),
        "insert": ins,
        "search": cari,
        "delete": hapus,
        "specs": {
            "os": f"{platform.system()} {platform.release()}",
            "cpu": platform.processor() or platform.machine(),
            "python": sys.version.split()[0],
        },
    }


ROUTES = {
    ("GET", "/api/overview"): api_overview,
    ("GET", "/api/mahasiswa"): api_mhs_list,
    ("GET", "/api/mahasiswa/cari"): api_mhs_cari,
    ("GET", "/api/mahasiswa/traversal"): api_mhs_traversal,
    ("GET", "/api/mahasiswa/tree"): api_mhs_tree,
    ("POST", "/api/mahasiswa/tambah"): api_mhs_tambah,
    ("POST", "/api/mahasiswa/ubah"): api_mhs_ubah,
    ("POST", "/api/mahasiswa/hapus"): api_mhs_hapus,
    ("GET", "/api/matkul"): api_mk_list,
    ("GET", "/api/matkul/cari"): api_mk_cari,
    ("GET", "/api/matkul/hash"): api_mk_hash,
    ("POST", "/api/matkul/tambah"): api_mk_tambah,
    ("POST", "/api/matkul/ubah"): api_mk_ubah,
    ("POST", "/api/matkul/hapus"): api_mk_hapus,
    ("GET", "/api/dosen"): api_dosen_list,
    ("GET", "/api/dosen/cari"): api_dosen_cari,
    ("POST", "/api/dosen/tambah"): api_dosen_tambah,
    ("POST", "/api/dosen/ubah"): api_dosen_ubah,
    ("POST", "/api/dosen/hapus"): api_dosen_hapus,
    ("GET", "/api/krs"): api_krs_list,
    ("POST", "/api/krs/tambah"): api_krs_tambah,
    ("POST", "/api/krs/batal"): api_krs_batal,
    ("POST", "/api/krs/lulus"): api_krs_lulus,
    ("GET", "/api/riwayat"): api_riwayat,
    ("POST", "/api/undo"): api_undo,
    ("GET", "/api/antrean"): api_antrean,
    ("POST", "/api/antrean/daftar"): api_antrean_daftar,
    ("POST", "/api/antrean/layani"): api_antrean_layani,
    ("GET", "/api/graph"): api_graph,
    ("GET", "/api/graph/telusuri"): api_graph_telusuri,
    ("GET", "/api/graph/demo"): api_graph_demo,
    ("POST", "/api/graph/tambah"): api_graph_tambah,
    ("POST", "/api/graph/hapus"): api_graph_hapus,
    ("POST", "/api/seed"): api_seed,
    ("POST", "/api/reset"): api_reset,
    ("POST", "/api/benchmark"): api_benchmark,
}

# Benchmark memakai struktur datanya sendiri, jadi tidak perlu mengunci data sistem.
TANPA_KUNCI = {"/api/benchmark"}


class GuiHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=GUI_DIR, **kwargs)

    def log_message(self, fmt, *args):
        if self.path.startswith("/api/"):
            return  # log API dibuat senyap agar terminal tetap rapi
        super().log_message(fmt, *args)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path.startswith("/api/"):
            return self._api("GET", parsed)
        return super().do_GET()

    def do_POST(self):
        parsed = urlparse(self.path)
        if parsed.path.startswith("/api/"):
            return self._api("POST", parsed)
        self._json({"ok": False, "message": "Metode tidak didukung."}, 405)

    def _api(self, method: str, parsed):
        handler = ROUTES.get((method, parsed.path))
        if handler is None:
            return self._json({"ok": False, "message": "Endpoint tidak ditemukan."}, 404)

        query = {k: v[0] for k, v in parse_qs(parsed.query).items()}
        body = {}
        if method == "POST":
            panjang = int(self.headers.get("Content-Length") or 0)
            if panjang:
                try:
                    body = json.loads(self.rfile.read(panjang).decode("utf-8")) or {}
                except (ValueError, UnicodeDecodeError):
                    return self._json({"ok": False, "message": "Body JSON tidak valid."}, 400)

        try:
            if parsed.path in TANPA_KUNCI:
                data = handler(query, body)
            else:
                with kunci:
                    data = handler(query, body)
            self._json(data)
        except ApiError as e:
            self._json({"ok": False, "message": str(e)}, e.status)
        except Exception as e:  # pengaman agar server tidak berhenti
            self._json({"ok": False, "message": f"Terjadi kesalahan pada server: {e}"}, 500)

    def _json(self, data, status: int = 200):
        payload = json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(payload)))
        self.end_headers()
        self.wfile.write(payload)


def main():
    parser = argparse.ArgumentParser(description="GUI Sistem Manajemen Akademik — Kelompok 4")
    parser.add_argument("--host", default="0.0.0.0")
    parser.add_argument("--port", type=int, default=8000)
    parser.add_argument("--seed", action="store_true", help="langsung muat data simulasi saat server mulai")
    parser.add_argument("--no-browser", action="store_true", help="jangan membuka browser otomatis")
    args = parser.parse_args()

    if args.seed:
        print(sistem.seed_data()[1])

    server = ThreadingHTTPServer((args.host, args.port), GuiHandler)
    url = f"http://localhost:{args.port}"
    print(f"GUI berjalan di {url}  (tekan Ctrl+C untuk berhenti)")
    if not args.no_browser:
        threading.Timer(0.8, lambda: webbrowser.open(url)).start()
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServer dihentikan.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
