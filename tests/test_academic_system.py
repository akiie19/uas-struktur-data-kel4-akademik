"""Pengujian integrasi alur bisnis AcademicSystem (validasi KRS, undo, antrean, graph).

Jalankan dari folder utama proyek:
    python -m unittest discover -s tests -v
"""
import os
import sys
import unittest

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from academic_system import AcademicSystem  # noqa: E402


class TestSeedData(unittest.TestCase):
    def test_seed_sesuai_dokumentasi(self):
        s = AcademicSystem()
        ok, _ = s.seed_data()
        self.assertTrue(ok)
        self.assertEqual(len(s.mahasiswa_array), 100)
        self.assertEqual(len(s.matkul_array), 18)
        self.assertEqual(len(s.dosen_array), 5)
        self.assertEqual(len(s.krs_array), 3)
        self.assertEqual(s._bst_height(), 11)
        self.assertEqual(s.matkul_hash.capacity, 47)
        self.assertEqual(sum(len(n) for _, n in s.lihat_adjacency_list()), 11)
        self.assertFalse(s.seed_data()[0])  # tidak boleh seed dua kali


class TestAlurAkademik(unittest.TestCase):
    def setUp(self):
        self.s = AcademicSystem()
        self.s.seed_data()

    def test_crud_mahasiswa(self):
        self.assertTrue(self.s.tambah_mahasiswa("999", "Uji", "TI", 1)[0])
        self.assertFalse(self.s.tambah_mahasiswa("999", "Uji", "TI", 1)[0])  # duplikat
        self.assertFalse(self.s.tambah_mahasiswa("998", "Uji", "TI", 20)[0])  # semester invalid
        self.assertTrue(self.s.ubah_mahasiswa("999", nama_baru="Baru")[0])
        self.assertEqual(self.s.cari_mahasiswa("999").nama, "Baru")
        self.assertTrue(self.s.hapus_mahasiswa("999")[0])
        self.assertIsNone(self.s.cari_mahasiswa("999"))

    def test_hapus_mahasiswa_yang_punya_krs_ditolak(self):
        self.assertFalse(self.s.hapus_mahasiswa("12550110001")[0])

    def test_validasi_prasyarat_krs(self):
        # 12550110003 belum lulus PIF101 -> PIF201 ditolak
        ok, msg = self.s.tambah_krs("12550110003", "PIF201")
        self.assertFalse(ok)
        self.assertIn("PIF101", msg)
        # 12550110001 sudah lulus PIF101 & PIF201 -> PIF301 diterima
        self.assertTrue(self.s.tambah_krs("12550110001", "PIF301")[0])
        # duplikat TERDAFTAR ditolak
        self.assertFalse(self.s.tambah_krs("12550110001", "PIF301")[0])

    def test_nim_atau_mk_tidak_ada(self):
        self.assertFalse(self.s.tambah_krs("000", "PIF101")[0])
        self.assertFalse(self.s.tambah_krs("12550110001", "XXX999")[0])

    def test_batal_dan_undo_lifo(self):
        nim = "12550110001"
        self.s.tambah_krs(nim, "PIF301")
        self.s.batal_krs(nim, "PIF301")
        self.assertEqual(self.s.lihat_krs_mahasiswa(nim)[-1].status, "DIBATALKAN")

        self.assertTrue(self.s.undo_aksi_terakhir()[0])  # pulihkan batal
        self.assertEqual(self.s.lihat_krs_mahasiswa(nim)[-1].status, "TERDAFTAR")

        self.assertTrue(self.s.undo_aksi_terakhir()[0])  # batalkan tambah
        self.assertNotIn("PIF301", [k.kode_mk for k in self.s.lihat_krs_mahasiswa(nim)])

        self.assertFalse(self.s.undo_aksi_terakhir()[0])  # stack kosong
        aksi = [r.aksi for r in self.s.lihat_riwayat_krs()]
        self.assertEqual(aksi[-4:], ["TAMBAH", "BATAL", "UNDO", "UNDO"])

    def test_antrean_fifo(self):
        self.s.daftar_antrean("12550110001", "Cetak KRS")
        self.s.daftar_antrean("12550110002", "Legalisir")
        ok, tiket = self.s.layani_antrean()
        self.assertTrue(ok)
        self.assertEqual(tiket.nim, "12550110001")
        self.assertEqual(len(self.s.lihat_antrean()), 1)
        self.assertFalse(self.s.daftar_antrean("000", "X")[0])

    def test_prasyarat_siklus_duplikat_dan_hapus(self):
        self.assertFalse(self.s.tambah_prasyarat("PIF701", "PIF101")[0])  # siklus
        self.assertFalse(self.s.tambah_prasyarat("PIF101", "PIF201")[0])  # duplikat
        self.assertFalse(self.s.tambah_prasyarat("PIF101", "PIF101")[0])  # diri sendiri
        self.assertTrue(self.s.tambah_prasyarat("PIF103", "PIF203")[0])
        self.assertTrue(self.s.hapus_prasyarat("PIF103", "PIF203")[0])
        self.assertFalse(self.s.hapus_prasyarat("PIF103", "PIF203")[0])

    def test_hapus_mk_yang_jadi_prasyarat_ditolak(self):
        self.assertFalse(self.s.hapus_matkul("PIF301")[0])
        self.assertTrue(self.s.hapus_matkul("PIF703")[0])  # tanpa relasi & KRS
        self.assertIsNone(self.s.cari_matkul("PIF703"))

    def test_bfs_dfs_dari_pif101(self):
        bfs = self.s.telusuri_bfs("PIF101")
        dfs = self.s.telusuri_dfs("PIF101")
        self.assertEqual(bfs[:2], ["PIF101", "PIF201"])
        self.assertEqual(set(bfs), set(dfs))
        self.assertEqual(len(bfs), 11)


if __name__ == "__main__":
    unittest.main()
