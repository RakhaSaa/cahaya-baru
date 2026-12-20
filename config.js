/* =====================================================================
   PENGATURAN HADIAH - Cahaya Baru Simulator
   Berkas ini boleh diedit langsung di GitHub (ikon pensil), lalu Commit.
   Perubahan tayang sekitar 1-2 menit kemudian.

   bobot  = angka relatif, TIDAK harus berjumlah 100.
            Peluang sebuah hadiah = bobotnya dibagi jumlah semua bobot.
   zonk   = true berarti tidak ada hadiah ("Belum beruntung").
   Contoh bawaan di bawah: 40 + 15 + 3 + 42 = 100, jadi:
     Permen 40% | Snack/cokelat 15% | Mystery Box 3% | Belum beruntung 42%
     Peluang dapat hadiah = 58%

   Aturan lain:
   - Setiap ending BARU yang ditemukan pemain memberi 1 tiket putar.
   - Hasil putaran ditentukan oleh nama pemain + nomor putaran, jadi nama
     yang sama selalu mendapat hasil yang sama di HP mana pun.
   - Mau ganti nama hadiah (misalnya "Beng-Beng")? Cukup ubah tulisan nama.
   - Mau tanpa zonk? Hapus baris "Belum beruntung" (atau isi bobot 0).
   ===================================================================== */
window.CB_CONFIG = {
  hadiah: [
    { nama: 'Permen',             emoji: '🍬', bobot: 40 },
    { nama: 'Snack atau cokelat', emoji: '🍫', bobot: 15 },
    { nama: 'Mystery Box',        emoji: '🎁', bobot: 3 },
    { nama: 'Belum beruntung',    emoji: '😅', bobot: 42, zonk: true }
  ]
};
