# Panduan Instalasi — Glory Schedule v1.16

Aplikasi terdiri dari dua bagian: **backend** (Google Apps Script + Google Sheets) dan **frontend** (GitHub Pages, bisa dipasang sebagai aplikasi di HP/PWA).

## Bagian A — Backend (Google Apps Script)

1. Buka https://script.google.com → **Proyek baru**, beri nama `Glory Schedule`.
2. Ganti isi `Code.gs` dengan isi berkas **Kode.gs** (rename berkas menjadi `Kode`). Tambahkan empat berkas script (**＋ → Script**): `Notifikasi` (isi **Notifikasi.gs**), `CRM` (isi **CRM.gs**), `Impor` (isi **Impor.gs**), dan `Pengguna` (isi **Pengguna.gs**).
3. Buka **⚙️ Setelan Proyek** → centang **Show "appsscript.json" manifest file**, lalu ganti isinya dengan berkas **appsscript.json**.
4. Pilih fungsi **setupAppEnvironment** → ▶ **Run** (cukup **sekali**; aman bila terulang). Izinkan akses saat diminta.
5. Buka **Execution log**. Catat baris `🔐 AKSES DARURAT` (nama pengguna `darurat` + sandi acak). Sandi hanya tampil sekali.
6. Buka spreadsheet **🗃️ Database — Glory Schedule** di Google Drive. Sheet `Pengguna` sudah berisi akun Anda sebagai ADMIN.
7. **Deploy → New deployment → Web app** → Execute as: **Me**, Who has access: **Anyone** → Deploy → salin URL yang berakhiran `/exec`.

> Setiap kali kode backend diubah: **Deploy → Manage deployments → ✏️ → Version: New version → Deploy** (jangan membuat deployment baru agar URL tetap).

### Rahasia & keamanan
- Semua rahasia (kunci sesi, sandi darurat dalam bentuk hash, ID spreadsheet, Client ID Google) disimpan di **Script Properties**, bukan di kode, Sheets, maupun frontend.
- Satu-satunya nilai di frontend adalah URL `/exec` (bukan rahasia). Keamanan dijaga oleh token sesi + pemeriksaan peran **di server**.
- Jangan menambah editor proyek Apps Script sembarangan (editor bisa melihat Script Properties) dan jangan membagikan spreadsheet database.
- Setelah login darurat pertama, bila sandi pernah terlihat orang lain, jalankan `resetAksesDarurat` dari editor. Untuk mengeluarkan semua pengguna, jalankan `rotasiSecretSesi`.

### Mengaktifkan login Google (opsional, direkomendasikan)
1. Google Cloud Console → **APIs & Services → Credentials → Create OAuth client ID** (Web application). Pada *Authorized JavaScript origins* isi alamat GitHub Pages Anda (contoh `https://USERNAME.github.io`).
2. Salin Client ID. Masuk aplikasi dengan **akses darurat** → menu **Pengaturan** → tempel Client ID → Simpan.
3. Tambahkan guru, kepala sekolah, dan siswa di sheet `Pengguna`:

| Email | Nama | Peran | Aktif | RefID |
|---|---|---|---|---|
| guru@sekolah.sch.id | Budi Santoso, S.Pd | GURU | YA | GRU-001 |
| kepsek@sekolah.sch.id | Kepala Sekolah | KEPSEK | YA | |
| siswa@sekolah.sch.id | Nama Siswa | SISWA | YA | VII-A |

Peran: `ADMIN`, `KEPSEK`, `GURU` (RefID = ID guru), `SISWA` (RefID = ID rombel).

### Memperbarui ke versi terbaru (v1.16)
1. Tempel Kode.gs baru dan ganti isi berkas `Impor` (tambahkan juga `Notifikasi` dan `CRM` bila belum ada), dan ganti `appsscript.json` (ada izin baru: kirim email dan trigger).
2. Jalankan **setupAppEnvironment** sekali lagi (menambah kolom `Hari` dan `Setelah` pada sheet `Slot` serta kolom `Jenis` pada sheet `Mapel`). Aman: data tidak berubah, hanya menambah sheet `KopGambar`, `Revisi`, `Pengaturan`, `Antrean`, `CRM_Kontak`, `BlastWA`, `HakAkses`, kolom `NoHP`/`Email` pada sheet `Guru`, dan memformat kolom nomor sebagai teks.
3. **Deploy → Manage deployments → ✏️ → New version → Deploy**, lalu push frontend baru ke GitHub.

### Notifikasi WhatsApp (Fonnte) & Email
1. Daftar di fonnte.com → hubungkan nomor WhatsApp sekolah (scan QR) → salin **token**.
2. Isi kolom `NoHP` (08xxxxxxxxxx) dan `Email` guru di **Data Master → Guru**.
3. Menu **Notifikasi** → tempel token → centang WhatsApp/Email → isi nama institusi dan URL aplikasi → **Simpan Konfigurasi** (trigger pengirim 1 menit terpasang otomatis; bila gagal, jalankan fungsi `pasangTrigger` sekali dari editor).
4. Kirim **Pesan Uji**, lalu cek tabel Antrean.
- Token hanya tersimpan di Script Properties dan hanya tampil tersamar. Jangan menuliskannya di sheet atau chat.
- Pesan dikirim lewat antrean, jadi tombol di aplikasi tetap cepat dan kegagalan kirim tidak membatalkan revisi.
- Kuota email harian Gmail biasa sekitar 100 (Workspace sekitar 1.500). Trigger 1 menit memakai kuota waktu trigger harian; kuota akun gratis cukup untuk sekolah kecil.
- Untuk mulai, kirim ke beberapa guru dulu agar nomor WhatsApp tidak terkena pembatasan.

### CRM Kontak & Blast WhatsApp
1. Menu **CRM & Blast → Kontak** → **Sinkron dari Guru** (guru yang sudah punya NoHP/Email masuk otomatis; sinkron ulang aman dan tidak menimpa status opt-out).
2. Tambahkan wali atau siswa lewat **Impor**: satu baris satu kontak, format `Nama|08xxxxxxxxxx|email|Segmen` (maks. 500 baris; duplikat dan nomor tidak valid dilewati).
3. Tab **Blast**: centang kontak (atau biarkan kosong untuk semua kontak sesuai filter) → tulis pesan (`{nama}`, `{institusi}`) → pilih batch **10/20/50** → **Mulai Blast**. Server mengirim satu batch per menit walau halaman ditutup. Tombol **Hentikan** membatalkan sisa antrean.
4. Kontak **Opt-out** tidak pernah ikut blast (notifikasi sistem seperti penugasan pengganti tetap terkirim).
5. Tips anti-blokir WhatsApp: gunakan nomor yang sudah aktif lama, mulai batch 10, jangan kirim tautan yang sama ke ratusan nomor sekaligus, dan hanya kirim ke orang yang mengenal sekolah.
- Batas jujur: balasan WhatsApp masuk dan kata kunci STOP tidak tercatat otomatis (butuh webhook Fonnte); kuota trigger dan UrlFetch harian akun Google berlaku.

### Hak Akses per peran
Menu **Pengaturan → Hak Akses per Peran**: centang **Lihat** (menu tampil) dan **Ubah** (boleh menyimpan) untuk Kepala Sekolah, Guru, dan Siswa pada tiap fitur. Mencentang Ubah otomatis mencentang Lihat. Admin selalu penuh dan tidak bisa dikunci; hanya Admin yang bisa mengubah aturan ini. Aturan dicek di **server** pada setiap permintaan, bukan sekadar menyembunyikan menu. Pengguna perlu memuat ulang halaman untuk melihat menu yang berubah.
- Catatan: aturan bawaan sama seperti sebelumnya (Kepala Sekolah boleh menerbitkan jadwal dan melihat rekap; Guru dan Siswa hanya melihat jadwal terbit). Sebagai contoh, centang "Editor Jadwal → Ubah" untuk Kepala Sekolah bila ingin memberi izin menyusun jadwal.
- Menu "Jadwal Guru" hanya mengatur tampilan menu. Data jadwal yang terbit tetap bisa dibaca peran yang boleh melihat jadwal.

### Impor dari spreadsheet lama
1. **Pengaturan → Impor dari Spreadsheet Lama** → tempel tautan atau ID spreadsheet sumber (akun Anda harus punya akses baca).
2. Tab yang dibaca: `Guru`, `Mapel`, `Ruang`, `Rombel` (atau `Data Guru`, dst.). Judul kolom dikenali otomatis (mis. Kode/ID, Nama Guru, No HP, Email); kolom **ID/Kode wajib ada**.
3. Klik **Pratinjau** (tidak mengubah data) → periksa jumlah Baru / Diubah / Dilewati → **Jalankan Impor**. Aman diulang: data tidak pernah dihapus, hanya ID yang sama diperbarui bila isinya berbeda.

### Unduh Excel dan PDF
Pada **Jadwal Umum, Jadwal Guru, dan Jadwal Kelas**: **Unduh Excel (CSV)** membuat berkas yang langsung terbuka di Excel/Google Sheets; **Cetak / Simpan PDF** membuka dialog cetak browser (pilih "Simpan sebagai PDF"). Tampilan cetak otomatis menyembunyikan menu dan tombol.

### Jadwal hari Sabtu (ekstrakurikuler)
Hari **Sabtu** kini tersedia di Editor Jadwal, Jadwal Umum/Guru/Kelas, unduhan, dan Revisi Cepat (Minggu tetap tidak dipakai). Cara memakainya:
1. **Data Master → Mapel → Tambah**: buat mapel misalnya `EKS-PRM` — *Pramuka* (jenis ekskul lain: Paskibra, PMR, Olahraga, dst.). Instalasi baru sudah memiliki contoh mapel `EKS`.
2. **Data Master → Ruang**: tambahkan lokasi seperti *Lapangan* atau *Aula* bila belum ada.
3. Isi sel Sabtu di **Editor Jadwal** dengan mapel ekskul, guru pembina, dan ruang. Deteksi bentrok guru/ruang tetap berlaku, dan jam Sabtu ikut dihitung pada batas jam mengajar guru.
Jam pelajaran Sabtu memakai daftar jam yang sama dengan hari lain (Data Master → Slot Waktu).

### Jam per hari (Senin sampai jam ke-9) dan jam istirahat
Daftar jam diatur di **Data Master → Slot Waktu** (atau tombol **⏱ Atur Jam & Istirahat** di Editor Jadwal). Satu tabel mengatur tiga hal:
1. **Jam pelajaran umum**: Tipe `Belajar`, ID = nomor jam (1, 2, 3, …), kolom **Hari** = `Semua`.
2. **Jam khusus satu hari**: isi kolom **Hari**. Contoh *Senin jam ke-9*: ID `9`, Mulai `14:00`, Selesai `14:45`, Tipe `Belajar`, Hari `Senin`. Jam ini hanya muncul dan hanya bisa diisi pada hari Senin; hari lain bertanda – dan server menolak bila dipaksa. Anda juga bisa memberi **waktu berbeda** pada satu hari dengan menambah baris dengan ID yang sama dan Hari tertentu (mis. jam 1 Senin 07:00–08:00 untuk upacara bendera; hari lain tetap memakai waktu umum). Baris seperti ini ditandai label waktu kecil pada selnya.
3. **Istirahat**: Tipe `Istirahat`, ID bebas (mis. `IST1`, `IST2`), kolom **Setelah** = jam ke-berapa istirahat dimulai. Contoh: *Istirahat 1* → Mulai `09:15`, Selesai `09:35`, Setelah `3`; *Istirahat 2* → Mulai `11:50`, Selesai `12:30`, Setelah `6`. Istirahat tampil sebagai baris tersendiri (dengan durasi otomatis) di Editor, Jadwal Umum/Guru/Kelas, cetak PDF, dan unduhan Excel. Hari yang waktunya berbeda ditampilkan per hari.
**Tampilan di jadwal mingguan (Editor, Jadwal Guru, Jadwal Kelas):**
- Istirahat tampil sebagai baris berwarna **amber** dengan tulisan **"Istirahat 1"** / **"Istirahat 2"** dan waktunya (bila seragam di semua hari: satu pita penuh dengan durasi, mis. *Istirahat 1 (20 menit)*).
- Jika waktu istirahat berbeda antar hari, tiap hari menampilkan **"Istirahat N" + waktunya sendiri**. Jika **posisinya** berbeda (mis. Senin setelah jam 3 tetapi hari lain setelah jam 4), muncul **dua baris** pada posisi masing-masing dan hari yang tidak memakainya bertanda –, sehingga perbedaannya terlihat jelas.
- Jam pelajaran yang waktunya berbeda antar hari ditandai **"waktu per hari"** di kolom pertama dan **setiap sel menampilkan waktunya sendiri**; bila waktunya sama di semua hari, waktu cukup di kolom pertama.
- Cetak/PDF memaksa warna latar tercetak (pita istirahat dan sel berwarna) walaupun opsi "Grafis latar belakang" di dialog cetak tidak dicentang.
**Memeriksa pengaturan:** di **Data Master → Slot** terdapat kotak **Ringkasan jam per hari** yang menampilkan urutan jam dan istirahat tiap hari persis seperti yang akan tampil, beserta peringatan bila posisi Istirahat berbeda antar hari (mis. *"Istirahat 1 berada di posisi berbeda: setelah jam 3 (Senin) • setelah jam 4 (Selasa, Rabu, …)"*). Untuk menyamakan, ubah kolom **Setelah** pada baris istirahat yang berbeda (Ubah) menjadi nilai yang sama, mis. Istirahat 1 → `3` dan Istirahat 2 → `6` untuk semua hari; hapus baris istirahat khusus hari yang tidak diperlukan.
Untuk instalasi lama, tambahkan baris-baris di atas lewat tombol **＋ Tambah** pada tab Slot; kolom Hari dan Setelah dibuat otomatis oleh `setupAppEnvironment`. Instalasi baru sudah berisi jam ke-9 Senin, dua istirahat, dan contoh kegiatan. Untuk **upacara bendera** lihat bagian *Kegiatan* di bawah (jangan membuat upacara di tabel Slot, tabel itu hanya untuk nomor jam dan waktu).
Jam yang masih dipakai jadwal tidak bisa dihapus sebelum slot jadwalnya dikosongkan.

### Kegiatan: Upacara Bendera, Senam, Pramuka, Ekskul
Upacara bukan jam pelajaran, jadi dibuat sebagai **Mapel berjenis Kegiatan**, lalu dipilih di Editor Jadwal:
1. Di **Editor Jadwal**, klik sel Senin jam ke-1. Jika belum ada kegiatan, muncul petunjuk dengan tautan **＋ Tambahkan kegiatan bawaan** (atau tombol yang sama di Data Master → Mapel). Ini menambah *Upacara Bendera, Senam Pagi, Literasi, Pramuka, Ekstrakurikuler, Kerja Bakti*, serta dua program Sabtu **SABTU (Sarapan Bersama Teman Dan Guru)** dan **CERDAS (Cerita Digital Anak Sempatik)**, dan ruang *Lapangan*, dan aman diulang. Mapel lama bernama UPC atau EKS otomatis diubah menjadi Kegiatan.
2. Pilihan dropdown kini terbagi dua grup: **Mata Pelajaran** dan **Kegiatan**. Pilih *Upacara Bendera*.
3. Untuk Kegiatan, **guru/pembina dan ruang bersifat opsional**. Pilih ruang *Lapangan* bila perlu. Pilihan **Terapkan ke** menentukan jangkauannya: *Kelas ini saja*, *Semua kelas tingkat …* (mis. hanya tingkat VII), atau *Semua kelas*. Menyimpan ulang tidak menggandakan baris, dan **Kosongkan** dengan pilihan jangkauan yang sama menghapus kegiatan itu dari kelas-kelas tersebut (pelajaran lain tidak ikut terhapus).
4. Aturan khusus Kegiatan: tidak ikut deteksi bentrok guru/ruang (Lapangan boleh dipakai semua kelas bersamaan) dan tidak dihitung dalam beban mengajar/Rekap Beban. Sebaliknya, jika Lapangan sedang dipakai upacara, pelajaran biasa yang mencoba memakai Lapangan pada jam itu tetap ditolak.
5. Ingin membuat kegiatan sendiri (mis. Apel, Doa Bersama)? **Data Master → Mapel → ＋ Tambah**, ubah kolom **Jenis** menjadi *Kegiatan*. Ekskul yang ingin tetap dicek bentrok pembinanya dapat dibuat dengan Jenis *Pelajaran*.
6. Waktu upacara berbeda dari jam biasa? Di jendela pengisian sel ada tautan **"ubah waktu jam ini khusus hari X"**, misalnya jam ke-1 Senin menjadi 07:00–08:10, sementara hari lain tetap memakai waktu umum.

#### Ekstrakurikuler hari Sabtu: SABTU dan CERDAS
1. Buka **Editor Jadwal** dan klik sel pada kolom **Sabtu**. Pada hari Sabtu daftar pilihan menampilkan grup **Kegiatan & Ekstrakurikuler Sabtu** di paling atas, dengan **SABTU (Sarapan Bersama Teman Dan Guru)** dan **CERDAS (Cerita Digital Anak Sempatik)** sebagai pilihan pertama.
2. Jika keduanya belum ada, kotak petunjuk di jendela pengisian menyebutkan kegiatan yang belum tersedia dan menyediakan tautan **＋ Tambahkan kegiatan bawaan** (aman diulang; kegiatan yang sudah ada tidak berubah). Instalasi baru sudah memilikinya.
3. Pilih jam Sabtu yang diinginkan (waktu khusus Sabtu dapat diatur lewat tautan *ubah waktu jam ini khusus hari Sabtu*), lalu atur **Terapkan ke** — misalnya CERDAS hanya untuk semua kelas tingkat VII, dan SABTU untuk semua kelas. Guru pendamping dan ruang boleh dikosongkan.
4. Nama kegiatan dapat disesuaikan di **Data Master → Mapel** (ID `SABTU` dan `CERDAS`), termasuk ejaannya. Bila pendamping harus dicek bentroknya, ubah kolom Jenis menjadi *Pelajaran*.

### PJOK dan mapel yang diajar beberapa kelas bersamaan
Secara bawaan satu guru atau satu ruang hanya boleh untuk satu kelas pada satu jam. Untuk mapel seperti **Pendidikan Jasmani, Olahraga, dan Kesehatan** yang gurunya mengajar 2 kelas atau lebih di jam yang sama (mis. Jam 1–3) dan memakai ruang yang sama (Lapangan), atur **Maks. kelas bersamaan** pada mapel tersebut:
1. **Cara tercepat — dari Editor Jadwal:** klik sel jadwal, pilih mapel PJOK. Di bawah Guru dan Ruang muncul **"Kelas bersamaan untuk mapel ini"**. Pilih 2–6, lalu **Simpan pengaturan mapel**.
2. **Otomatis saat ditolak:** bila jadwal ditolak karena "Guru … sudah bertugas di VII-A pada jam yang sama", muncul tombol **"Izinkan sampai N kelas bersamaan & simpan ulang"**. Satu klik mengubah pengaturan mapel dan langsung menyimpan jadwalnya.
3. **Lewat Data Master → Mapel:** kolom **Maks Kelas Bersamaan** (1 = normal). Bisa juga diisi lewat Excel (kolom `MaksKelas`). Instalasi baru sudah memiliki mapel PJOK dengan batas 3.
Aturan yang berlaku:
- Guru **dan** ruang yang sama boleh dipakai beberapa kelas pada jam yang sama **hanya untuk mapel itu**, dan **sampai batas** yang Anda tetapkan. Kelas melebihi batas ditolak dengan pesan yang menyebut kelas yang sudah terisi.
- Mapel lain tetap tidak boleh memakai guru atau ruang yang sama pada jam itu (guru tidak bisa mengajar dua mapel berbeda sekaligus, dan Lapangan yang dipakai PJOK tidak bisa dipakai mapel lain).
- **Beban jam guru** menghitung jam bersamaan **sekali**: PJOK 2 kelas × 3 jam dihitung 3 JP, bukan 6 JP (berlaku juga di Rekap Beban dan Beranda). Batas JP guru tetap berlaku.
- **Jadwal Guru**, Excel/PDF, dan Jadwal Hari Ini menampilkan kelas bersamaan dalam satu sel, mis. **"VII-A + VII-B • Lapangan"** dengan penanda "2 kelas bersamaan". Jadwal Kelas dan Jadwal Umum tetap menampilkan per kelas.
Pembaruan ini mengubah backend: tempel `Kode.gs` dan `Impor.gs` yang baru, jalankan `setupAppEnvironment` sekali (menambah kolom `MaksKelas` pada sheet `Mapel`), lalu Deploy → New version dan push frontend. Setelah itu atur PJOK ke 2–3 lewat langkah di atas.

### Beranda: profil, kalender, dan Jadwal Hari Ini
Halaman **Beranda** kini memiliki panel di sisi kanan (di bawah konten pada layar kecil):
- **Profil**: inisial, nama, peran, penanda *online*, dan dua kotak ringkasan sesuai peran. Guru melihat *Total Kelas* dan *Beban Jam / batas JP* (Kegiatan tidak dihitung); Siswa melihat kelasnya dan jumlah jam hari ini; Admin dan Kepala Sekolah melihat total rombel dan guru.
- **Kalender** bulanan dengan tanggal hari ini disorot, serta tombol ‹ › untuk pindah bulan.
- **Jadwal Hari Ini**: Guru melihat jam mengajarnya hari ini, Siswa melihat pelajaran kelasnya, Admin/Kepala Sekolah melihat ringkasan tiap jam (jumlah kelas yang sudah terisi) beserta istirahat. Jam yang sudah lewat diredupkan, jam yang sedang berlangsung diberi penanda *Sedang berlangsung*, dan jam berikutnya diberi penanda *Berikutnya • N mnt*; daftar menyegar sendiri tiap menit. Waktu mengikuti jam khusus per hari (mis. jam ke-9 hanya Senin). Pada hari Minggu tampil pesan tidak ada jadwal.
Banner di atas Beranda kini dilengkapi ilustrasi. Pembaruan ini hanya pada frontend; backend tidak perlu diubah.

### Impor data dari Excel (menu "Impor Excel")
Mengisi Guru, Mapel, Ruang, Rombel, dan Slot Waktu sekaligus dari satu file, tanpa input satu per satu.
1. Buka menu **Impor Excel** (atau tombol **⬆ Impor Excel** di Data Master) → **Unduh Template Excel**. Template berisi sheet *Guru, Mapel, Ruang, Rombel, Slot* beserta contoh baris dan sheet *Petunjuk*.
2. Isi di Excel (satu baris = satu data, kolom **ID wajib**), simpan sebagai `.xlsx`. Nama sheet harus sesuai; sheet yang tidak diisi dilewati. Judul kolom dikenali otomatis (mis. *Kode* = ID, *Nama Guru*, *No HP*, *Jam Mulai*).
3. **Pilih file Excel** → aplikasi menampilkan sheet dan jumlah baris yang terbaca. Centang sheet yang ingin diimpor → **Pratinjau** (tidak mengubah data): tabel *Baru / Diubah / Sama / Dilewati* dan daftar baris bermasalah beserta **nomor baris Excel** dan alasannya.
4. Perbaiki di Excel bila perlu, lalu **Terapkan Impor**. Baris yang valid disimpan; baris bermasalah dilewati.
Aturan yang berlaku otomatis: **sel kosong tidak menimpa data lama**; ID sama = diperbarui (bukan ganda); impor ulang file yang sama tidak mengubah apa pun. Nomor HP (0812…, 62812…, 812…) dinormalkan ke 08…, email dijadikan huruf kecil, jam `7:30`, `07:30:00`, atau format jam Excel diubah ke `07:30`, Hari `senin` menjadi `Senin`, Tingkat Rombel diturunkan dari ID (VII-A → VII) bila kosong, dan Jenis Mapel hanya *Pelajaran/Kegiatan*. Nomor HP atau email tidak valid dikosongkan dengan peringatan (baris tetap masuk). Maksimal 2000 baris per sheet. Hanya Admin (atau peran yang diberi hak Ubah pada Data Master) yang dapat mengimpor.
Catatan: fitur membaca Excel memuat pustaka dari internet (cdnjs), jadi perangkat perlu terhubung internet saat mengimpor atau mengunduh template. Format `.csv` tidak didukung karena satu file hanya memuat satu tabel.

### Tanda tangan dan cap sekolah
Menu **Pengaturan → Tanda Tangan & Cap Sekolah** untuk mengunggah gambar **tanda tangan Kepala Sekolah (kiri)**, **tanda tangan Waka Kurikulum (kanan)**, dan **cap sekolah**. Untuk masing-masing gambar:
- **Hapus latar belakang**: aktif secara bawaan. Warna latar (kertas putih/foto) menjadi transparan sehingga hasil cetak bersih dan hasilnya disimpan sebagai PNG. Atur **Kekuatan hapus latar** (0–100) dengan penggeser: naikkan bila masih ada sisa bayangan kertas, turunkan bila goresan tanda tangan ikut memudar. Matikan centang untuk memakai gambar apa adanya.
- **Lebar (mm)**: ttd 10–80 mm, cap 15–60 mm.
- **Cap**: pilih letaknya di tanda tangan Kepala Sekolah atau Waka, lalu **geser kiri/kanan** dan **atas/bawah** (mm) sampai menimpa tanda tangan seperti cap asli. Cap dicetak dengan efek tembus pandang agar tanda tangan di bawahnya tetap terlihat.
- **Pratinjau** di bawah kotak unggah menampilkan hasil (latar kotak-kotak = bagian transparan) sebelum disimpan, lalu klik **Simpan Tanda Tangan & Cap**.
Tips: unggah foto atau scan **asli** agar penggeser latar bisa dicoba berkali-kali; gambar yang sudah tersimpan tidak bisa diproses ulang tanpa diunggah lagi. Gunakan foto tanda tangan di kertas putih dengan pencahayaan merata. Gambar otomatis diperkecil agar ringan.

### Judul cetak jadwal (semester dan tahun ajaran)
Di **Pengaturan → Kop Sekolah & Penandatangan → C. Judul Cetak Jadwal** isi **Judul** (kosong = "JADWAL PELAJARAN"), pilih **Semester** (Ganjil/Genap), dan isi **Tahun ajaran** (format `2026 - 2027`). Hasil cetak/PDF Jadwal Umum, Guru, dan Kelas menampilkan, di bawah kop dan di tengah halaman:
**JADWAL PELAJARAN SEMESTER GENAP**
**TAHUN AJARAN 2026 - 2027**
Judul yang sama menjadi dua baris pertama setelah kop pada unduhan Excel (CSV). Ganti semester dan tahun ajaran setiap pergantian semester; pratinjau di bawah kolom langsung menunjukkan hasilnya.
Tata letak cetak: kertas **A4 landscape**; tabel yang lebar (mis. Jadwal Umum dengan 9 jam dan 2 istirahat) otomatis disesuaikan agar semua kolom muat dalam satu lebar halaman, dan baris judul kolom diulang pada tiap halaman.

### Kop sekolah, logo, dan tanda tangan
Menu **Pengaturan → Kop Sekolah & Penandatangan** punya dua cara membuat kop untuk **Cetak / Simpan PDF**. Pilih satu lewat tombol *Jenis kop*:
- **A. Gambar Kop Jadi** — unggah kop yang sudah dibuat (JPG/PNG, mis. dari Canva/Word). Gambar otomatis dioptimalkan di peramban (maks. ±1600 px). Atur **Lebar (mm)** 50–277 dan **Tinggi (mm)**. Dengan *Kunci rasio* aktif, tinggi dihitung otomatis dari lebar agar gambar tidak gepeng; matikan bila ingin tinggi manual (5–150 mm). Lebar 277 mm = selebar kertas A4 landscape setelah margin.
- **B. Susunan Teks & Logo** — isi instansi, nama sekolah, alamat, kontak. **Logo Kabupaten/Pemda** tampil di kiri dan **Logo Sekolah** di kanan (bila hanya satu logo, tampil di kiri). **Tinggi logo** 8–40 mm. Bagian *Pratinjau Kop* menampilkan hasilnya langsung sebelum disimpan.
- **Penandatangan**: nama dan NIP **Kepala Sekolah di kiri**, **Waka Kurikulum di kanan**; tanggal terisi otomatis.
Catatan:
- Pada **Unduh Excel (CSV)** kop berupa baris teks (instansi, nama sekolah, alamat, kontak) karena CSV tidak bisa memuat gambar. Isi bagian B bila ingin kop muncul di Excel.
- Pada dialog cetak, pilih "Simpan sebagai PDF", ukuran **A4 landscape**, dan matikan *Headers and footers*. Gambar kop yang lebarnya melebihi halaman otomatis dikecilkan agar muat.
- Gambar disimpan di sheet `KopGambar` (dipecah otomatis) dan hanya diunduh sekali per perangkat; bila diganti, perangkat lain mengambil versi baru otomatis.

## Bagian B — Frontend (GitHub Pages)

1. Ekstrak ZIP frontend. Folder hasil ekstraksi **adalah** folder yang akan di-`git init` (tidak ada folder pembungkus lain). Buka `js/config.js` dan ganti `GANTI_DENGAN_ID_DEPLOYMENT` dengan URL `/exec` dari langkah A7.
2. Buat repository **Public** baru di GitHub (jangan centang README/.gitignore).
3. Buka terminal **di dalam folder hasil ekstraksi** dan pastikan `index.html` terlihat di daftar teratas:
```bash
ls            # Windows PowerShell: dir  → harus ada index.html
git init
git add .
git commit -m "Glory Schedule v1.16"
git branch -M main
git remote add origin https://github.com/USERNAME/NAMA-REPO.git
git push -u origin main
```
   Saat diminta kata sandi, gunakan **Personal Access Token** (scope `repo`), bukan sandi akun. Saat mengetik, layar memang tidak menampilkan apa pun.
4. Repo → **Settings → Pages** → Source: *Deploy from a branch* → `main` + `/ (root)` → Save. Tunggu 1–2 menit.
5. Buka `https://USERNAME.github.io/NAMA-REPO/`. Tekan **Ctrl+Shift+R** bila tampilan lama masih muncul.
6. Pasang di HP: buka di Chrome → menu ⋮ → **Tambahkan ke layar utama**.

> Jangan unggah lewat tombol *Upload files* di web GitHub — struktur folder `css/` dan `js/` akan rusak.

## Cara pakai singkat
- **Revisi Cepat (Admin)**: pilih guru, tanggal, rentang jam → sistem menampilkan guru yang kosong pada jam itu (mapel sejenis di urutan atas) → pilih pengganti; pengganti diberi tahu lewat WhatsApp/Email.
- **Admin**: Data Master → lengkapi guru, mapel, ruang, rombel, jam. Editor Jadwal → klik sel untuk mengisi (bentrok ditolak otomatis). Beranda → **Terbitkan Jadwal**.
- **Guru / Siswa**: hanya melihat jadwal yang sudah terbit. **Kepala Sekolah**: melihat draf, rekap beban, dan dapat menerbitkan.

## Catatan batasan
- Unduh Excel berupa **CSV** (bukan .xlsx); PDF dibuat lewat cetak browser.
- Balasan WhatsApp masuk dan kata kunci STOP belum tercatat otomatis (butuh webhook Fonnte).
- Pengujian: logika server diuji dengan simulasi dan seluruh halaman diuji dengan browser simulasi. Sebelum dipakai sekolah, lakukan uji coba dengan data nyata dan beberapa akun.

## Kendala umum
| Gejala | Solusi |
|---|---|
| Layar menampilkan "Konfigurasi belum lengkap" | Isi `GAS_URL` di `js/config.js`, lalu `git add . && git commit -m "config" && git push` |
| Halaman 404 | `index.html` tidak berada di root repo; ulangi dari folder yang benar |
| Halaman tanpa warna | Folder `css/` dan `js/` tidak ikut terunggah; push ulang via terminal |
| Perubahan backend tidak terasa | Deploy **New version** pada deployment yang sama |
| "Akun belum terdaftar" | Tambahkan email di sheet `Pengguna` |
| Login darurat terkunci | Tunggu 15 menit atau jalankan `resetAksesDarurat` |
