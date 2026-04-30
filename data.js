// Data Pembelajaran GFE Lengkap (Total 10) - Dengan 10 Kuis Masing-masing
        const gfeData = [
            {
                id: 'drive',
                title: 'Google Drive',
                url: 'https://drive.google.com/',
                videoEmbedUrl: 'https://www.youtube.com/embed/URmPlcsh6e0',
                icon: 'fa-hard-drive',
                color: 'text-sky-600',
                bgColor: 'bg-sky-100',
                gradient: 'from-sky-200 via-sky-100 to-blue-50',
                borderCol: 'border-sky-400',
                desc: 'Brankas digital aman tanpa batas.',
                steps: [
                    'Buka <b class="text-gray-900">drive.google.com</b>',
                    'Klik tombol <b class="text-gray-900">Baru (New)</b>',
                    'Pilih:<br>- Folder → untuk mengorganisasi file<br>- Upload file / Upload Folder',
                    'Klik kanan pada file/folder → <b class="text-gray-900">Bagikan</b>',
                    'Atur hak akses (Siapa saja yang memiliki link: Pelihat/Editor)'
                ],
                benefits: [
                    'Semua file tersimpan aman di cloud (awan)',
                    'Bisa diakses kapan saja dari perangkat apa saja (HP/Laptop)',
                    'Terhindar dari risiko virus flashdisk / kehilangan data',
                    'Memudahkan kolaborasi berbagi file antar guru (MGBK/MGMP)'
                ],
                quiz: [
                    { q: 'Mengapa menyimpan file di Google Drive dinilai lebih aman?', options: ['Harga mahal', 'Butuh kabel khusus', 'Tersimpan di cloud, bebas virus komputer fisik', 'Kapasitas lebih kecil dari flashdisk'], ans: 2 },
                    { q: 'Bagaimana cara membagikan folder agar penerima HANYA BISA membaca tanpa bisa mengubah isinya?', options: ['Atur akses menjadi Editor', 'Atur akses menjadi Pelihat (Viewer)', 'Kirim lewat Bluetooth', 'Cetak folder tersebut'], ans: 1 },
                    { q: 'Apa fungsi tombol "Baru" (New) di Google Drive?', options: ['Hanya untuk menghapus file', 'Membuat folder, dokumen, atau mengupload file', 'Mengganti password email', 'Keluar dari akun'], ans: 1 },
                    { q: 'Berapa kapasitas penyimpanan gratis (default) yang diberikan oleh akun Google biasa?', options: ['5 GB', '15 GB', '100 GB', 'Unlimited'], ans: 1 },
                    { q: 'Fitur apa yang bisa digunakan untuk menandai file penting agar mudah ditemukan?', options: ['Masukkan ke Sampah', 'Beri bintang (Starred)', 'Ubah nama menjadi ZZZ', 'Blokir file'], ans: 1 },
                    { q: 'File yang kita hapus di Google Drive akan masuk ke folder Sampah (Trash) dan akan terhapus permanen setelah berapa hari?', options: ['7 hari', '14 hari', '30 hari', 'Tidak pernah terhapus'], ans: 2 },
                    { q: 'Apakah kita bisa mengakses Google Drive melalui Smartphone/HP?', options: ['Tidak bisa', 'Bisa, dengan menginstal aplikasi Google Drive', 'Hanya bisa jika HP dicolok ke laptop', 'Bisa tapi hanya untuk melihat foto'], ans: 1 },
                    { q: 'Jika Anda ingin teman Anda bisa mengedit file Word yang Anda bagikan, izin apa yang diberikan?', options: ['Editor', 'Pelihat', 'Komentator', 'Pemilik'], ans: 0 },
                    { q: 'Fitur "Dibagikan kepada saya" (Shared with me) berisi...', options: ['File yang kita hapus', 'File milik orang lain yang aksesnya diberikan ke kita', 'File yang baru kita buat', 'File yang terkena virus'], ans: 1 },
                    { q: 'Bagaimana cara mencari file yang namanya lupa tapi kita ingat isinya tentang "Ujian"?', options: ['Scroll sampai bawah', 'Ketik kata "Ujian" di kolom pencarian atas', 'Buka semua folder satu per satu', 'Tidak bisa dicari'], ans: 1 }
                ]
            },
            {
                id: 'docs',
                title: 'Google Docs',
                url: 'https://docs.google.com/',
                videoEmbedUrl: 'https://www.youtube.com/embed/4iX8gMugOgw',
                icon: 'fa-file-lines',
                color: 'text-blue-600',
                bgColor: 'bg-blue-100',
                gradient: 'from-blue-200 via-blue-100 to-cyan-50',
                borderCol: 'border-blue-400',
                desc: 'Dokumen kolaboratif real-time.',
                steps: [
                    'Buka <b class="text-gray-900">docs.google.com</b>',
                    'Klik Blank / Dokumen Baru',
                    'Ketik materi/tugas',
                    'Klik Bagikan (Share)',
                    'Atur akses:<br>- <b class="text-gray-900">Viewer</b> (lihat saja)<br>- <b class="text-gray-900">Commenter</b> (komentar)<br>- <b class="text-gray-900">Editor</b> (edit bersama)',
                    'Gunakan fitur:<br>- <b class="text-gray-900">Komentar</b> → beri feedback<br>- <b class="text-gray-900">Suggesting</b> → revisi tanpa mengubah asli'
                ],
                benefits: [
                    'Kolaborasi real-time (guru & siswa)',
                    'Melatih kerja kelompok',
                    'Guru bisa memberi feedback langsung',
                    'Riwayat revisi (tracking perkembangan siswa)'
                ],
                quiz: [
                    { q: 'Fitur apa yang memungkinkan revisi tulisan siswa tanpa menghapus tulisan aslinya?', options: ['Viewer Mode', 'Terjemahkan', 'Suggesting Mode (Mode Menyarankan)', 'Page Setup'], ans: 2 },
                    { q: 'Apa keunggulan utama Google Docs dibandingkan aplikasi pengolah kata tradisional?', options: ['Bisa diinstal pakai CD', 'Kolaborasi real-time dari berbagai perangkat', 'Tidak bisa ditambahkan gambar', 'Hanya untuk ketik angka'], ans: 1 },
                    { q: 'Fitur apa yang digunakan untuk mengetik menggunakan suara tanpa keyboard?', options: ['Voice Typing (Dikte)', 'Translate', 'Word Count', 'Spell Check'], ans: 0 },
                    { q: 'Apakah kita bisa mendownload Google Docs menjadi file PDF?', options: ['Tidak bisa', 'Bisa (File > Download > PDF)', 'Harus bayar', 'Hanya bisa jadi gambar'], ans: 1 },
                    { q: 'Jika listrik mati saat Anda mengetik di Google Docs, apa yang terjadi pada dokumen Anda?', options: ['Hilang semua', 'Otomatis tersimpan di Google Drive', 'Komputer akan rusak', 'Harus mengetik ulang dari awal'], ans: 1 },
                    { q: 'Fitur untuk melihat siapa saja dan kapan dokumen diubah adalah...', options: ['Riwayat Versi (Version History)', 'Komentar', 'Bagikan', 'Jelajahi'], ans: 0 },
                    { q: 'Bagaimana cara menambahkan komentar pada kata tertentu di Docs?', options: ['Blok kata tersebut > klik kanan > Komentar', 'Hapus kata tersebut', 'Ubah warna teks', 'Ketik di bawah dokumen'], ans: 0 },
                    { q: 'Jika dokumen dibagikan dengan akses "Komentator", apa yang BISA dilakukan orang tersebut?', options: ['Mengubah teks asli', 'Menghapus dokumen', 'Memberikan catatan/komentar di tepi dokumen', 'Mengganti judul dokumen'], ans: 2 },
                    { q: 'Cara menyisipkan tabel di Google Docs adalah melalui menu...', options: ['File', 'Edit', 'Sisipkan (Insert)', 'Alat'], ans: 2 },
                    { q: 'Apakah Google Docs memiliki fitur terjemahan otomatis seluruh dokumen?', options: ['Ya (Alat > Terjemahkan Dokumen)', 'Tidak ada', 'Hanya untuk bahasa Inggris', 'Harus pakai aplikasi pihak ketiga'], ans: 0 }
                ]
            },
            {
                id: 'slides',
                title: 'Google Slides',
                url: 'https://slides.google.com/',
                videoEmbedUrl: 'https://www.youtube.com/embed/Ph91oyxEHIQ',
                icon: 'fa-desktop',
                color: 'text-yellow-600',
                bgColor: 'bg-yellow-100',
                gradient: 'from-yellow-200 via-yellow-100 to-amber-50',
                borderCol: 'border-yellow-400',
                desc: 'Presentasi visual yang memukau.',
                steps: [
                    'Buka <b class="text-gray-900">slides.google.com</b>',
                    'Klik Presentasi Baru',
                    'Pilih tema/template yang tersedia',
                    'Tambahkan Teks, Gambar, atau Video (Insert → Video)',
                    'Gunakan animasi interaktif:<br>- Transition<br>- Animations',
                    'Presentasikan atau bagikan link ke siswa'
                ],
                benefits: [
                    'Materi jadi lebih menarik & visual',
                    'Sangat mendukung siswa dengan gaya belajar visual',
                    'Bisa dibuat interaktif (Hyperlink antar slide)',
                    'Cocok untuk metode storytelling pembelajaran'
                ],
                quiz: [
                    { q: 'Fungsi utama dari Google Slides adalah untuk...', options: ['Membuat tabel hitungan', 'Membuat bahan presentasi visual', 'Menulis essay panjang', 'Mengedit foto profesional'], ans: 1 },
                    { q: 'Cara mudah memasukkan video ke dalam slide adalah...', options: ['Sisipkan (Insert) > Video > Cari di YouTube', 'Ketik link video panjang di teks', 'Tidak bisa memasukkan video', 'Print video di kertas'], ans: 0 },
                    { q: 'Untuk membuat perpindahan antar slide menjadi lebih menarik, kita menggunakan fitur...', options: ['Tema', 'Transisi (Transition)', 'Komentar', 'Bentuk'], ans: 1 },
                    { q: 'Apakah beberapa siswa bisa mengerjakan satu presentasi Google Slides yang sama secara bersamaan?', options: ['Tidak, harus bergantian', 'Ya, karena mendukung kolaborasi real-time', 'Bisa tapi harus beda komputer', 'Hanya bisa jika pakai akun berbayar'], ans: 1 },
                    { q: 'Fitur untuk menampilkan slide ke audiens dalam layar penuh disebut...', options: ['Bagikan', 'Cetak', 'Tampilkan (Present/Slideshow)', 'Unduh'], ans: 2 },
                    { q: 'Apa itu fitur Animasi pada Google Slides?', options: ['Pergerakan antar halaman slide', 'Efek gerak pada objek (teks/gambar) di dalam slide', 'Mengganti warna latar belakang', 'Membuat slide menjadi 3D'], ans: 1 },
                    { q: 'Kita bisa mengubah tampilan presentasi secara instan menggunakan...', options: ['Garis', 'Tema (Theme)', 'Word Art', 'Bagan'], ans: 1 },
                    { q: 'Apa itu Tampilan Presenter (Presenter View)?', options: ['Tampilan untuk menonton YouTube', 'Tampilan khusus presenter untuk melihat catatan slide & timer', 'Tampilan untuk nge-print slide', 'Tampilan mode gelap'], ans: 1 },
                    { q: 'Apakah file Google Slides bisa di-download menjadi file PowerPoint (.pptx)?', options: ['Bisa', 'Tidak Bisa', 'Hanya menjadi PDF', 'Hanya menjadi Gambar'], ans: 0 },
                    { q: 'Membuat menu interaktif (jika tombol diklik pindah ke slide tertentu) menggunakan fitur...', options: ['Sisipkan Link (Hyperlink) ke slide dalam presentasi ini', 'Sisipkan Gambar', 'Ubah Warna', 'Transisi'], ans: 0 }
                ]
            },
            {
                id: 'forms',
                title: 'Google Forms',
                url: 'https://forms.google.com/',
                videoEmbedUrl: 'https://www.youtube.com/embed/s8fxCbja5N4',
                icon: 'fa-list-check',
                color: 'text-purple-600',
                bgColor: 'bg-purple-100',
                gradient: 'from-purple-200 via-purple-100 to-fuchsia-50',
                borderCol: 'border-purple-400',
                desc: 'Evaluasi dan survei instan otomatis.',
                steps: [
                    'Buka <b class="text-gray-900">forms.google.com</b>',
                    'Klik Blank Form / Quiz',
                    'Isi Judul & Pertanyaan (pilihan ganda/isian)',
                    'Aktifkan Mode Kuis:<br>Settings → <b class="text-gray-900">Jadikan sebagai kuis</b>',
                    'Tentukan Jawaban benar & Skor',
                    'Klik Kirim (Send) → bagikan link'
                ],
                benefits: [
                    'Koreksi otomatis (sangat hemat waktu guru)',
                    'Analisis hasil langsung berupa grafik',
                    'Sangat cocok untuk: Pre-test, Post-test, Evaluasi harian'
                ],
                quiz: [
                    { q: 'Pengaturan apa yang HARUS diaktifkan agar Forms bisa memberi skor/koreksi otomatis?', options: ['Kumpulkan Email', 'Jadikan sebagai kuis (Make this a quiz)', 'Acak pertanyaan', 'Batasi 1 tanggapan'], ans: 1 },
                    { q: 'Jika siswa WAJIB mengisi nama sebelum lanjut, fitur apa yang diaktifkan di soal tersebut?', options: ['Kunci Jawaban', 'Wajib Diisi (Required)', 'Deskripsi', 'Validasi Respons'], ans: 1 },
                    { q: 'Di mana data jawaban siswa akan tersimpan dan dirangkum secara otomatis?', options: ['Google Slides', 'Google Docs', 'Google Sheets (Spreadsheet)', 'Google Sites'], ans: 2 },
                    { q: 'Tipe pertanyaan apa yang cocok untuk soal "Pilih lebih dari satu jawaban yang benar"?', options: ['Pilihan Ganda', 'Kotak Centang (Checkboxes)', 'Paragraf', 'Tarik-turun'], ans: 1 },
                    { q: 'Bagaimana agar siswa hanya bisa mengerjakan kuis sebanyak satu kali?', options: ['Sembunyikan link', 'Aktifkan "Batasi ke 1 tanggapan"', 'Tutup form secara manual', 'Hapus kuis setelah dibuat'], ans: 1 },
                    { q: 'Fitur "Bagian" (Section) berguna untuk...', options: ['Menghapus soal', 'Membagi kuis menjadi beberapa halaman', 'Memberi skor ganda', 'Mewarnai background soal'], ans: 1 },
                    { q: 'Apakah kita bisa memasukkan gambar atau video YouTube ke dalam Google Forms?', options: ['Bisa', 'Tidak bisa', 'Hanya gambar', 'Hanya video'], ans: 0 },
                    { q: 'Jika waktu ujian sudah habis, cara agar siswa tidak bisa mengirim jawaban lagi adalah...', options: ['Menghapus link', 'Mematikan "Terima Tanggapan" (Accepting responses)', 'Menghapus file form', 'Mengganti password email'], ans: 1 },
                    { q: 'Fitur untuk mengambil soal dari kuis Google Forms yang pernah dibuat sebelumnya disebut...', options: ['Ekspor', 'Import Pertanyaan', 'Duplikat', 'Salin Teks'], ans: 1 },
                    { q: 'Bagaimana cara melihat analisis rata-rata nilai kelas dalam bentuk grafik?', options: ['Hitung manual di kalkulator', 'Buka tab "Tanggapan" (Responses) dan lihat Ringkasan', 'Tanya ke siswa satu per satu', 'Cetak soalnya'], ans: 1 }
                ]
            },
            {
                id: 'classroom',
                title: 'Google Classroom',
                url: 'https://classroom.google.com/',
                videoEmbedUrl: 'https://www.youtube.com/embed/AMuTyLjOHsA',
                icon: 'fa-chalkboard-user',
                color: 'text-green-600',
                bgColor: 'bg-green-100',
                gradient: 'from-green-200 via-green-100 to-emerald-50',
                borderCol: 'border-green-400',
                desc: 'Pusat kendali kelas digital Anda.',
                steps: [
                    'Buka <b class="text-gray-900">classroom.google.com</b>',
                    'Klik "+" → Buat Kelas',
                    'Isi: Nama kelas & Mata pelajaran',
                    'Masuk ke menu:<br>- <b class="text-gray-900">Tugas Kelas</b> → buat materi/tugas<br>- <b class="text-gray-900">Orang</b> → tambah siswa (kode/link)',
                    'Klik Buat → Tugas / Materi / Kuis',
                    'Atur: Deadline & Nilai',
                    'Klik Posting'
                ],
                benefits: [
                    'Semua pembelajaran terpusat (tidak tercecer)',
                    'Hemat waktu dalam distribusi tugas',
                    'Penilaian otomatis dan terdokumentasi',
                    'Mendukung pembelajaran paperless'
                ],
                quiz: [
                    { q: 'Menu apa yang digunakan untuk menambah siswa melalui kode atau link?', options: ['Tugas Kelas', 'Orang (People)', 'Forum', 'Nilai'], ans: 1 },
                    { q: 'Halaman pertama (Forum/Stream) di Classroom paling cocok digunakan untuk...', options: ['Pengumuman dan diskusi singkat', 'Memberikan soal ujian sulit', 'Menyimpan video 2 jam', 'Mengeluarkan siswa'], ans: 0 },
                    { q: 'Di menu apa guru sebaiknya mengunggah Materi, Tugas, dan Kuis agar rapi?', options: ['Orang', 'Forum', 'Tugas Kelas (Classwork)', 'Pengaturan'], ans: 2 },
                    { q: 'Untuk mengelompokkan materi per Bab/Minggu di Tugas Kelas, kita gunakan fitur...', options: ['Materi Baru', 'Topik (Topic)', 'Tenggat waktu', 'Rubrik'], ans: 1 },
                    { q: 'Apa yang terjadi jika siswa terlambat mengumpulkan tugas (melewati batas waktu)?', options: ['Siswa tidak bisa mengumpulkan', 'Siswa tetap bisa mengumpulkan dengan tanda "Terlambat" (Turned in late)', 'Akun siswa terhapus', 'Tugas otomatis terhapus'], ans: 1 },
                    { q: 'Bagaimana cara membagikan tugas dimana SETIAP SISWA mendapat salinan dokumen sendiri untuk dikerjakan?', options: ['Pilih "Siswa dapat melihat file"', 'Pilih "Siswa dapat mengedit file"', 'Pilih "Buat salinan untuk setiap siswa" (Make a copy for each student)', 'Tidak bisa dilakukan'], ans: 2 },
                    { q: 'Setelah guru menilai tugas siswa, tombol apa yang ditekan agar nilai tersebut masuk ke akun siswa?', options: ['Simpan', 'Kembalikan (Return)', 'Hapus', 'Tandai Selesai'], ans: 1 },
                    { q: 'Apakah guru bisa menjadwalkan tugas agar muncul secara otomatis di hari esok?', options: ['Bisa (Gunakan Jadwalkan/Schedule)', 'Tidak Bisa', 'Harus pakai aplikasi lain', 'Hanya bisa manual setiap pagi'], ans: 0 },
                    { q: 'Jika guru ingin mengundang rekan guru lain untuk mengajar bersama di kelas yang sama, menu apa yang dibuka?', options: ['Forum', 'Tugas Kelas', 'Orang > Tambah Pengajar', 'Nilai'], ans: 2 },
                    { q: 'Fitur penilaian di Classroom yang berisi kriteria spesifik (misal: Kerapian=30, Isi=70) disebut...', options: ['Rubrik', 'Topik', 'Batas Waktu', 'Kuis'], ans: 0 }
                ]
            },
            {
                id: 'gemini',
                title: 'Gemini',
                url: 'https://gemini.google.com/',
                videoEmbedUrl: 'https://www.youtube.com/embed/ZKnisbyrddM',
                icon: 'fa-wand-magic-sparkles',
                color: 'text-indigo-600',
                bgColor: 'bg-indigo-100',
                gradient: 'from-indigo-200 via-indigo-100 to-violet-50',
                borderCol: 'border-indigo-400',
                desc: 'Asisten AI cerdas pendamping guru.',
                steps: [
                    'Buka <b class="text-gray-900">gemini.google.com</b>',
                    'Login menggunakan akun Google',
                    'Ketik <b class="text-gray-900">prompt</b> (perintah), contoh:<br><i>"Buatkan 5 soal pilihan ganda IPA kelas 5 tentang pernapasan"</i>',
                    'Edit dan sesuaikan hasil dari AI',
                    'Gunakan AI untuk: Membuat Materi, Soal, atau Ide Ice Breaking'
                ],
                benefits: [
                    'Sangat menghemat waktu persiapan guru',
                    'Membantu mengatasi "writer block" (kebuntuan ide)',
                    'Sumber inspirasi kreatif yang tidak terbatas',
                    'Langkah awal pengenalan AI dalam pendidikan'
                ],
                quiz: [
                    { q: 'Apa sebutan untuk instruksi teks yang kita berikan ke Gemini?', options: ['Coding', 'Prompt', 'Password', 'Tag'], ans: 1 },
                    { q: 'Mana contoh prompt yang paling baik dan spesifik untuk guru?', options: ['Buatkan saya soal', 'Tolong beri tugas', 'Buatkan 5 soal pilihan ganda IPA kelas 5 materi fotosintesis beserta kunci jawabannya', 'Apa itu sekolah?'], ans: 2 },
                    { q: 'Apa yang harus dilakukan guru SETELAH mendapatkan jawaban dari Gemini?', options: ['Langsung copy paste berikan ke siswa', 'Dihapus saja', 'Membaca ulang, memvalidasi (cek fakta), dan mengedit sesuai kebutuhan', 'Memblokir aplikasinya'], ans: 2 },
                    { q: 'Istilah ketika AI memberikan informasi yang salah atau mengarang fakta disebut...', options: ['Halusinasi (Hallucination)', 'Plagiasi', 'Hacking', 'Spamming'], ans: 0 },
                    { q: 'Fitur "Ekspor ke Google Docs" di Gemini berfungsi untuk...', options: ['Menghapus akun Google Docs', 'Memindahkan teks jawaban AI langsung ke dokumen Docs', 'Menerjemahkan dokumen', 'Mengirim email'], ans: 1 },
                    { q: 'Apakah Gemini bisa mengubah gaya/nada bahasa jawabannya? (Misal: Ubah bahasa ini agar mudah dipahami anak SD)', options: ['Bisa', 'Tidak bisa', 'Hanya untuk bahasa Inggris', 'Hanya untuk berbayar'], ans: 0 },
                    { q: 'Bagaimana cara Gemini mengingat konteks percakapan kita?', options: ['Harus mengetik ulang semuanya tiap kali bertanya', 'Ia secara otomatis mengingat instruksi di atasnya dalam satu kolom chat yang sama (Multi-turn)', 'Harus klik tombol Simpan', 'Ia tidak punya ingatan'], ans: 1 },
                    { q: 'Fitur "Double Check Response" (ikon Google) pada Gemini berguna untuk...', options: ['Mencari kesalahan ketik', 'Mengecek validitas jawaban AI dengan sumber asli dari Google Search', 'Menyalin teks', 'Membacakan teks'], ans: 1 },
                    { q: 'Selain teks, Gemini versi terbaru juga dapat menerima input/prompt berupa...', options: ['Hanya angka', 'Gambar', 'Teks saja', 'Aroma'], ans: 1 },
                    { q: 'Tujuan utama menggunakan Gemini bagi pendidik adalah...', options: ['Menggantikan peran guru di kelas', 'Agar siswa bebas menyontek', 'Sebagai asisten/kopilot untuk menghemat waktu dan memancing ide kreatif', 'Menurunkan standar pendidikan'], ans: 2 }
                ]
            },
            {
                id: 'sheets',
                title: 'Google Sheets',
                url: 'https://sheets.google.com/',
                videoEmbedUrl: 'https://www.youtube.com/embed/U3IAjFyzHJc',
                icon: 'fa-table-cells',
                color: 'text-emerald-600',
                bgColor: 'bg-emerald-100',
                gradient: 'from-emerald-200 via-emerald-100 to-green-50',
                borderCol: 'border-emerald-400',
                desc: 'Smart Data AI untuk rekap nilai.',
                steps: [
                    'Buka <b class="text-gray-900">sheets.google.com</b>',
                    'Input data atau nilai siswa ke dalam sel/tabel',
                    'Manfaatkan <b class="text-gray-900">Formula AI</b> (cukup tuliskan perintah yang Anda mau)',
                    'Klik fitur <b class="text-gray-900">Explore (Pelajari)</b> untuk melihat grafik dan analisis otomatis',
                    'Format tabel sesuai kebutuhan rekap'
                ],
                benefits: [
                    'Rekap nilai otomatis dan sangat presisi',
                    'Visualisasi perkembangan belajar siswa secara instan (melalui grafik cerdas)',
                    'Sangat cocok dan menghemat waktu dalam penyusunan laporan asesmen'
                ],
                quiz: [
                    { q: 'Rumus (Formula) dasar apa yang digunakan untuk MENGHITUNG TOTAL (Penjumlahan) sekelompok nilai?', options: ['=AVERAGE()', '=SUM()', '=COUNT()', '=MAX()'], ans: 1 },
                    { q: 'Fitur apa yang dengan satu klik dapat memunculkan analisis data dan grafik otomatis?', options: ['Translate', 'Pelajari (Explore)', 'Format', 'Sisipkan'], ans: 1 },
                    { q: 'Rumus =AVERAGE() digunakan untuk mencari...', options: ['Nilai Tertinggi', 'Total Nilai', 'Nilai Rata-rata', 'Nilai Terendah'], ans: 2 },
                    { q: 'Agar baris judul (Header) tetap terlihat saat kita men-scroll tabel ke bawah, kita gunakan fitur...', options: ['Bekukan Baris (Freeze Rows)', 'Lindungi Rentang', 'Sembunyikan Baris', 'Gabungkan Sel'], ans: 0 },
                    { q: 'Fitur yang mewarnai sel secara otomatis jika nilainya di bawah KKM (misal <70 berwarna merah) adalah...', options: ['Cat Warna', 'Format Bersyarat (Conditional Formatting)', 'Batas Sel', 'Filter'], ans: 1 },
                    { q: 'Fungsi dari fitur Filter (ikon corong) adalah...', options: ['Menghapus data', 'Menyaring dan menampilkan data dengan kriteria tertentu saja (misal Laki-laki saja)', 'Memperbesar teks', 'Membuat tabel baru'], ans: 1 },
                    { q: 'Bagaimana cara mencegah pengguna lain mengubah rumus nilai di sel tertentu yang Anda bagikan?', options: ['Kunci komputer', 'Matikan internet', 'Gunakan fitur "Lindungi Rentang/Sheet" (Protect Range)', 'Sembunyikan file'], ans: 2 },
                    { q: 'Jika ada lebih dari satu guru yang merekap nilai di Sheet yang sama secara bersamaan, apa yang terjadi?', options: ['Sheet akan error/crash', 'Perubahan terjadi secara real-time dan bisa dilihat siapa yang sedang mengetik', 'Hanya orang pertama yang bisa menyimpan', 'Data akan tertukar'], ans: 1 },
                    { q: 'Menambahkan opsi Pilihan (misal dropdown: Hadir, Izin, Sakit) pada sel menggunakan fitur...', options: ['Validasi Data (Data Validation)', 'Format Bersyarat', 'Filter Data', 'Rumus SUM'], ans: 0 },
                    { q: 'Garis yang membagi sel-sel dalam tabel disebut...', options: ['Batas (Borders)', 'Warna Isian', 'Merge', 'Freeze'], ans: 0 }
                ]
            },
            {
                id: 'sites',
                title: 'Google Sites',
                url: 'https://sites.google.com/',
                videoEmbedUrl: 'https://www.youtube.com/embed/LiVE6gGLEgU',
                icon: 'fa-sitemap',
                color: 'text-cyan-600',
                bgColor: 'bg-cyan-100',
                gradient: 'from-cyan-200 via-cyan-100 to-sky-50',
                borderCol: 'border-cyan-400',
                desc: 'Pembuat website kelas tanpa coding.',
                steps: [
                    'Buka <b class="text-gray-900">sites.google.com</b>',
                    'Klik tombol <b class="text-gray-900">Create (+)</b>',
                    'Tambahkan komponen seperti:<br>- Halaman materi<br>- Video (YouTube)<br>- Tugas (Google Forms/Docs)',
                    'Atur tata letak dengan cara geser (drag & drop)',
                    'Klik <b class="text-gray-900">Publish</b> untuk menampilkan web Anda'
                ],
                benefits: [
                    'Membuat website pembelajaran yang profesional tanpa perlu mengerti bahasa coding',
                    'Bisa menyematkan (embed) YouTube, Forms, Slides secara langsung',
                    'Guru bisa membangun LMS sederhana atau portal/website kelas sendiri'
                ],
                quiz: [
                    { q: 'Keunggulan utama Google Sites bagi pendidik adalah...', options: ['Berbayar bulanan', 'Membutuhkan bahasa coding HTML', 'Membuat website kelas dengan sistem drag-and-drop tanpa coding', 'Hanya bisa dibuka di PC'], ans: 2 },
                    { q: 'Bagaimana cara agar website yang sudah dibuat bisa dilihat oleh siswa/publik?', options: ['Simpan sebagai Draft', 'Klik tombol Publikasikan (Publish)', 'Download sebagai PDF', 'Cetak halamannya'], ans: 1 },
                    { q: 'Apakah kita bisa memasukkan absen/kuis dari Google Forms langsung ke dalam halaman Google Sites?', options: ['Bisa, dengan menu "Sisipkan > Formulir"', 'Tidak bisa, harus buka tab baru', 'Hanya bisa PDF', 'Bisa tapi berbayar'], ans: 0 },
                    { q: 'Fitur "Halaman" (Pages) digunakan untuk...', options: ['Menghapus web', 'Menambahkan tab/menu navigasi baru di website', 'Mewarnai tulisan', 'Membuat grafik'], ans: 1 },
                    { q: 'Menu untuk mengubah tampilan dasar web (warna dan gaya font) adalah...', options: ['Sisipkan', 'Halaman', 'Tema (Themes)', 'Pengaturan'], ans: 2 },
                    { q: 'Google Sites otomatis bersifat responsif. Artinya apa?', options: ['Tampilannya akan rusak di HP', 'Tampilannya akan menyesuaikan dengan rapi baik dibuka di Laptop, Tablet, maupun HP', 'Hanya bisa dibuka di HP Android', 'Websitenya bisa bicara'], ans: 1 },
                    { q: 'Untuk memasukkan presentasi materi, kita bisa menyematkan langsung file dari...', options: ['Google Slides', 'Notepad', 'Excel fisik', 'Microsoft Word asli'], ans: 0 },
                    { q: 'Jika ada revisi materi di Google Sites, apa yang harus dilakukan agar siswa melihat versi terbarunya?', options: ['Buat situs baru', 'Klik Publikasikan (Publish) ulang', 'Restart laptop siswa', 'Siswa harus bayar akses'], ans: 1 },
                    { q: 'Tombol untuk melihat bagaimana web akan tampil di HP atau Laptop sebelum dipublish adalah...', options: ['Salin Link', 'Pratinjau (Preview)', 'Setelan', 'Batal'], ans: 1 },
                    { q: 'Apakah kita bisa mengajak guru lain untuk bersama-sama mengedit/mengisi konten di satu Google Sites?', options: ['Ya, bisa ditambahkan sebagai Editor', 'Tidak bisa, hanya untuk satu orang', 'Bisa tapi web akan terhapus', 'Hanya bisa melihat'], ans: 0 }
                ]
            },
            {
                id: 'notebooklm',
                title: 'NotebookLM',
                url: 'https://notebooklm.google.com/',
                videoEmbedUrl: 'https://www.youtube.com/embed/k4odVegdNw4',
                icon: 'fa-book-open-reader',
                color: 'text-teal-600',
                bgColor: 'bg-teal-100',
                gradient: 'from-teal-200 via-teal-100 to-emerald-50',
                borderCol: 'border-teal-400',
                desc: 'AI pembaca dokumen & asisten riset cerdas.',
                steps: [
                    'Buka <b class="text-gray-900">notebooklm.google.com</b>',
                    'Klik <b class="text-gray-900">Create Notebook</b>',
                    'Upload sumber: PDF jurnal, Materi Word, atau Link website',
                    'Gunakan prompt seperti:<br><i>"Ringkas isi dokumen ini"</i><br><i>"Buatkan pertanyaan dari materi ini"</i><br><i>"Jelaskan untuk siswa SD"</i>'
                ],
                benefits: [
                    'Ringkasan otomatis berbasis sumber yang Anda upload (bukan asal AI)',
                    'Tanya jawab langsung dari dokumen yang dianalisis',
                    'Fitur <b class="text-gray-900">Audio Overview</b> (materi diubah menjadi seperti podcast interaktif)',
                    'Sangat membantu menyusun kajian teori (cocok untuk mahasiswa S2/peneliti)'
                ],
                quiz: [
                    { q: 'Perbedaan utama NotebookLM dengan Gemini biasa adalah...', options: ['NotebookLM bisa menggambar', 'NotebookLM hanya menjawab berdasarkan DOKUMEN/SUMBER yang kita upload', 'NotebookLM berbayar mahal', 'NotebookLM adalah aplikasi HP'], ans: 1 },
                    { q: 'Fitur "Audio Overview" mengubah dokumen kita menjadi apa?', options: ['Video kartun', 'Percakapan audio mirip siaran Podcast antara 2 orang', 'Lagu dangdut', 'Alarm HP'], ans: 1 },
                    { q: 'Jenis file apa yang BISA diupload sebagai "Sumber" (Source) di NotebookLM?', options: ['File lagu .mp3', 'File PDF, Teks, dan Link Website', 'File installer .exe', 'File video .mp4'], ans: 1 },
                    { q: 'Jika kita bertanya "Buatkan ringkasan dari bab 3", darimana NotebookLM mengambil jawabannya?', options: ['Mencari acak di Google', 'Dari dokumen spesifik yang telah kita upload di dalam Notebook', 'Dari Wikipedia', 'Mengarang bebas'], ans: 1 },
                    { q: 'Apa fungsi angka kecil (Kutipan/Citation) pada akhir kalimat jawaban NotebookLM?', options: ['Hanya hiasan', 'Menunjukkan jumlah kata', 'Bisa diklik untuk melompat langsung ke bagian dokumen asli yang menjadi sumber jawaban', 'Harga langganan'], ans: 2 },
                    { q: 'Berapa banyak Sumber (Source) yang saat ini bisa ditambahkan ke dalam satu Notebook?', options: ['Hanya 1', 'Banyak (Bisa puluhan sumber sekaligus)', 'Tidak bisa upload sumber', 'Hanya 2 file saja'], ans: 1 },
                    { q: 'Apakah catatan (Notes) yang dihasilkan AI bisa kita simpan di dalam NotebookLM?', options: ['Tidak bisa', 'Ya, bisa di "Pin" untuk dibaca lagi nanti', 'Harus di print langsung', 'Otomatis terhapus'], ans: 1 },
                    { q: 'Keuntungan menggunakan NotebookLM bagi mahasiswa/guru yang sedang riset (menyusun PTK/Tesis) adalah...', options: ['Menggantikan tugas menulis sepenuhnya', 'Memudahkan membaca dan mencari info dari puluhan jurnal PDF tebal secara instan', 'Membuat layout skripsi otomatis', 'Menghapus plagiasi'], ans: 1 },
                    { q: 'Apakah dokumen yang kita upload ke NotebookLM akan disebarkan ke publik oleh Google?', options: ['Ya, semua orang bisa baca', 'Tidak, data bersifat privat dan tidak dipakai melatih AI publik', 'Tergantung jumlah file', 'Akan dikirim via email acak'], ans: 1 },
                    { q: 'Selain merangkum, apa hal lain yang bisa diminta ke NotebookLM dari dokumen kita?', options: ['"Buatkan panduan belajar/kuis pilihan ganda berdasarkan dokumen ini"', '"Pesan makanan online"', '"Edit foto ini"', '"Matikan laptop"'], ans: 0 }
                ]
            },
            {
                id: 'vids',
                title: 'Google Vids',
                url: 'https://workspace.google.com/products/vids/',
                videoEmbedUrl: 'https://www.youtube.com/embed/NfmEDa9T5KY',
                icon: 'fa-film',
                color: 'text-rose-600',
                bgColor: 'bg-rose-100',
                gradient: 'from-rose-200 via-rose-100 to-pink-50',
                borderCol: 'border-rose-400',
                desc: 'Generator video pembelajaran otomatis dengan AI.',
                steps: [
                    'Buka aplikasi <b class="text-gray-900">Google Vids</b> (di Workspace Anda)',
                    'Klik <b class="text-gray-900">Create Video</b>',
                    'Pilih template yang tersedia',
                    'Masukkan prompt perintah, contoh:<br><i>"Video pembelajaran organ pernapasan kelas 5"</i>',
                    'AI akan men-generate Script, Narasi suara, dan Visual',
                    'Edit sesuai selera lalu <b class="text-gray-900">Publish</b>'
                ],
                benefits: [
                    'Guru bisa membuat video pembelajaran tanpa perlu skill editing video yang rumit',
                    'Sangat cocok untuk pembelajaran berdiferensiasi (gaya belajar visual-audio)',
                    'Menghemat waktu produksi media ajar interaktif'
                ],
                quiz: [
                    { q: 'Tujuan utama dari aplikasi Google Vids adalah...', options: ['Membuat video pembelajaran/presentasi dengan bantuan AI', 'Aplikasi untuk meeting online', 'Untuk mengedit kode program', 'Aplikasi chat guru'], ans: 0 },
                    { q: 'Berdasarkan satu prompt teks (misal: "Bikin video tentang Tata Surya"), apa yang bisa di-generate otomatis oleh Google Vids?', options: ['Hanya teks judul', 'Script naskah, aset gambar/video stock, dan voiceover (suara AI)', 'Hanya lagu background', 'Aplikasi Android baru'], ans: 1 },
                    { q: 'Apakah kita WAJIB merekam suara kita sendiri untuk video di Google Vids?', options: ['Ya, wajib', 'Tidak, kita bisa menggunakan fitur Voiceover AI (Text-to-Speech)', 'Harus bayar aktor pengisi suara', 'Suara tidak didukung'], ans: 1 },
                    { q: 'Jika AI memilih gambar/video stock yang kurang cocok, apa yang bisa dilakukan guru?', options: ['Harus buat ulang dari awal', 'Tidak bisa diganti', 'Menggantinya (Replace) dengan gambar sendiri atau cari dari Google Drive/Stock', 'Aplikasi harus di-uninstall'], ans: 2 },
                    { q: 'Interface/Tampilan Google Vids paling mirip dengan kombinasi antara aplikasi...', options: ['Google Sheets & Google Sites', 'Google Slides & Aplikasi Video Editor (memiliki Timeline)', 'Google Forms & Google Classroom', 'Notepad & Kalkulator'], ans: 1 },
                    { q: 'Apakah Google Vids mendukung kolaborasi tim secara real-time (seperti Google Docs)?', options: ['Tidak', 'Ya, beberapa guru bisa mengedit video bersama-sama', 'Hanya untuk menonton', 'Hanya bisa dibagikan via flashdisk'], ans: 1 },
                    { q: 'Fitur "Teleprompter" di dalam Google Vids berguna saat...', options: ['Kita ingin merekam diri sendiri (kamera) sambil membaca naskah tanpa perlu menghafal', 'Untuk mengedit warna video', 'Mengubah video jadi teks PDF', 'Membuat grafis 3D'], ans: 0 },
                    { q: 'Di mana file hasil Google Vids secara otomatis disimpan?', options: ['Youtube', 'Tiktok', 'Google Drive', 'Harddisk komputer lokal'], ans: 2 },
                    { q: 'Bagaimana cara mendistribusikan video Vids yang sudah jadi ke siswa?', options: ['Harus di-download dulu baru bisa ditonton', 'Cukup bagikan Link (Share) atau Export ke MP4', 'Dikirim lewat kantor pos', 'Hanya bisa ditonton di ruang guru'], ans: 1 },
                    { q: 'Mengapa Google Vids sangat mendukung pembelajaran berdiferensiasi?', options: ['Karena teksnya sulit dibaca', 'Karena hanya bisa diakses siswa pintar', 'Karena memadukan gaya belajar Visual (gambar/video), Auditori (suara/narasi), dan Membaca (teks presentasi)', 'Karena aplikasinya sangat mahal'], ans: 2 }
                ]
            }
        ];