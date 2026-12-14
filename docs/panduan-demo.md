# Panduan Demo Presentasi — Kelompok 4

Skenario singkat (± 10 menit) untuk menunjukkan ketujuh struktur data bekerja.
Semua langkah memakai **CLI** (`python main.py`). Angka di dalam kurung menunjukkan menu → submenu.

## 0. Persiapan (sebelum maju)
```bash
python -m unittest discover -s tests -v   # pastikan 25 tes lulus (OK)
python main.py
```
Pilih **(8 → 1)** untuk memuat data simulasi: 100 mahasiswa, 18 MK, 5 dosen, 11 relasi prasyarat, 3 KRS awal.

## 1. Dynamic Array + BST — Data Mahasiswa
| Langkah | Menu | Input | Yang ditunjukkan |
| :-- | :-: | :-- | :-- |
| Lihat data | 1 → 2 | – | Data tersimpan di Dynamic Array |
| Cari NIM | 1 → 3 | `12550110050` | Pencarian BST `O(log n)` |
| Traversal | 1 → 6 | – | Preorder, Inorder (terurut), Postorder |
| Bentuk pohon | 1 → 7 | `3` | Visualisasi BST, tinggi aktual `11` |

## 2. Hash Table — Data Mata Kuliah
| Langkah | Menu | Input | Yang ditunjukkan |
| :-- | :-: | :-- | :-- |
| Cari Kode MK | 2 → 3 | `PIF201` | Pencarian `O(1)` |
| Info hash | 2 → 6 | – | Load factor, riwayat resize `11 → 23 → 47`, collision (*separate chaining*) |

## 3. Validasi KRS (6 struktur data sekaligus)
| Langkah | Menu | Input | Hasil yang diharapkan |
| :-- | :-: | :-- | :-- |
| Prasyarat belum lulus | 4 → 1 | `12550110003`, `PIF201` | **Ditolak**: prasyarat `PIF101` belum LULUS |
| Prasyarat sudah lulus | 4 → 1 | `12550110001`, `PIF301` | **Berhasil** (PIF101 & PIF201 sudah LULUS) |
| Batalkan | 4 → 2 | `12550110001`, `PIF301` | Status menjadi `DIBATALKAN` |
| Semua KRS | 4 → 5 | – | Isi Dynamic Array KRS |

## 4. Linked List + Stack — Riwayat & Undo
| Langkah | Menu | Yang ditunjukkan |
| :-- | :-: | :-- |
| Riwayat | 5 → 1 | Log kronologis (Linked List) |
| Isi stack | 5 → 2 | Aksi terakhir di posisi *top* |
| Undo | 5 → 3 | Pembatalan dipulihkan (LIFO) |

## 5. Queue — Antrean Registrasi
| Langkah | Menu | Input |
| :-- | :-: | :-- |
| Daftar 2 tiket | 6 → 1 | `12550110001` / `Cetak KRS`, lalu `12550110002` / `Legalisir` |
| Layani | 6 → 2 | Tiket pertama yang dilayani duluan (FIFO) |

## 6. Directed Graph — Prasyarat
| Langkah | Menu | Input | Yang ditunjukkan |
| :-- | :-: | :-- | :-- |
| Adjacency list | 7 → 2 | – | Representasi graph |
| BFS / DFS | 7 → 3 / 7 → 4 | `PIF101` | Urutan penelusuran berbeda |
| Cegah siklus | 7 → 1 | `PIF701`, `PIF101` | **Ditolak**: membentuk siklus |
| Variasi | 7 → 5 | – | Undirected & weighted graph |

## 7. Benchmark
Pilih **(8 → 2)** atau jalankan `python benchmark.py`. Hasil grafiknya ada di [`benchmark_chart.png`](benchmark_chart.png).

## (Opsional) Web GUI
```bash
python gui_server.py --seed
```
Buka `http://localhost:8000`. Semua operasi di GUI memanggil `AcademicSystem` yang sama dengan CLI.
