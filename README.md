# Demo Moelyana Music Editing

Situs ini adalah **demo** aplikasi musik untuk band live dan latihan: playback multitrack, click dan aba-aba, chord & lirik yang ikut lagu, setlist, dan Mode Panggung. Semua lagu, nama, dan acara di dalamnya hanya contoh.

Demo berdiri sendiri. Tidak ada database, server, atau akun asli yang tersambung.

## Akun demo

| Username | Peran | Yang bisa dicoba |
|---|---|---|
| `demo.admin` | Admin tim | Semua fitur, termasuk Tim dan Penyedia AI |
| `demo.md` | MD / Worship leader | Tambah dan ubah lagu, susun acara |
| `demo.operator` | Operator | Mode Panggung, tidak bisa mengubah lagu |
| `demo.anggota` | Anggota | Lihat lagu dan chart saja |

Sandi semua akun: `demo1234`

## Cara mencoba

1. Di halaman masuk, tekan salah satu tombol **Akun demo**.
2. Tekan **Akun & data demo** di bilah kuning paling atas. Di sana ada daftar fitur yang enak dicoba dulu.
3. Buka **Mode Panggung**, lalu tekan **Play**. Click dan aba-aba terdengar bersama musik. Untuk memisahkannya ke telinga kiri dan kanan seperti di panggung, buka **Pengaturan → Mode output → Split**.
4. Mau ganti peran? Tekan **Akun & data demo**, pilih akun lain.
5. Mau mulai lagi dari awal? Tekan **Akun & data demo → Reset data demo**.

## Cara memasang di GitHub Pages

Tidak perlu menulis kode. Cukup unggah berkas.

1. Buat akun di <https://github.com> bila belum punya, lalu verifikasi email.
2. Buka <https://github.com/new>. Isi nama repository, misalnya `moelyana-demo`. Pilih **Public**. Jangan centang "Add a README". Klik **Create repository**.
3. Klik tautan **uploading an existing file**. Buka folder `moelyana-demo` hasil ekstrak ZIP, pilih **semua isinya** (Ctrl+A), lalu seret ke area unggah. Yang diseret adalah isinya, bukan folder induknya.
4. Tunggu sampai semua berkas selesai (sekitar 24 MB), lalu klik **Commit changes**.
5. Cek halaman repository: harus terlihat `index.html`, `pisah.html`, `sw.js`, dan folder `audio`, `css`, `fonts`, `img`, `js`. Bila `.nojekyll` tidak ikut, klik **Add file → Create new file**, beri nama `.nojekyll`, biarkan kosong, lalu **Commit changes**.
6. Buka **Settings → Pages**. Pada **Source** pilih *Deploy from a branch*, branch `main`, folder `/ (root)`, lalu **Save**.
7. Tunggu 1–2 menit. Alamat demo: `https://<username-github>.github.io/<nama-repository>/`

Untuk mencoba di komputer sendiri: buka terminal di folder ini, jalankan `python -m http.server 8000`, lalu buka <http://localhost:8000> di Chrome atau Edge. Klik dua kali `index.html` tidak akan jalan.

## Batasan demo

- Data hanya tersimpan di browser tempat demo dibuka. Perangkat lain melihat data awal.
- **Ikuti chart** hanya bekerja antar tab di browser yang sama. Di versi penuh, bisa antar perangkat.
- **Samakan dengan AI** dan **Pisahkan instrumen** adalah simulasi, bukan AI sungguhan. Pemisahan instrumen hanya untuk lagu "Langkah Bersama (belum dirapikan)".
- Lagu **Go Green** (MOMONON) hanya berisi pengaturan: tempo, bagian, chord, dan click reggae. Rekaman dan liriknya tidak disertakan karena hak ciptanya milik pencipta dan label. Buka lagunya, tekan **Pilih mp3**, lalu pilih file milik Anda sendiri. File itu tidak diunggah ke mana pun.
- Kunci API tidak disimpan. Login Google tidak tersedia.
- **Rekam track** memakai mikrofon Anda sendiri. Rekaman tetap di browser Anda dan hilang saat data di-reset.
- Jangan memasukkan data, sandi, atau kunci asli.

---

Created by RM Digital Studio. Lisensi komponen pihak ketiga ada di `LISENSI-PIHAK-KETIGA.txt`.
