# Sistem Manajemen Akademik dan Registrasi Mahasiswa

Proyek Ujian Akhir Semester (UAS) mata kuliah **Struktur Data (PIF251315)** — Program Studi Teknik Informatika, Fakultas Sains dan Teknologi, UIN Sultan Syarif Kasim Riau.

## Deskripsi Aplikasi
Aplikasi berbasis **Command Line Interface (CLI)** menggunakan Python dengan paradigma **Object-Oriented Programming (OOP)** untuk membantu petugas akademik mengelola data mahasiswa, mata kuliah, dosen, registrasi KRS, riwayat perubahan KRS, simulasi pembatalan (*undo*), antrean layanan registrasi, serta relasi prasyarat mata kuliah.

Seluruh tujuh struktur data wajib diimplementasikan secara mandiri (*from scratch*) tanpa memakai struktur bawaan Python sebagai pengganti implementasi inti, serta menggunakan data simulasi (minimal 100 *record* non-sensitif).

## Anggota Kelompok 4
| No | Nama | NIM | Peran |
| :-: | :--- | :--- | :--- |
| 1 | Abdul Malik Hakim | 12550112081 | Ketua — Arsitektur Sistem, Struktur Linear, Integrasi CLI |
| 2 | M. Aldho Saputra | 12550112178 | BST, Hash Table, & Pengujian Benchmark |
| 3 | Rustyawan | 12550112224 | Directed Graph (BFS/DFS), Pengujian QA, & Dokumentasi |

## Pemetaan Struktur Data
- **Dynamic Array** (`structures/linear.py`): Penyimpanan data master Mahasiswa, Mata Kuliah, Dosen, dan KRS.
- **Linked List** (`structures/linear.py`): Pencatatan kronologis riwayat perubahan KRS.
- **Stack — LIFO** (`structures/linear.py`): Simulasi *undo* aksi tambah/batal mata kuliah terakhir.
- **Queue — FIFO** (`structures/linear.py`): Antrean layanan registrasi akademik.
- **Binary Search Tree** (`structures/tree_hash.py`): Pencarian dan penelusuran terurut (preorder, inorder, postorder) data Mahasiswa berdasarkan NIM.
- **Hash Table** (`structures/tree_hash.py`): Pencarian cepat Mata Kuliah berdasarkan Kode MK dengan *Separate Chaining*, perhitungan *load factor*, dan *resizing* otomatis.
- **Directed Graph** (`structures/graph.py`): Pemodelan relasi prasyarat mata kuliah berbasis *adjacency list* lengkap dengan traversal BFS, DFS, serta demo variasi graph tidak berarah dan berbobot.

## Struktur Folder
```text
uas-struktur-data-kel4-akademik/
├── .gitignore
├── README.md
├── models.py
├── academic_system.py
├── main.py
├── gui_server.py
├── benchmark.py
├── gui/
│   ├── index.html
│   ├── style.css
│   └── app.js
└── structures/
    ├── __init__.py
    ├── linear.py
    ├── tree_hash.py
    └── graph.py

```

## Kebutuhan Sistem
- Python 3.10 atau versi lebih baru
- Tidak membutuhkan *library* eksternal baik untuk mode CLI maupun GUI (opsional: `matplotlib` hanya jika ingin memplot PNG hasil *benchmark* lewat `benchmark.py`)

## Cara Menjalankan Program
1. Clone repository ini:
   ```bash
   git clone https://github.com/akiie19/uas-struktur-data-kel4-akademik.git
   cd uas-struktur-data-kel4-akademik
   ```
2. Jalankan aplikasi dalam mode **GUI (Modern Academic Elegance Web UI)**:
   ```bash
   python gui_server.py
   ```
   *(Tambahkan `--seed` jika ingin data simulasi langsung dimuat saat server mulai, atau `--port 9000` untuk mengganti port.)*
3. Atau jalankan aplikasi utama dalam mode **CLI**:
   ```bash
   python main.py
   ```
4. (Opsional) Jalankan pengujian performa skala 100, 1.000, dan 10.000 *record* lewat terminal:
   ```bash
   python benchmark.py
   ```

## Daftar Menu Utama
1. Data Mahasiswa (Array Dinamis, BST)
2. Data Mata Kuliah (Array Dinamis, Hash Table)
3. Data Dosen (Array Dinamis)
4. KRS (Array Dinamis, BST, Hash Table, Graph, Linked List, Stack)
5. Riwayat dan Undo (Linked List, Stack)
6. Antrean Registrasi (Queue)
7. Prasyarat Mata Kuliah (Graph, BFS, DFS)
8. Data Simulasi dan Benchmark (Seluruh Struktur Data)
0. Keluar