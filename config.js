/* =====================================================================
   PENGATURAN HADIAH - Cahaya Baru Simulator
   Berkas ini boleh diedit langsung di GitHub (ikon pensil), lalu Commit.
   Perubahan tayang sekitar 1-2 menit kemudian.

   bobot  = angka relatif, TIDAK harus berjumlah 100.
            Peluang sebuah hadiah = bobotnya dibagi jumlah semua bobot.
   zonk   = true berarti tidak ada hadiah ("Belum beruntung").
   Isi sekarang: 55 + 30 + 15 = 100, jadi:
     Permen 55% | Jajanan 30% | Belum beruntung 15%
     Peluang dapat hadiah = 85%
   Mystery Box sengaja dinonaktifkan (bobot 0). Aktifkan lagi dengan
   mengisi bobotnya, misalnya 3, dan kurangi bobot hadiah lain.

   Aturan lain:
   - Setiap ending BARU yang ditemukan pemain memberi 1 tiket putar.
   - Hasil putaran ditentukan oleh nama pemain + nomor putaran, jadi nama
     yang sama selalu mendapat hasil yang sama di HP mana pun.
   - Mau ganti nama hadiah (misalnya "Beng-Beng")? Cukup ubah tulisan nama.
   - Mau tanpa zonk? Hapus baris "Belum beruntung" (atau isi bobot 0).
   ===================================================================== */
window.CB_CONFIG = {
  hadiah: [
    { nama: 'Permen',          emoji: '🍬', bobot: 55 },
    { nama: 'Jajanan',         emoji: '🍪', bobot: 30 },
    { nama: 'Mystery Box',     emoji: '🎁', bobot: 0 },
    { nama: 'Belum beruntung', emoji: '😅', bobot: 15, zonk: true }
  ]
};
