saya merubah 2 baris di notes.py ada angka 0 saya rubah jadi 1 di baris lain angka 0 saya rubah jadi 2

sya juga merubah 1 baris di file satunya. angka 14 saya rubah jadi 15

Ringkasan Claude:
Ada 3 baris yang berubah di 2 file, dan semuanya terlihat tidak disengaja:
1. notes.js baris 21: notes.length === 0 menjadi === 1. Bug: jika ada tepat 1 catatan, muncul "No notes yet" dan catatan tidak tampil.
2. notes.js baris 31: rest[0] menjadi rest[2]. Bug: perintah delete tidak membaca ID yang diketik, sehingga catatan tidak terhapus.
3. lib/config.js baris 4: SESSION_TIMEOUT_MINUTES 15 menjadi 14. Mencurigakan: batas waktu berubah tanpa alasan yang terlihat.

Penilaian saya: claude berhasil menemukan 3 perubahan yang saya letakkan di 3 baris secara acak


Link PR: https://github.com/mate-academy/git-playground-task1/pull/571
