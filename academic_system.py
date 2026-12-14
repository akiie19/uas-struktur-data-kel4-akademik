"""
Pengontrol utama Sistem Manajemen Akademik (Kelompok 4).

Kelas AcademicSystem menyatukan ketujuh struktur data dari paket `structures/`
dan menjadi satu-satunya lapisan logika yang dipakai oleh CLI (main.py),
Web GUI (gui_server.py), maupun pengujian otomatis (tests/).
"""
import random

from models import (
    Mahasiswa,
    MataKuliah,
    Dosen,
    KRS,
    RiwayatKRS,
    AksiKRS,
    TiketAntrean,
)
from structures import (
    DynamicArray,
    LinkedList,
    Stack,
    Queue,
    BinarySearchTree,
    HashTable,
    PrerequisiteGraph,
)


class AcademicSystem:
    """Pengontrol utama yang mengintegrasikan ketujuh struktur data wajib."""

    def __init__(self):
        # Penyimpanan data master & transaksi (Dynamic Array)
        self.mahasiswa_array = DynamicArray()
        self.matkul_array = DynamicArray()
        self.dosen_array = DynamicArray()
        self.krs_array = DynamicArray()

        # Indeks pencarian cepat (BST & Hash Table)
        self.mahasiswa_bst = BinarySearchTree()
        self.matkul_hash = HashTable(initial_capacity=11, max_load_factor=0.75)

        # Riwayat, Undo, Antrean, dan Relasi Prasyarat
        self.riwayat_krs = LinkedList()
        self.undo_stack = Stack()
        self.antrean_registrasi = Queue()
        self.prasyarat_graph = PrerequisiteGraph(directed=True, weighted=False)

        self._krs_counter = 0
        self._nomor_antrean = 0
        self._seeded = False

    def _next_krs_id(self) -> str:
        self._krs_counter += 1
        return f"KRS{self._krs_counter:04d}"

    def _bst_height(self) -> int:
        if hasattr(self.mahasiswa_bst, "height"):
            return self.mahasiswa_bst.height()

        def _h(node):
            return 0 if node is None else 1 + max(_h(node.left), _h(node.right))

        return _h(getattr(self.mahasiswa_bst, "root", None))

    # MENU 1: DATA MAHASISWA (Dynamic Array + BST)
    def tambah_mahasiswa(self, nim: str, nama: str, prodi: str, semester: int):
        nim = nim.strip()
        if not nim or not nama.strip() or not prodi.strip():
            return False, "Input NIM, nama, dan prodi tidak boleh kosong."
        if semester < 1 or semester > 14:
            return False, "Semester harus berada di rentang 1 sampai 14."
        if self.mahasiswa_bst.search(nim) is not None:
            return False, f"NIM {nim} sudah terdaftar."

        mhs = Mahasiswa(nim, nama.strip(), prodi.strip(), semester)
        self.mahasiswa_array.append(mhs)
        self.mahasiswa_bst.insert(nim, mhs)
        return True, f"Mahasiswa {nim} ({mhs.nama}) berhasil ditambahkan."

    def cari_mahasiswa(self, nim: str):
        return self.mahasiswa_bst.search(nim.strip())

    def ubah_mahasiswa(self, nim: str, nama_baru=None, prodi_baru=None, semester_baru=None):
        nim = nim.strip()
        mhs = self.mahasiswa_bst.search(nim)
        if mhs is None:
            return False, f"Mahasiswa dengan NIM {nim} tidak ditemukan."

        if semester_baru is not None and not (1 <= semester_baru <= 14):
            return False, "Semester harus berada di rentang 1 sampai 14."

        if nama_baru and nama_baru.strip():
            mhs.nama = nama_baru.strip()
        if prodi_baru and prodi_baru.strip():
            mhs.prodi = prodi_baru.strip()
        if semester_baru is not None:
            mhs.semester = int(semester_baru)

        return True, f"Data mahasiswa {nim} berhasil diperbarui."
    
    def hapus_mahasiswa(self, nim: str):
        nim = nim.strip()
        idx, _ = self.mahasiswa_array.linear_search(lambda m: m.nim, nim)
        if idx == -1:
            return False, f"Mahasiswa dengan NIM {nim} tidak ditemukan."
        
        if any(k.nim == nim for k in self.krs_array.to_list()):
            return False, f"Mahasiswa {nim} masih punya data KRS, tidak bisa dihapus."
        if any(t.nim == nim for t in self.antrean_registrasi.display()):
            return False, f"Mahasiswa {nim} masih punya tiket di antrean registrasi, tidak bisa dihapus."

        self.mahasiswa_array.delete_at(idx)
        self.mahasiswa_bst.delete(nim)
        return True, f"Mahasiswa dengan NIM {nim} berhasil dihapus dari Array Dinamis dan BST."

    def tampilkan_semua_mahasiswa(self):
        return self.mahasiswa_array.to_list()

    def traversal_mahasiswa(self, mode: str = "inorder"):
        mode = mode.lower().strip()
        if mode == "preorder":
            return self.mahasiswa_bst.preorder()
        if mode == "postorder":
            return self.mahasiswa_bst.postorder()
        return self.mahasiswa_bst.inorder()

    def tampilkan_bst(self, max_depth: int = 3) -> str:
        return self.mahasiswa_bst.display_tree(max_depth=max_depth)

    # MENU 2: DATA MATA KULIAH (Dynamic Array + Hash Table)
    def tambah_matkul(self, kode_mk: str, nama: str, sks: int):
        kode_mk = kode_mk.strip().upper()
        if not kode_mk or not nama.strip():
            return False, "Kode MK dan nama mata kuliah tidak boleh kosong."
        if sks < 1 or sks > 6:
            return False, "SKS harus berada di rentang 1 sampai 6."
        if self.matkul_hash.search(kode_mk) is not None:
            return False, f"Kode MK {kode_mk} sudah terdaftar."

        mk = MataKuliah(kode_mk, nama.strip(), sks)
        self.matkul_array.append(mk)
        info = self.matkul_hash.insert(kode_mk, mk)
        self.prasyarat_graph.add_vertex(kode_mk)

        if isinstance(info, dict):
            catatan = f"Mata kuliah {kode_mk} ({mk.nama}) berhasil ditambahkan di bucket {info.get('index', '-')}."
            if info.get("resized"):
                catatan += f" [Resize terpicu: m={info.get('old_capacity')} -> m={info.get('new_capacity')}]"
        else:
            catatan = f"Mata kuliah {kode_mk} ({mk.nama}) berhasil ditambahkan."
        return True, catatan

    def cari_matkul(self, kode_mk: str):
        return self.matkul_hash.search(kode_mk.strip().upper())

    def ubah_matkul(self, kode_mk: str, nama_baru=None, sks_baru=None):
        kode_mk = kode_mk.strip().upper()
        mk = self.matkul_hash.search(kode_mk)
        if mk is None:
            return False, f"Mata kuliah dengan kode {kode_mk} tidak ditemukan."

        if sks_baru is not None and not (1 <= sks_baru <= 6):
            return False, "SKS harus berada di rentang 1 sampai 6."

        if nama_baru and nama_baru.strip():
            mk.nama = nama_baru.strip()
        if sks_baru is not None:
            mk.sks = int(sks_baru)
        return True, f"Data mata kuliah {kode_mk} berhasil diperbarui."

    def hapus_matkul(self, kode_mk: str):
        kode_mk = kode_mk.strip().upper()
        idx, _ = self.matkul_array.linear_search(lambda m: m.kode_mk, kode_mk)
        if idx == -1:
            return False, f"Mata kuliah dengan kode {kode_mk} tidak ditemukan."

        if any(k.kode_mk == kode_mk for k in self.krs_array.to_list()):
            return False, f"MK {kode_mk} masih dipakai di KRS, tidak bisa dihapus."
        if self.prasyarat_graph.get_neighbors(kode_mk):
            lanjutan = ", ".join(self.prasyarat_graph.get_neighbors(kode_mk))
            return False, f"MK {kode_mk} adalah prasyarat bagi: {lanjutan}. Hapus relasinya dulu."

        self.prasyarat_graph.remove_vertex(kode_mk)
        self.matkul_array.delete_at(idx)
        self.matkul_hash.delete(kode_mk)
        return True, f"Mata kuliah {kode_mk} berhasil dihapus dari Array Dinamis, Hash Table, dan Graph."
    
    def tampilkan_semua_matkul(self):
        return self.matkul_array.to_list()

    def info_hash_table(self) -> dict:
        if hasattr(self.matkul_hash, "get_collision_report"):
            collisions = self.matkul_hash.get_collision_report()
        else:
            collisions = []
            for idx, head in enumerate(getattr(self.matkul_hash, "buckets", [])):
                chain = []
                curr = head
                while curr is not None:
                    chain.append(curr.key)
                    curr = curr.next
                if len(chain) >= 2:
                    collisions.append((idx, chain))

        return {
            "n": self.matkul_hash.size,
            "m": self.matkul_hash.capacity,
            "load_factor": self.matkul_hash.load_factor(),
            "collisions": collisions,
            "resize_logs": getattr(self.matkul_hash, "resize_logs", []),
        }

    # MENU 3: DATA DOSEN (Dynamic Array)
    def tambah_dosen(self, id_dosen: str, nama: str, bidang_keahlian: str):
        id_dosen = id_dosen.strip().upper()
        if not id_dosen or not nama.strip() or not bidang_keahlian.strip():
            return False, "ID Dosen, nama dosen, dan bidang keahlian tidak boleh kosong."
        idx, _ = self.dosen_array.linear_search(lambda d: d.id_dosen, id_dosen)
        if idx != -1:
            return False, f"Dosen dengan ID {id_dosen} sudah terdaftar."

        dsn = Dosen(id_dosen, nama.strip(), bidang_keahlian.strip())
        self.dosen_array.append(dsn)
        return True, f"Dosen {id_dosen} ({dsn.nama}) berhasil ditambahkan."

    def cari_dosen(self, id_dosen: str):
        _, dsn = self.dosen_array.linear_search(lambda d: d.id_dosen, id_dosen.strip().upper())
        return dsn

    def ubah_dosen(self, id_dosen: str, nama_baru=None, bidang_baru=None):
        id_dosen = id_dosen.strip().upper()
        _, dsn = self.dosen_array.linear_search(lambda d: d.id_dosen, id_dosen)
        if dsn is None:
            return False, f"Dosen dengan ID {id_dosen} tidak ditemukan."
        if nama_baru and nama_baru.strip():
            dsn.nama = nama_baru.strip()
        if bidang_baru and bidang_baru.strip():
            dsn.bidang_keahlian = bidang_baru.strip()
        return True, f"Data dosen {id_dosen} berhasil diperbarui."

    def hapus_dosen(self, id_dosen: str):
        id_dosen = id_dosen.strip().upper()
        idx, _ = self.dosen_array.linear_search(lambda d: d.id_dosen, id_dosen)
        if idx == -1:
            return False, f"Dosen dengan ID {id_dosen} tidak ditemukan."
        self.dosen_array.delete_at(idx)
        return True, f"Dosen dengan ID {id_dosen} berhasil dihapus."

    def tampilkan_semua_dosen(self):
        return self.dosen_array.to_list()

    # MENU 4: KRS (Integrasi 6 Struktur Data)
    def _cari_krs(self, nim: str, kode_mk: str):
        return self.krs_array.linear_search(
            lambda k: (k.nim, k.kode_mk), (nim, kode_mk)
        )

    def tambah_krs(self, nim: str, kode_mk: str, status: str = "TERDAFTAR", catat_undo: bool = True):
        nim = nim.strip()
        kode_mk = kode_mk.strip().upper()
        status = status.strip().upper()

        # 1. Validasi NIM pada BST
        mhs = self.mahasiswa_bst.search(nim)
        if mhs is None:
            return False, f"NIM {nim} tidak ditemukan."

        # 2. Validasi Kode MK pada Hash Table
        mk = self.matkul_hash.search(kode_mk)
        if mk is None:
            return False, f"Mata kuliah {kode_mk} tidak ditemukan."

        # 3. Cek duplikasi pada Array Dinamis
        _, existing = self._cari_krs(nim, kode_mk)
        if existing is not None:
            if existing.status == "LULUS":
                return False, f"Mata kuliah {kode_mk} sudah berstatus LULUS untuk NIM {nim}."
            if existing.status == "TERDAFTAR" and status == "TERDAFTAR":
                return False, f"Mata kuliah {kode_mk} sudah diambil oleh NIM {nim} (status: {existing.status})."
                
        # 4. Cek status LULUS seluruh prasyarat pada Directed Graph
        if status in ("TERDAFTAR", "LULUS"):
            prereqs = self.prasyarat_graph.get_direct_prerequisites(kode_mk)
            belum_lulus = []
            for p_mk in prereqs:
                _, p_krs = self._cari_krs(nim, p_mk)
                if p_krs is None or p_krs.status != "LULUS":
                    belum_lulus.append(p_mk)
            if belum_lulus:
                return (
                    False,
                    f"KRS ditolak! Prasyarat untuk {kode_mk} belum LULUS: {', '.join(belum_lulus)}",
                )

        # 5. Simpan ke Array Dinamis & catat ke Linked List
        status_sebelumnya = existing.status if existing is not None else ""
        if existing is not None:
            existing.status = status
            krs_obj = existing
        else:
            krs_obj = KRS(self._next_krs_id(), nim, kode_mk, mhs.semester, status)
            self.krs_array.append(krs_obj)

        self.riwayat_krs.insert_last(
            RiwayatKRS(krs_obj.id_krs, nim, kode_mk, "TAMBAH", f"Status: {status}")
        )

        # 6. Simpan snapshot aksi ke Stack untuk undo
        if catat_undo:
            self.undo_stack.push(AksiKRS("TAMBAH", krs_obj, status_sebelumnya, status))

        return True, f"KRS berhasil: {krs_obj.id_krs} | {nim} mengambil {kode_mk} ({mk.nama}) [{status}]."

    def batal_krs(self, nim: str, kode_mk: str):
        nim = nim.strip()
        kode_mk = kode_mk.strip().upper()
        _, existing = self._cari_krs(nim, kode_mk)

        if existing is None or existing.status != "TERDAFTAR":
            return False, f"Tidak ada KRS aktif (TERDAFTAR) untuk NIM {nim} pada MK {kode_mk}."

        status_sebelumnya = existing.status
        existing.status = "DIBATALKAN"
        self.riwayat_krs.insert_last(
            RiwayatKRS(existing.id_krs, nim, kode_mk, "BATAL", "KRS dibatalkan oleh pengguna")
        )
        self.undo_stack.push(AksiKRS("BATAL", existing, status_sebelumnya, "DIBATALKAN"))
        return True, f"KRS {existing.id_krs} ({kode_mk}) untuk NIM {nim} berhasil dibatalkan."

    def lihat_krs_mahasiswa(self, nim: str):
        nim = nim.strip()
        return [k for k in self.krs_array.to_list() if k.nim == nim]

    def tampilkan_semua_krs(self):
        return self.krs_array.to_list()

    # MENU 5: RIWAYAT (Linked List) & UNDO (Stack LIFO)
    def lihat_riwayat_krs(self):
        return self.riwayat_krs.traverse()

    def lihat_stack_undo(self):
        return self.undo_stack.display()

    def undo_aksi_terakhir(self):
        if self.undo_stack.is_empty():
            return False, "Stack undo kosong. Tidak ada aksi KRS yang dapat dibatalkan."

        aksi = self.undo_stack.pop()
        krs_obj = aksi.krs_obj
        idx, _ = self._cari_krs(krs_obj.nim, krs_obj.kode_mk)

        if aksi.status_sesudah and krs_obj.status != aksi.status_sesudah:
            return False, (
                f"Undo dibatalkan: status KRS {krs_obj.kode_mk} untuk {krs_obj.nim} "
                f"sudah berubah menjadi {krs_obj.status}."
            )

        if aksi.tipe_aksi == "TAMBAH":
            if aksi.status_sebelumnya == "" and idx != -1:
                self.krs_array.delete_at(idx)
            else:
                krs_obj.status = aksi.status_sebelumnya
            self.riwayat_krs.insert_last(
                RiwayatKRS(krs_obj.id_krs, krs_obj.nim, krs_obj.kode_mk, "UNDO", "Batalkan tambah KRS")
            )
            return True, f"Undo berhasil: penambahan KRS {krs_obj.kode_mk} untuk {krs_obj.nim} dibatalkan."

        if aksi.tipe_aksi == "BATAL":
            krs_obj.status = aksi.status_sebelumnya or "TERDAFTAR"
            self.riwayat_krs.insert_last(
                RiwayatKRS(krs_obj.id_krs, krs_obj.nim, krs_obj.kode_mk, "UNDO", "Pulihkan batal KRS")
            )
            return True, f"Undo berhasil: pembatalan KRS {krs_obj.kode_mk} untuk {krs_obj.nim} dipulihkan."

        return False, "Gagal memulihkan aksi terakhir."

    # MENU 6: ANTREAN REGISTRASI (Queue FIFO)
    def daftar_antrean(self, nim: str, keperluan: str):
        nim = nim.strip()
        if self.mahasiswa_bst.search(nim) is None:
            return False, f"NIM {nim} tidak terdaftar."
        if not keperluan.strip():
            return False, "Keperluan registrasi tidak boleh kosong."

        self._nomor_antrean += 1
        tiket = TiketAntrean(self._nomor_antrean, nim, keperluan.strip())
        self.antrean_registrasi.enqueue(tiket)
        return True, f"Tiket antrean #{tiket.no_antrean:03d} untuk NIM {nim} masuk antrean."

    def layani_antrean(self):
        if self.antrean_registrasi.is_empty():
            return False, "Antrean registrasi kosong."
        tiket = self.antrean_registrasi.dequeue()
        return True, tiket

    def lihat_antrean(self):
        return self.antrean_registrasi.display()

    # MENU 7: PRASYARAT MATA KULIAH (Directed Graph + Variasi)
    def tambah_prasyarat(self, mk_prasyarat: str, mk_lanjutan: str):
        u = mk_prasyarat.strip().upper()
        v = mk_lanjutan.strip().upper()
        if u == v:
            return False, "Mata kuliah tidak boleh menjadi prasyarat dirinya sendiri."
        if self.matkul_hash.search(u) is None or self.matkul_hash.search(v) is None:
            return False, "Pastikan kedua Kode MK sudah terdaftar di data mata kuliah."
        if v in self.prasyarat_graph.get_neighbors(u):
            return False, f"Relasi prasyarat {u} -> {v} sudah ada."
        if u in self.prasyarat_graph.dfs(v):
            return False, f"Ditolak: {u} sudah bergantung pada {v}, relasi ini membentuk siklus."
                
        self.prasyarat_graph.add_edge(u, v)
        return True, f"Relasi prasyarat {u} -> {v} berhasil ditambahkan."

    def hapus_prasyarat(self, mk_prasyarat: str, mk_lanjutan: str):
        u = mk_prasyarat.strip().upper()
        v = mk_lanjutan.strip().upper()
        if self.prasyarat_graph.remove_edge(u, v):
            return True, f"Relasi prasyarat {u} -> {v} berhasil dihapus."
        return False, f"Relasi prasyarat {u} -> {v} tidak ditemukan."

    def lihat_adjacency_list(self):
        return [(v, self.prasyarat_graph.get_neighbors(v)) for v in self.prasyarat_graph.get_vertices()]

    def telusuri_bfs(self, start_mk: str):
        return self.prasyarat_graph.bfs(start_mk)

    def telusuri_dfs(self, start_mk: str):
        return self.prasyarat_graph.dfs(start_mk)

    @staticmethod
    def demo_variasi_graph() -> dict:
        g_undirected = PrerequisiteGraph(directed=False, weighted=False)
        g_undirected.add_edge("PIF101", "PIF102")
        g_undirected.add_edge("PIF201", "PIF202")

        g_weighted = PrerequisiteGraph(directed=True, weighted=True)
        g_weighted.add_edge("PIF101", "PIF201", weight=3.0)
        g_weighted.add_edge("PIF201", "PIF301", weight=3.0)
        g_weighted.add_edge("PIF301", "PIF401", weight=3.0)

        return {
            "undirected": {v: g_undirected.get_neighbors(v) for v in g_undirected.get_vertices()},
            "weighted": {v: g_weighted.get_neighbors(v) for v in g_weighted.get_vertices()},
        }

    # MENU 8: SEEDING DATA SIMULASI (100+ Record Non-Sensitif)
    def seed_data(self):
        if self._seeded:
            return False, "Data simulasi sudah pernah dimuat sebelumnya."

        # 1. Seed 100 Mahasiswa dengan urutan NIM diacak (menghindari skewed BST)
        random.seed(42)
        depan = [
            "Rizky", "Alya", "Dimas", "Nadia", "Fajar", "Siti", "Bagas", "Putri",
            "Ilham", "Zahra", "Raka", "Dewi", "Hendra", "Laila", "Farhan", "Nisa",
            "Taufik", "Citra", "Yoga", "Intan",
        ]
        belakang = [
            "Pratama", "Ramadhani", "Saputra", "Azzahra", "Hidayat",
            "Rahmawati", "Nugroho", "Wulandari", "Maulana", "Permata",
        ]
        nims = [f"1255011{i:04d}" for i in range(1, 101)]
        random.shuffle(nims)

        for nim in nims:
            num = int(nim[-4:])
            nama = f"{depan[(num - 1) % len(depan)]} {belakang[((num - 1) // len(depan)) % len(belakang)]}"
            semester = ((num - 1) % 6) + 1
            self.tambah_mahasiswa(nim, nama, "Teknik Informatika", semester)

        # 2. Seed 18 Mata Kuliah (memicu resize 11 -> 23 -> 47 dan 2 collision alami)
        daftar_mk = [
            ("PIF101", "Algoritma dan Pemrograman", 3),
            ("PIF102", "Matematika Diskrit", 3),
            ("PIF103", "Pengantar Teknologi Informasi", 2),
            ("PIF201", "Struktur Data", 3),
            ("PIF202", "Aljabar Linear", 3),
            ("PIF203", "Sistem Operasi", 3),
            ("PIF301", "Pemrograman Berorientasi Objek", 3),
            ("PIF302", "Basis Data", 3),
            ("PIF303", "Jaringan Komputer", 3),
            ("PIF401", "Desain dan Analisis Algoritma", 3),
            ("PIF402", "Statistika dan Probabilitas", 3),
            ("PIF403", "Pemrograman Web", 3),
            ("PIF501", "Rekayasa Perangkat Lunak", 3),
            ("PIF503", "Pengujian Perangkat Lunak", 3),
            ("PIF601", "Kecerdasan Buatan", 3),
            ("PIF603", "Keamanan Informasi", 3),
            ("PIF701", "Pembelajaran Mesin", 3),
            ("PIF703", "Visi Komputer", 3),
        ]
        for kode, nama, sks in daftar_mk:
            self.tambah_matkul(kode, nama, sks)

        # 3. Seed 5 Dosen simulasi
        daftar_dosen = [
            ("DSN001", "Dr. Hendri Wijaya, M.Kom.", "Algoritma & Struktur Data"),
            ("DSN002", "Siti Rahma, M.T.", "Basis Data & Sistem Informasi"),
            ("DSN003", "Budi Santoso, M.Cs.", "Rekayasa Perangkat Lunak"),
            ("DSN004", "Rina Kartika, M.Kom.", "Kecerdasan Buatan"),
            ("DSN005", "Agus Salim, M.T.", "Jaringan & Keamanan Informasi"),
        ]
        for id_dsn, nama, bidang in daftar_dosen:
            self.tambah_dosen(id_dsn, nama, bidang)

        # 4. Seed Relasi Prasyarat (persis sesuai Tabel 3.4 & Tabel 3.5)
        relasi = [
            ("PIF101", "PIF201"),
            ("PIF201", "PIF301"),
            ("PIF201", "PIF302"),
            ("PIF201", "PIF402"),
            ("PIF301", "PIF401"),
            ("PIF301", "PIF501"),
            ("PIF302", "PIF403"),
            ("PIF402", "PIF403"),
            ("PIF403", "PIF601"),
            ("PIF501", "PIF503"),
            ("PIF601", "PIF701"),
        ]
        for u, v in relasi:
            self.tambah_prasyarat(u, v)

        # 5. Seed KRS awal berstatus LULUS untuk pengujian validasi prasyarat
        self.tambah_krs("12550110001", "PIF101", status="LULUS", catat_undo=False)
        self.tambah_krs("12550110001", "PIF201", status="LULUS", catat_undo=False)
        self.tambah_krs("12550110002", "PIF101", status="LULUS", catat_undo=False)

        self._seeded = True
        return (
            True,
            f"Seeding selesai: {len(self.mahasiswa_array)} mahasiswa (tinggi BST={self._bst_height()}), "
            f"{len(self.matkul_array)} MK (m={self.matkul_hash.capacity}, LF={self.matkul_hash.load_factor():.3f}), "
            f"{len(self.dosen_array)} dosen, dan 11 relasi prasyarat.",
        )