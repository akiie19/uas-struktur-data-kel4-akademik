"""
Antarmuka utama Command Line Interface (CLI) — Kelompok 4.

Cara menjalankan:
    python main.py
"""
import benchmark
from academic_system import AcademicSystem


# HELPER INPUT & FORMAT OUTPUT (VALIDASI DEFENSIF)
def garis(panjang: int = 68, char: str = "="):
    print(char * panjang)


def input_wajib(prompt: str) -> str:
    while True:
        val = input(prompt).strip()
        if val:
            return val
        print("[Peringatan] Input tidak boleh kosong. Silakan isi kembali.")


def input_int(prompt: str, min_val: int = None, max_val: int = None) -> int:
    while True:
        raw = input(prompt).strip()
        if not raw:
            print("[Peringatan] Input tidak boleh kosong. Masukkan angka yang valid.")
            continue
        try:
            num = int(raw)
        except ValueError:
            print("[Error] Tipe data salah! Masukkan bilangan bulat (angka), bukan huruf/simbol.")
            continue
        if min_val is not None and num < min_val:
            print(f"[Peringatan] Nilai minimal adalah {min_val}.")
            continue
        if max_val is not None and num > max_val:
            print(f"[Peringatan] Nilai maksimal adalah {max_val}.")
            continue
        return num


def input_int_opsional(prompt: str, min_val: int = None, max_val: int = None):
    while True:
        raw = input(prompt).strip()
        if not raw:
            return None
        try:
            num = int(raw)
        except ValueError:
            print("[Error] Tipe data salah! Masukkan angka atau kosongkan untuk melewati.")
            continue
        if min_val is not None and num < min_val:
            print(f"[Peringatan] Nilai minimal adalah {min_val}.")
            continue
        if max_val is not None and num > max_val:
            print(f"[Peringatan] Nilai maksimal adalah {max_val}.")
            continue
        return num


def ekstrak_nim(item) -> str:
    if hasattr(item, "nim"):
        return item.nim
    if isinstance(item, tuple) and len(item) > 0:
        return str(item[0])
    return str(item)


def cetak_koleksi(items, label_kosong: str):
    if not items:
        print(f"[Info] {label_kosong}")
        return
    if isinstance(items, str):
        print(items)
        return
    for i, item in enumerate(items, start=1):
        print(f"  {i:>3}. {item}")


# SUBMENU 1: DATA MAHASISWA (Dynamic Array + BST)
def menu_mahasiswa(sys_akd: AcademicSystem):
    while True:
        print("\n--- MENU 1: DATA MAHASISWA (Array Dinamis & BST) ---")
        print("1. Tambah Mahasiswa")
        print("2. Tampilkan Semua Mahasiswa (Array Dinamis)")
        print("3. Cari Mahasiswa berdasarkan NIM (BST)")
        print("4. Ubah Data Mahasiswa")
        print("5. Hapus Mahasiswa")
        print("6. Traversal BST (Preorder, Inorder, Postorder)")
        print("7. Tampilkan Bentuk Tree BST")
        print("0. Kembali ke Menu Utama")

        pilihan = input("Pilih submenu [0-7]: ").strip()

        if pilihan == "1":
            nim = input_wajib("NIM       : ")
            nama = input_wajib("Nama      : ")
            prodi = input_wajib("Prodi     : ")
            smt = input_int("Semester (1-14): ", 1, 14)
            _, msg = sys_akd.tambah_mahasiswa(nim, nama, prodi, smt)
            print(f"[Hasil] {msg}")

        elif pilihan == "2":
            daftar = sys_akd.tampilkan_semua_mahasiswa()
            print(f"\nTotal Mahasiswa: {len(daftar)}")
            if len(daftar) > 20:
                print("(Menampilkan 20 data pertama agar rapi; gunakan Cari/Traversal untuk data lain)")
                cetak_koleksi(daftar[:20], "Belum ada data mahasiswa.")
            else:
                cetak_koleksi(daftar, "Belum ada data mahasiswa.")

        elif pilihan == "3":
            nim = input_wajib("Masukkan NIM yang dicari: ")
            mhs = sys_akd.cari_mahasiswa(nim)
            if mhs is None:
                print(f"[Info] Mahasiswa dengan NIM '{nim}' tidak ditemukan.")
            else:
                print(f"[Ditemukan] {mhs}")

        elif pilihan == "4":
            nim = input_wajib("Masukkan NIM yang akan diubah: ")
            mhs = sys_akd.cari_mahasiswa(nim)
            if mhs is None:
                print(f"[Info] Mahasiswa dengan NIM '{nim}' tidak ditemukan.")
                continue
            print(f"Data saat ini: {mhs}")
            nama_baru = input("Nama baru (kosongkan jika tetap)     : ")
            prodi_baru = input("Prodi baru (kosongkan jika tetap)    : ")
            smt_baru = input_int_opsional("Semester baru (1-14, kosong=tetap)   : ", 1, 14)
            _, msg = sys_akd.ubah_mahasiswa(nim, nama_baru, prodi_baru, smt_baru)
            print(f"[Hasil] {msg}")

        elif pilihan == "5":
            nim = input_wajib("Masukkan NIM yang akan dihapus: ")
            _, msg = sys_akd.hapus_mahasiswa(nim)
            print(f"[Hasil] {msg}")

        elif pilihan == "6":
            if len(sys_akd.mahasiswa_array) == 0:
                print("[Info] BST masih kosong. Muat data simulasi (Menu 8) atau tambah mahasiswa dulu.")
                continue
            print("\nHasil 10 NIM Pertama untuk Tiga Traversal BST (Tabel 3.2):")
            for mode in ("preorder", "inorder", "postorder"):
                hasil = sys_akd.traversal_mahasiswa(mode)
                nims_10 = [ekstrak_nim(x) for x in hasil[:10]]
                print(f"  {mode.capitalize():<10} ({len(hasil)} node): {', '.join(nims_10)}")

        elif pilihan == "7":
            if len(sys_akd.mahasiswa_array) == 0:
                print("[Info] BST masih kosong.")
                continue
            kedalaman = input_int_opsional("Batas kedalaman tampilan (default 3): ", 1, 15)
            max_d = kedalaman if kedalaman is not None else 3
            print(f"\nBentuk BST (tinggi aktual = {sys_akd._bst_height()}, ditampilkan hingga depth {max_d}):")
            try:
                tree_out = sys_akd.tampilkan_bst(max_depth=max_d)
            except TypeError:
                tree_out = sys_akd.mahasiswa_bst.display_tree()
            if tree_out:
                print(tree_out)

        elif pilihan == "0":
            break
        else:
            print("[Error] Pilihan submenu tidak valid! Masukkan angka 0 sampai 7.")


# SUBMENU 2: DATA MATA KULIAH (Dynamic Array + Hash Table)
def menu_matkul(sys_akd: AcademicSystem):
    while True:
        print("\n--- MENU 2: DATA MATA KULIAH (Array Dinamis & Hash Table) ---")
        print("1. Tambah Mata Kuliah")
        print("2. Tampilkan Semua Mata Kuliah")
        print("3. Cari Mata Kuliah berdasarkan Kode MK (Hash Table)")
        print("4. Ubah Data Mata Kuliah")
        print("5. Hapus Mata Kuliah")
        print("6. Info Hash Table / Collision Report")
        print("0. Kembali ke Menu Utama")

        pilihan = input("Pilih submenu [0-6]: ").strip()

        if pilihan == "1":
            kode = input_wajib("Kode MK (contoh PIF101): ")
            nama = input_wajib("Nama Mata Kuliah       : ")
            sks = input_int("Jumlah SKS (1-6)       : ", 1, 6)
            _, msg = sys_akd.tambah_matkul(kode, nama, sks)
            print(f"[Hasil] {msg}")

        elif pilihan == "2":
            daftar = sys_akd.tampilkan_semua_matkul()
            print(f"\nTotal Mata Kuliah: {len(daftar)}")
            cetak_koleksi(daftar, "Belum ada data mata kuliah.")

        elif pilihan == "3":
            kode = input_wajib("Masukkan Kode MK yang dicari: ")
            mk = sys_akd.cari_matkul(kode)
            if mk is None:
                print(f"[Info] Mata kuliah dengan kode '{kode.upper()}' tidak ditemukan.")
            else:
                print(f"[Ditemukan] {mk}")

        elif pilihan == "4":
            kode = input_wajib("Masukkan Kode MK yang akan diubah: ")
            mk = sys_akd.cari_matkul(kode)
            if mk is None:
                print(f"[Info] Mata kuliah dengan kode '{kode.upper()}' tidak ditemukan.")
                continue
            print(f"Data saat ini: {mk}")
            nama_baru = input("Nama MK baru (kosongkan jika tetap): ")
            sks_baru = input_int_opsional("SKS baru (1-6, kosong=tetap)       : ", 1, 6)
            _, msg = sys_akd.ubah_matkul(kode, nama_baru, sks_baru)
            print(f"[Hasil] {msg}")

        elif pilihan == "5":
            kode = input_wajib("Masukkan Kode MK yang akan dihapus: ")
            _, msg = sys_akd.hapus_matkul(kode)
            print(f"[Hasil] {msg}")

        elif pilihan == "6":
            info = sys_akd.info_hash_table()
            print("\n=== INFO HASH TABLE & COLLISION REPORT ===")
            print(f"Jumlah elemen (n) : {info['n']}")
            print(f"Kapasitas (m)     : {info['m']}")
            print(f"Load factor (n/m) : {info['load_factor']:.3f}")
            print("Riwayat Resizing  :")
            if info["resize_logs"]:
                for log in info["resize_logs"]:
                    print(f"  - {log}")
            else:
                print("  - (Belum terjadi resize atau log belum tercatat)")
            print("Bucket Collision (Separate Chaining):")
            if info["collisions"]:
                for idx, chain in info["collisions"]:
                    print(f"  - Bucket {idx:02d}: {' -> '.join(chain)}")
            else:
                print("  - Tidak ada collision pada kapasitas saat ini.")

        elif pilihan == "0":
            break
        else:
            print("[Error] Pilihan submenu tidak valid! Masukkan angka 0 sampai 6.")


# SUBMENU 3: DATA DOSEN (Dynamic Array)
def menu_dosen(sys_akd: AcademicSystem):
    while True:
        print("\n--- MENU 3: DATA DOSEN (Array Dinamis) ---")
        print("1. Tambah Dosen")
        print("2. Tampilkan Semua Dosen")
        print("3. Cari Dosen berdasarkan ID Dosen")
        print("4. Ubah Data Dosen")
        print("5. Hapus Dosen")
        print("0. Kembali ke Menu Utama")

        pilihan = input("Pilih submenu [0-5]: ").strip()

        if pilihan == "1":
            id_dsn = input_wajib("ID Dosen (contoh DSN006): ")
            nama = input_wajib("Nama Dosen              : ")
            bidang = input_wajib("Bidang Keahlian         : ")
            _, msg = sys_akd.tambah_dosen(id_dsn, nama, bidang)
            print(f"[Hasil] {msg}")

        elif pilihan == "2":
            daftar = sys_akd.tampilkan_semua_dosen()
            print(f"\nTotal Dosen: {len(daftar)}")
            cetak_koleksi(daftar, "Belum ada data dosen.")

        elif pilihan == "3":
            id_dsn = input_wajib("Masukkan ID Dosen: ")
            dsn = sys_akd.cari_dosen(id_dsn)
            if dsn is None:
                print(f"[Info] Dosen dengan ID '{id_dsn.upper()}' tidak ditemukan.")
            else:
                print(f"[Ditemukan] {dsn}")

        elif pilihan == "4":
            id_dsn = input_wajib("Masukkan ID Dosen yang akan diubah: ")
            dsn = sys_akd.cari_dosen(id_dsn)
            if dsn is None:
                print(f"[Info] Dosen dengan ID '{id_dsn.upper()}' tidak ditemukan.")
                continue
            print(f"Data saat ini: {dsn}")
            nama_baru = input("Nama baru (kosongkan jika tetap)   : ")
            bidang_baru = input("Bidang baru (kosongkan jika tetap) : ")
            _, msg = sys_akd.ubah_dosen(id_dsn, nama_baru, bidang_baru)
            print(f"[Hasil] {msg}")

        elif pilihan == "5":
            id_dsn = input_wajib("Masukkan ID Dosen yang akan dihapus: ")
            _, msg = sys_akd.hapus_dosen(id_dsn)
            print(f"[Hasil] {msg}")

        elif pilihan == "0":
            break
        else:
            print("[Error] Pilihan submenu tidak valid! Masukkan angka 0 sampai 5.")


# SUBMENU 4: KRS (Integrasi 6 Struktur Data)
def menu_krs(sys_akd: AcademicSystem):
    while True:
        print("\n--- MENU 4: PENGELOLAAN KRS ---")
        print("1. Tambah KRS Mahasiswa (Validasi BST, Hash, Array, Graph)")
        print("2. Batal KRS Mahasiswa")
        print("3. Lihat Daftar KRS per NIM")
        print("4. Tandai MK sebagai LULUS (untuk simulasi prasyarat)")
        print("5. Lihat Semua Data KRS")
        print("0. Kembali ke Menu Utama")

        pilihan = input("Pilih submenu [0-5]: ").strip()

        if pilihan == "1":
            nim = input_wajib("NIM Mahasiswa : ")
            kode = input_wajib("Kode MK       : ")
            _, msg = sys_akd.tambah_krs(nim, kode, status="TERDAFTAR", catat_undo=True)
            print(f"[Hasil] {msg}")

        elif pilihan == "2":
            nim = input_wajib("NIM Mahasiswa : ")
            kode = input_wajib("Kode MK       : ")
            _, msg = sys_akd.batal_krs(nim, kode)
            print(f"[Hasil] {msg}")

        elif pilihan == "3":
            nim = input_wajib("Masukkan NIM Mahasiswa: ")
            if sys_akd.cari_mahasiswa(nim) is None:
                print(f"[Info] Mahasiswa dengan NIM '{nim}' tidak ditemukan.")
                continue
            daftar = sys_akd.lihat_krs_mahasiswa(nim)
            print(f"\nDaftar KRS untuk NIM {nim}:")
            cetak_koleksi(daftar, "Mahasiswa ini belum memiliki data KRS.")

        elif pilihan == "4":
            nim = input_wajib("NIM Mahasiswa : ")
            kode = input_wajib("Kode MK       : ")
            _, msg = sys_akd.tambah_krs(nim, kode, status="LULUS", catat_undo=False)
            print(f"[Hasil] {msg}")

        elif pilihan == "5":
            daftar = sys_akd.tampilkan_semua_krs()
            print(f"\nTotal Data KRS: {len(daftar)}")
            cetak_koleksi(daftar, "Belum ada data KRS.")

        elif pilihan == "0":
            break
        else:
            print("[Error] Pilihan submenu tidak valid! Masukkan angka 0 sampai 5.")


# SUBMENU 5: RIWAYAT (Linked List) & UNDO (Stack LIFO)
def menu_riwayat_undo(sys_akd: AcademicSystem):
    while True:
        print("\n--- MENU 5: RIWAYAT KRS (Linked List) & UNDO (Stack LIFO) ---")
        print("1. Tampilkan Riwayat Perubahan KRS (Kronologis)")
        print("2. Lihat Isi Stack Undo (Top ke Bottom)")
        print("3. Undo Aksi KRS Terakhir (LIFO)")
        print("0. Kembali ke Menu Utama")

        pilihan = input("Pilih submenu [0-3]: ").strip()

        if pilihan == "1":
            riwayat = sys_akd.lihat_riwayat_krs()
            print("\n=== RIWAYAT PERUBAHAN KRS (LINKED LIST) ===")
            cetak_koleksi(riwayat, "Belum ada riwayat perubahan KRS.")

        elif pilihan == "2":
            isi_stack = sys_akd.lihat_stack_undo()
            print("\n=== ISI STACK UNDO (TOP -> BOTTOM) ===")
            cetak_koleksi(isi_stack, "Stack undo saat ini kosong.")

        elif pilihan == "3":
            _, msg = sys_akd.undo_aksi_terakhir()
            print(f"[Hasil] {msg}")

        elif pilihan == "0":
            break
        else:
            print("[Error] Pilihan submenu tidak valid! Masukkan angka 0 sampai 3.")


# SUBMENU 6: ANTREAN REGISTRASI (Queue FIFO)
def menu_antrean(sys_akd: AcademicSystem):
    while True:
        print("\n--- MENU 6: ANTREAN REGISTRASI AKADEMIK (Queue FIFO) ---")
        print("1. Daftar Antrean Baru (Enqueue)")
        print("2. Layani Antrean Terdepan (Dequeue)")
        print("3. Lihat Daftar Antrean Saat Ini")
        print("0. Kembali ke Menu Utama")

        pilihan = input("Pilih submenu [0-3]: ").strip()

        if pilihan == "1":
            nim = input_wajib("NIM Mahasiswa        : ")
            keperluan = input_wajib("Keperluan Registrasi : ")
            _, msg = sys_akd.daftar_antrean(nim, keperluan)
            print(f"[Hasil] {msg}")

        elif pilihan == "2":
            ok, hasil = sys_akd.layani_antrean()
            if ok:
                print(f"[Dilayani - FIFO] {hasil}")
            else:
                print(f"[Info] {hasil}")

        elif pilihan == "3":
            antrean = sys_akd.lihat_antrean()
            print("\n=== ANTREAN REGISTRASI (FRONT -> REAR) ===")
            cetak_koleksi(antrean, "Antrean registrasi saat ini kosong.")

        elif pilihan == "0":
            break
        else:
            print("[Error] Pilihan submenu tidak valid! Masukkan angka 0 sampai 3.")


# SUBMENU 7: PRASYARAT MATA KULIAH (Directed Graph)
def menu_prasyarat(sys_akd: AcademicSystem):
    while True:
        print("\n--- MENU 7: PRASYARAT MATA KULIAH (Directed Graph) ---")
        print("1. Tambah Relasi Prasyarat (u -> v)")
        print("2. Tampilkan Adjacency List Prasyarat")
        print("3. Penelusuran BFS (Breadth-First Search)")
        print("4. Penelusuran DFS (Depth-First Search)")
        print("5. Demo Variasi Graph (Undirected & Weighted)")
        print("6. Hapus Relasi Prasyarat (u -> v)")
        print("0. Kembali ke Menu Utama")

        pilihan = input("Pilih submenu [0-6]: ").strip()

        if pilihan == "1":
            u = input_wajib("Kode MK Prasyarat (u) : ")
            v = input_wajib("Kode MK Lanjutan  (v) : ")
            _, msg = sys_akd.tambah_prasyarat(u, v)
            print(f"[Hasil] {msg}")

        elif pilihan == "2":
            adj = sys_akd.lihat_adjacency_list()
            print("\n=== ADJACENCY LIST PRASYARAT ===")
            if not adj:
                print("[Info] Graph masih kosong.")
            else:
                for v, nbs in adj:
                    tujuan = ", ".join(str(x) for x in nbs) if nbs else "(tidak ada)"
                    print(f"  {v:<8} -> {tujuan}")

        elif pilihan == "3":
            start = input_wajib("Kode MK awal BFS (contoh PIF101): ")
            urutan = sys_akd.telusuri_bfs(start)
            if not urutan:
                print(f"[Info] Simpul '{start.upper()}' tidak ditemukan pada graph.")
            else:
                print(f"[BFS dari {start.upper()}] {' -> '.join(urutan)}")

        elif pilihan == "4":
            start = input_wajib("Kode MK awal DFS (contoh PIF101): ")
            urutan = sys_akd.telusuri_dfs(start)
            if not urutan:
                print(f"[Info] Simpul '{start.upper()}' tidak ditemukan pada graph.")
            else:
                print(f"[DFS dari {start.upper()}] {' -> '.join(urutan)}")

        elif pilihan == "5":
            demo = sys_akd.demo_variasi_graph()
            print("\n=== VARIASI 1: UNDIRECTED GRAPH (Co-requisite) ===")
            for v, nbs in demo["undirected"].items():
                print(f"  {v:<8} <-> {', '.join(nbs)}")
            print("\n=== VARIASI 2: WEIGHTED DIRECTED GRAPH (Bobot SKS) ===")
            for v, nbs in demo["weighted"].items():
                tujuan = ", ".join(f"{t} (bobot {w})" for t, w in nbs) if nbs else "(tidak ada)"
                print(f"  {v:<8} -> {tujuan}")

        elif pilihan == "6":
            u = input_wajib("Kode MK Prasyarat (u) : ")
            v = input_wajib("Kode MK Lanjutan  (v) : ")
            _, msg = sys_akd.hapus_prasyarat(u, v)
            print(f"[Hasil] {msg}")

        elif pilihan == "0":
            break
        else:
            print("[Error] Pilihan submenu tidak valid! Masukkan angka 0 sampai 6.")


# SUBMENU 8: DATA SIMULASI & BENCHMARK
def menu_simulasi_benchmark(sys_akd: AcademicSystem):
    while True:
        print("\n--- MENU 8: DATA SIMULASI & BENCHMARK ---")
        print("1. Muat Data Simulasi (100 Mahasiswa acak, 18 MK, 5 Dosen, Prasyarat)")
        print("2. Jalankan Benchmark Waktu Eksekusi (100, 1.000, 10.000 data)")
        print("0. Kembali ke Menu Utama")

        pilihan = input("Pilih submenu [0-2]: ").strip()

        if pilihan == "1":
            _, msg = sys_akd.seed_data()
            print(f"[Hasil] {msg}")

        elif pilihan == "2":
            print("\nMenjalankan benchmark.py (mohon tunggu sebentar)...")
            benchmark.main()

        elif pilihan == "0":
            break
        else:
            print("[Error] Pilihan submenu tidak valid! Masukkan angka 0 sampai 2.")


# MENU UTAMA (CLI)
def main():
    sys_akd = AcademicSystem()

    while True:
        print()
        garis()
        print("  SISTEM MANAJEMEN AKADEMIK & REGISTRASI MAHASISWA — KELOMPOK 4")
        garis()
        print("1. Data Mahasiswa (Array Dinamis & BST)")
        print("2. Data Mata Kuliah (Array Dinamis & Hash Table)")
        print("3. Data Dosen (Array Dinamis)")
        print("4. Pengelolaan KRS (Validasi 6 Struktur Data)")
        print("5. Riwayat Perubahan KRS & Undo (Linked List & Stack LIFO)")
        print("6. Antrean Layanan Registrasi (Queue FIFO)")
        print("7. Prasyarat Mata Kuliah (Directed Graph, BFS & DFS)")
        print("8. Data Simulasi & Benchmark Kinerja")
        print("0. Keluar")
        garis(char="-")

        pilihan = input("Pilih menu [0-8]: ").strip()

        if pilihan == "1":
            menu_mahasiswa(sys_akd)
        elif pilihan == "2":
            menu_matkul(sys_akd)
        elif pilihan == "3":
            menu_dosen(sys_akd)
        elif pilihan == "4":
            menu_krs(sys_akd)
        elif pilihan == "5":
            menu_riwayat_undo(sys_akd)
        elif pilihan == "6":
            menu_antrean(sys_akd)
        elif pilihan == "7":
            menu_prasyarat(sys_akd)
        elif pilihan == "8":
            menu_simulasi_benchmark(sys_akd)
        elif pilihan == "0":
            print("Terima kasih telah menggunakan Sistem Manajemen Akademik Kelompok 4.")
            break
        else:
            print("[Error] Pilihan menu tidak valid! Masukkan angka 0 sampai 8.")


if __name__ == "__main__":
    try:
        main()
    except (KeyboardInterrupt, EOFError):
        print("\n\nProgram dihentikan oleh pengguna. Sampai jumpa!")