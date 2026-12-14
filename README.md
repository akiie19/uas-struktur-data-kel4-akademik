# Sistem Manajemen Akademik dan Registrasi Mahasiswa

Proyek Ujian Akhir Semester (UAS) mata kuliah **Struktur Data (PIF251315)** — Kasus 4  
Program Studi Teknik Informatika, Fakultas Sains dan Teknologi, **UIN Sultan Syarif Kasim Riau** (Tahun Akademik 2025/2026).

## Deskripsi Aplikasi
Aplikasi menggunakan bahasa **Python** dengan pendekatan **Object-Oriented Programming (OOP)** untuk membantu petugas akademik mengelola data mahasiswa, mata kuliah, dosen, registrasi KRS, riwayat perubahan KRS, simulasi pembatalan aksi terakhir (*undo*), antrean layanan registrasi, serta penelusuran relasi prasyarat mata kuliah.

- **Antarmuka Utama (CLI)**: Dijalankan melalui `main.py` (Menu `1`–`8` dan `0`) lengkap dengan validasi input defensif.
- **Antarmuka Tambahan (Web GUI)**: Dijalankan melalui `gui_server.py` dan folder `gui/` berbasis pustaka bawaan Python (`http.server`) tanpa *framework* eksternal.
- **Implementasi Mandiri (*From Scratch*)**: Seluruh **7 struktur data wajib** dibangun sendiri di dalam paket `structures/` tanpa menggunakan koleksi bawaan Python sebagai pengganti implementasi inti (hanya menggunakan `ctypes` untuk alokasi blok memori kontigu pada `DynamicArray`).

## Anggota Kelompok 4
| No | Nama | NIM | Pembagian Tugas & Komponen | Kontribusi |
| :-: | :--- | :---: | :--- | :-: |
| 1 | **Abdul Malik Hakim** *(Ketua)* | 12550112081 | Setup GitHub, `models.py`, `structures/linear.py` (Dynamic Array, Linked List, Stack, Queue), `structures/graph.py` (Directed Graph, BFS, DFS), integrasi `academic_system.py`, `main.py` (CLI), dan `gui_server.py` (`gui/`). | 50% |
| 2 | **M. Aldho Saputra** | 12550112178 | `structures/tree_hash.py` (Binary Search Tree & Hash Table) serta pengujian performa `benchmark.py` (100, 1.000, 10.000 *record*). | 30% |
| 3 | **Rustyawan** | 12550112224 | Penyusunan `README.md`, kurasi data simulasi, pengujian *Quality Assurance* (QA) seluruh skenario CLI, dan dokumentasi laporan akhir. | 20% |

## Data yang Dikelola & Dataset Simulasi
Entitas domain pada `models.py` mencakup lima data utama Kasus 4 beserta objek pendukung transaksi:
- **Mahasiswa**: `nim`, `nama`, `prodi`, `semester`
- **MataKuliah**: `kode_mk`, `nama`, `sks`
- **Dosen**: `id_dosen`, `nama`, `bidang_keahlian`
- **KRS**: `id_krs`, `nim`, `kode_mk`, `semester`, `status` (`TERDAFTAR`, `DIBATALKAN`, `LULUS`)
- **Prasyarat Mata Kuliah**: pasangan berarah `(kode_mk_prasyarat -> kode_mk_lanjutan)` pada Graph
- **Pendukung Operasional**: `RiwayatKRS` (log Linked List), `AksiKRS` (*snapshot* undo Stack), dan `TiketAntrean` (tiket Queue)

**Dataset Simulasi Non-Sensitif** (`AcademicSystem.seed_data()`):
Memuat **100 mahasiswa** (`12550110001`–`12550110100`, urutan penyisipan diacak dengan `random.seed(42)` agar pohon BST seimbang dengan tinggi aktual `11`), **18 mata kuliah** (`PIF101`–`PIF703`), **5 dosen** (`DSN001`–`DSN005`), **11 relasi prasyarat berarah**, serta **3 catatan KRS awal** berstatus `LULUS` untuk demonstrasi validasi prasyarat.

## Pemetaan 7 Struktur Data Wajib & Kompleksitas
| No | Struktur Data | Modul | Operasi Inti yang Diimplementasikan | Rata-Rata (*Average*) | Pemanfaatan pada Fitur Aplikasi |
| :-: | :--- | :--- | :--- | :---: | :--- |
| 1 | **Dynamic Array** | `structures/linear.py` | `append`, `get`, `set`, `delete_at`, `linear_search`, `_resize` | Insert `O(1)`*, Search/Delete `O(n)` | Penyimpanan data master Mahasiswa, Mata Kuliah, Dosen, dan transaksi KRS |
| 2 | **Singly Linked List** | `structures/linear.py` | `insert_last`, `insert_first`, `search`, `delete`, `traverse` | Insert `O(1)`, Search/Delete `O(n)` | Pencatatan kronologis riwayat perubahan KRS (`head` & `tail`) |
| 3 | **Stack (LIFO)** | `structures/linear.py` | `push`, `pop`, `peek`, `is_empty`, `display` | Push/Pop/Peek `O(1)` | Simulasi *undo* aksi tambah/batal mata kuliah KRS terakhir |
| 4 | **Queue (FIFO)** | `structures/linear.py` | `enqueue`, `dequeue`, `front`, `is_empty`, `display` | Enqueue/Dequeue `O(1)` | Antrean layanan registrasi akademik mahasiswa |
| 5 | **Binary Search Tree (BST)** | `structures/tree_hash.py` | `insert`, `search`, `delete`, `preorder`, `inorder`, `postorder`, `display_tree` | Insert/Search/Delete `O(log n)` | Indeks pencarian cepat Mahasiswa berdasarkan NIM & tampilan terurut |
| 6 | **Hash Table** | `structures/tree_hash.py` | `hash_function` (*polynomial rolling hash*), `insert`, `search`, `delete`, `load_factor`, `resize` | Insert `O(1)`*, Search/Delete `O(1 + α)` | Pencarian eksak Mata Kuliah berbasis Kode MK (*Separate Chaining*, batas LF `0.75`) |
| 7 | **Directed Graph** | `structures/graph.py` | `add_vertex`, `add_edge`, `get_neighbors`, `bfs`, `dfs`, `remove_edge`, `remove_vertex` | BFS / DFS `O(V + E)` | Relasi prasyarat mata kuliah (*adjacency list*) + demo variasi *undirected* & *weighted* |

*\*Amortisasi saat kapasitas digandakan.*

## Struktur Folder
```text
uas-struktur-data-kel4-akademik/
├── README.md               # Deskripsi proyek, anggota, dan panduan instalasi
├── requirements.txt        # Tanpa dependensi wajib (matplotlib opsional)
├── .gitignore
│
├── main.py                 # ▶ Antarmuka Command Line Interface (Menu 1–8 & 0)
├── gui_server.py           # ▶ Server HTTP lokal untuk antarmuka Web GUI
├── benchmark.py            # ▶ Pengujian waktu eksekusi 100–10.000 data
│
├── academic_system.py      # Kelas pengontrol utama & seeding data simulasi
├── models.py               # Kelas entitas (Mahasiswa, MataKuliah, Dosen, KRS, dll.)
├── structures/             # 7 struktur data buatan sendiri (from scratch)
│   ├── __init__.py
│   ├── linear.py           # DynamicArray, LinkedList, Stack, Queue
│   ├── tree_hash.py        # BinarySearchTree, HashTable
│   └── graph.py            # PrerequisiteGraph (Directed, BFS, DFS, Variasi)
│
├── gui/                    # Frontend Web GUI (HTML, CSS, JS, dan aset)
│   ├── index.html
│   ├── style.css
│   ├── app.js
│   └── assets/
├── tests/                  # Pengujian otomatis (unittest bawaan Python)
│   ├── test_structures.py      # Unit test 7 struktur data
│   └── test_academic_system.py # Uji integrasi alur KRS, undo, antrean, graph
└── docs/
    ├── benchmark_chart.png # Grafik hasil pengukuran benchmark
    └── panduan-demo.md     # Skenario demo presentasi langkah demi langkah
```

**Alur ketergantungan:** `main.py` / `gui_server.py` → `academic_system.py` → `models.py` + `structures/`

## Kebutuhan Sistem
- **Python 3.10** atau versi lebih baru (diuji pada Python 3.12 dan 3.13).
- **Tanpa *library* eksternal** baik untuk menjalankan aplikasi utama **CLI** maupun **Web GUI** (opsional: `matplotlib` hanya diperlukan apabila ingin menggambar ulang berkas grafik `docs/benchmark_chart.png` melalui `benchmark.py`, pasang dengan `pip install -r requirements.txt`).

## Cara Menjalankan Program
1. **Clone repository dan masuk ke direktori proyek**:
   ```bash
   git clone https://github.com/akiie19/uas-struktur-data-kel4-akademik.git
   cd uas-struktur-data-kel4-akademik
   ```
2. **Jalankan aplikasi utama dalam mode CLI**:
   ```bash
   python main.py
   ```
   > **Tip Demonstrasi**: Pilih **Menu `8`** lalu **Submenu `1`** untuk memuat dataset simulasi awal (100 mahasiswa, 18 mata kuliah, 5 dosen, 11 relasi prasyarat, dan 3 KRS awal). Skenario demo lengkap ada di [`docs/panduan-demo.md`](docs/panduan-demo.md).
3. **(Alternatif) Jalankan aplikasi dalam mode Web GUI**:
   ```bash
   python gui_server.py
   ```
   Lalu buka `http://localhost:8000` di peramban. *(Opsi tambahan: `python gui_server.py --seed` untuk langsung memuat data simulasi saat server mulai, atau `--port 9000` untuk mengganti port.)*
4. **(Opsional) Jalankan pengujian *benchmark* skala 100, 1.000, dan 10.000 *record***:
   ```bash
   python benchmark.py
   ```
5. **(Opsional) Jalankan pengujian otomatis** (25 *test case*, tanpa instalasi tambahan):
   ```bash
   python -m unittest discover -s tests -v
   ```

## Daftar Menu Utama CLI (`main.py`)
1. **Data Mahasiswa** (`Array Dinamis` & `BST` — CRUD, pencarian NIM, Preorder/Inorder/Postorder, visualisasi bentuk *tree*)
2. **Data Mata Kuliah** (`Array Dinamis` & `Hash Table` — CRUD, pencarian Kode MK, info *load factor*, *resizing*, & laporan *collision*)
3. **Data Dosen** (`Array Dinamis` — CRUD & pencarian linear)
4. **Pengelolaan KRS** (Integrasi 6 Struktur Data: validasi `BST`, `Hash Table`, `Array Dinamis`, `Directed Graph`, pencatatan `Linked List`, & *snapshot* `Stack`; termasuk lihat KRS per NIM dan seluruh KRS)
5. **Riwayat Perubahan KRS & Undo** (`Linked List` kronologis & `Stack LIFO`)
6. **Antrean Layanan Registrasi** (`Queue FIFO` — *enqueue*, *dequeue*, lihat daftar antrean)
7. **Prasyarat Mata Kuliah** (`Directed Graph` — tambah/hapus relasi dengan deteksi siklus & duplikat, *adjacency list*, penelusuran `BFS` & `DFS`, serta demo variasi *Undirected* & *Weighted Graph*)
8. **Data Simulasi & Benchmark Kinerja** (Muat dataset simulasi 100 mahasiswa & jalankan pengukuran waktu eksekusi 100 / 1.000 / 10.000 data)
0. **Keluar**

## Hasil Pengujian Kinerja (*Benchmark*)
Grafik perbandingan waktu eksekusi *insert* total dan *search* 100 kunci acak pada skala `100`, `1.000`, dan `10.000` data simulasi:

![Grafik Perbandingan Waktu Eksekusi Benchmark](docs/benchmark_chart.png)
