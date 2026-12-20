/* =====================================================================
   PENGATURAN HADIAH - Cahaya Baru Simulator
   Berkas ini boleh diedit langsung di GitHub (ikon pensil), lalu Commit.
   Perubahan tayang sekitar 1-2 menit kemudian.

   bobot  = angka relatif, TIDAK harus berjumlah 100.
            Peluang sebuah hadiah = bobotnya dibagi jumlah semua bobot.
   zonk   = true berarti tidak ada hadiah ("Kurang beruntung").
   ikon   = gambar hadiah (folder img/hadiah). Kosongkan untuk memakai emoji.

   Isi sekarang: 20 + 20 + 10 + 50 = 100, jadi:
     Beng-Beng 20% | Superstar 20% | Misterius 10% | Kurang beruntung 50%
     Peluang dapat hadiah = 50%

   Aturan lain:
   - Setiap ending BARU yang ditemukan pemain memberi 1 tiket putar.
   - Hasil putaran ditentukan oleh nama pemain + nomor putaran, jadi nama
     yang sama selalu mendapat hasil yang sama di HP mana pun.
   - Hadiah "Misterius" isinya Anda tentukan sendiri di booth.
   - Mau tanpa zonk? Hapus baris "Kurang beruntung" (atau isi bobot 0).
   ===================================================================== */
window.CB_CONFIG = {
  hadiah: [
    { nama: 'Beng-Beng',        emoji: '🍫', ikon: 'img/hadiah/bengbeng_ikon.png',  bobot: 20 },
    { nama: 'Superstar',        emoji: '⭐', ikon: 'img/hadiah/superstar_ikon.png', bobot: 20 },
    { nama: 'Misterius',        emoji: '❓', ikon: 'img/hadiah/misterius_ikon.png', bobot: 10 },
    { nama: 'Kurang beruntung', emoji: '😅', ikon: 'img/hadiah/zonk_ikon.png',      bobot: 50, zonk: true }
  ]
};
