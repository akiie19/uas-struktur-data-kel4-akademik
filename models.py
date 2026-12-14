"""
Kelas entitas domain Kasus 4 (Mahasiswa, MataKuliah, Dosen, KRS) beserta objek
pendukung transaksi: RiwayatKRS (Linked List), AksiKRS (Stack undo), dan
TiketAntrean (Queue).
"""
from datetime import datetime


class Mahasiswa:
    def __init__(self, nim: str, nama: str, prodi: str, semester: int):
        self.nim = nim.strip()
        self.nama = nama.strip()
        self.prodi = prodi.strip()
        self.semester = int(semester)

    def __str__(self) -> str:
        return f"[{self.nim}] {self.nama} | Prodi: {self.prodi} | Smt {self.semester}"


class MataKuliah:
    def __init__(self, kode_mk: str, nama: str, sks: int):
        self.kode_mk = kode_mk.strip().upper()
        self.nama = nama.strip()
        self.sks = int(sks)

    def __str__(self) -> str:
        return f"[{self.kode_mk}] {self.nama} ({self.sks} SKS)"


class Dosen:
    def __init__(self, id_dosen: str, nama: str, bidang_keahlian: str):
        self.id_dosen = id_dosen.strip().upper()
        self.nama = nama.strip()
        self.bidang_keahlian = bidang_keahlian.strip()

    def __str__(self) -> str:
        return f"[{self.id_dosen}] {self.nama} | Keahlian: {self.bidang_keahlian}"


class KRS:
    def __init__(self, id_krs: str, nim: str, kode_mk: str, semester: int, status: str = "TERDAFTAR"):
        self.id_krs = id_krs.strip().upper()
        self.nim = nim.strip()
        self.kode_mk = kode_mk.strip().upper()
        self.semester = int(semester)
        self.status = status.strip().upper()  # TERDAFTAR | DIBATALKAN | LULUS

    def __str__(self) -> str:
        return (
            f"KRS({self.id_krs}) | NIM: {self.nim} | MK: {self.kode_mk} | "
            f"Smt: {self.semester} | Status: {self.status}"
        )


class RiwayatKRS:
    def __init__(self, id_krs: str, nim: str, kode_mk: str, aksi: str, keterangan: str):
        self.timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        self.id_krs = id_krs
        self.nim = nim
        self.kode_mk = kode_mk
        self.aksi = aksi
        self.keterangan = keterangan

    def __str__(self) -> str:
        return (
            f"[{self.timestamp}] {self.aksi:<10} | {self.id_krs} | "
            f"NIM:{self.nim} | MK:{self.kode_mk} ({self.keterangan})"
        )


class AksiKRS:
    def __init__(self, tipe_aksi: str, krs_obj: KRS, status_sebelumnya: str = "", status_sesudah: str = ""):
        self.tipe_aksi = tipe_aksi
        self.krs_obj = krs_obj
        self.status_sebelumnya = status_sebelumnya
        self.status_sesudah = status_sesudah

    def __str__(self) -> str:
        return f"Aksi<{self.tipe_aksi}> -> {self.krs_obj.id_krs} (NIM: {self.krs_obj.nim}, MK: {self.krs_obj.kode_mk})"


class TiketAntrean:
    def __init__(self, no_antrean: int, nim: str, keperluan: str):
        self.no_antrean = no_antrean
        self.nim = nim
        self.keperluan = keperluan
        self.waktu_daftar = datetime.now().strftime("%H:%M:%S")

    def __str__(self) -> str:
        return f"Antrean #{self.no_antrean:03d} | NIM: {self.nim} | {self.keperluan} ({self.waktu_daftar})"