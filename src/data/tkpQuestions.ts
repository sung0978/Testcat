import { SKDQuestion } from '../types/exam';

export const TKP_QUESTIONS: SKDQuestion[] = [
  {
    id: 'tkp-01',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    prompt:
      'Anda bertugas di loket pelayanan terpadu. Menjelang jam istirahat, masih ada seorang warga lansia yang tampak kebingungan mengisi formulir permohonan padahal antrean di belakangnya tinggal satu orang. Tindakan yang paling tepat Anda lakukan adalah...',
    options: [
      { key: 'A', text: 'Meminta warga tersebut membaca papan petunjuk dengan teliti lalu mengantre ulang setelah jam istirahat.' },
      { key: 'B', text: 'Segera membantunya mengisi formulir dengan ramah hingga selesai sebelum menutup loket untuk istirahat.' },
      { key: 'C', text: 'Menyuruhnya meminta bantuan keluarga atau warga lain di ruang tunggu agar antrean cepat.' },
      { key: 'D', text: 'Menutup loket tepat waktu sesuai aturan dan memintanya kembali pukul 13.00 WIB.' },
      { key: 'E', text: 'Membantunya sekadar menuliskan nama lalu menyuruhnya melanjutkan sendiri.' },
    ],
    tkpScores: { A: 2, B: 5, C: 3, D: 1, E: 4 },
    explanation:
      'Dalam nilai Pelayanan Publik (BerAKHLAK — Berorientasi Pelayanan), ASN wajib bersikap responsif, solutif, dan ramah terutama terhadap kelompok rentan/lansia. Membantu menuntaskan pengisian formulir (Opsi B = 5 poin) memastikan layanan selesai tuntas tanpa diskriminasi.',
  },
  {
    id: 'tkp-02',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    prompt:
      'Tim Anda mendapat proyek lintas bidang yang menuntut kolaborasi dengan unit lain yang selama ini terkenal kaku dan lambat merespons surat dinas. Agar target proyek tetap tercapai tepat waktu, sikap Anda adalah...',
    options: [
      { key: 'A', text: 'Menunggu balasan surat resmi dari unit tersebut sambil mengerjakan bagian tim sendiri saja.' },
      { key: 'B', text: 'Melaporkan keterlambatan unit tersebut langsung kepada pimpinan puncak.' },
      { key: 'C', text: 'Mengambil inisiatif komunikasi proaktif secara langsung dengan PIC unit terkait untuk menyelaraskan jadwal dan kebutuhan data.' },
      { key: 'D', text: 'Mengambil alih seluruh pekerjaan unit tersebut tanpa memberi tahu mereka.' },
      { key: 'E', text: 'Meminta pimpinan memindahkan tanggung jawab proyek ke unit lain.' },
    ],
    tkpScores: { A: 3, B: 2, C: 5, D: 1, E: 4 },
    explanation:
      'Aspek Jejaring Kerja menilai kemampuan membangun hubungan profesional dan kolaborasi lintas unit. Komunikasi proaktif dengan Person In Charge (Opsi C = 5 poin) memecah kebuntuan birokrasi secara konstruktif dan menjaga sinergi.',
  },
  {
    id: 'tkp-03',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    prompt:
      'Anda ditempatkan di daerah dengan adat istiadat dan bahasa daerah yang sangat berbeda dari daerah asal Anda. Pada minggu pertama bekerja, beberapa rekan kerja sering bercanda menggunakan bahasa daerah setempat sehingga Anda merasa kurang dilibatkan. Sikap Anda...',
    options: [
      { key: 'A', text: 'Menegur mereka dengan tegas agar selalu menggunakan bahasa Indonesia setiap saat termasuk saat jam santai.' },
      { key: 'B', text: 'Menarik diri dan hanya berinteraksi seperlunya untuk urusan surat-menyurat kantor.' },
      { key: 'C', text: 'Menunjukkan minat belajar memahami bahasa serta budaya setempat sambil tetap membangun komunikasi hangat dan terbuka.' },
      { key: 'D', text: 'Mengajukan permohonan mutasi ke daerah asal karena merasa tidak cocok dengan lingkungan.' },
      { key: 'E', text: 'Ikut tertawa saja meski tidak paham sambil sesekali menanyakan artinya jika diperlukan.' },
    ],
    tkpScores: { A: 2, B: 1, C: 5, D: 1, E: 4 },
    explanation:
      'Indikator Sosial Budaya mengukur kemampuan beradaptasi dan bekerja efektif dalam masyarakat majemuk. Sikap terbuka dan aktif mempelajari budaya lokal (Opsi C = 5 poin) menumbuhkan keakraban tanpa memicu gesekan.',
  },
  {
    id: 'tkp-04',
    category: 'TKP',
    subtopic: 'Teknologi Informasi & Komunikasi (TIK)',
    prompt:
      'Instansi Anda baru saja meluncurkan aplikasi persuratan elektronik baru, namun sebagian pegawai senior mengeluhkan kesulitan menggunakannya dan berniat tetap memakai cara manual. Sebagai pegawai yang lebih menguasai teknologi, Anda sebaiknya...',
    options: [
      { key: 'A', text: 'Membuat panduan ringkas bergambar dan menawarkan pendampingan praktik langsung bagi rekan yang kesulitan.' },
      { key: 'B', text: 'Membiarkan mereka memakai cara manual asalkan pekerjaan mereka tidak mengganggu bagian Anda.' },
      { key: 'C', text: 'Mengerjakan penginputan seluruh surat milik rekan senior tersebut selamanya agar cepat.' },
      { key: 'D', text: 'Menyampaikan kepada atasan bahwa pegawai senior menghambat transformasi digital.' },
      { key: 'E', text: 'Menyarankan mereka mencari tutorial sendiri di internet saat waktu luang.' },
    ],
    tkpScores: { A: 5, B: 1, C: 3, D: 2, E: 4 },
    explanation:
      'Kompetensi TIK tidak hanya soal mampu menggunakan perangkat digital, tetapi juga mendorong adopsi teknologi di organisasi. Membuat panduan praktis dan mendampingi rekan kerja (Opsi A = 5 poin) memberdayakan tim secara berkelanjutan.',
  },
  {
    id: 'tkp-05',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    prompt:
      'Anda menemukan kesalahan input angka pada laporan keuangan triwulanan yang sudah ditandatangani kepala bidang dan akan dikirim ke inspektorat besok pagi. Kesalahan tersebut dilakukan oleh rekan satu tim Anda. Sikap yang paling tepat adalah...',
    options: [
      { key: 'A', text: 'Diam saja karena laporan sudah ditandatangani atasan dan bukan Anda yang menginputnya.' },
      { key: 'B', text: 'Segera mengonfirmasi kepada rekan tersebut, menyiapkan data perbaikan akurat, dan melaporkannya secara santun kepada kepala bidang untuk revisi sebelum dikirim.' },
      { key: 'C', text: 'Memperbaiki angka secara diam-diam tanpa sepengetahuan rekan maupun kepala bidang.' },
      { key: 'D', text: 'Menunggu hasil temuan inspektorat terlebih dahulu baru menjelaskan siapa yang salah.' },
      { key: 'E', text: 'Mengkritik rekan tersebut di grup kantor agar kejadian serupa tidak terulang.' },
    ],
    tkpScores: { A: 1, B: 5, C: 2, D: 1, E: 3 },
    explanation:
      'Profesionalisme menuntut tanggung jawab penuh atas mutu dan akuntabilitas kerja tim. Mengajak rekan memverifikasi lalu melapor secara objektif dengan solusi revisi kepada pimpinan (Opsi B = 5 poin) mencegah kesalahan fatal tanpa menjatuhkan rekan.',
  },
  {
    id: 'tkp-06',
    category: 'TKP',
    subtopic: 'Anti-Radikalisme',
    prompt:
      'Di ruang istirahat kantor, seorang rekan kerja mulai sering menyebarkan narasi bahwa dasar negara Indonesia tidak lagi relevan dan mengajak pegawai lain menolak aturan upacara bendera. Respons terbaik Anda adalah...',
    options: [
      { key: 'A', text: 'Mengikuti ajakannya secara diam-diam agar tidak dianggap anti-sosial di kantor.' },
      { key: 'B', text: 'Mendebatnya dengan emosi di depan umum hingga terjadi pertengkaran sengit.' },
      { key: 'C', text: 'Menolak ajakan tersebut secara tegas dan santun, mengingatkan komitmen sumpah ASN terhadap Pancasila/UUD 1945, serta melaporkan indikasi penyebaran paham bertentangan ideologi negara kepada atasan atau unit kepatuhan internal.' },
      { key: 'D', text: 'Tidak peduli selama ia masih menyelesaikan tugas teknis hariannya.' },
      { key: 'E', text: 'Menghindarinya tanpa melakukan tindakan apa pun.' },
    ],
    tkpScores: { A: 1, B: 3, C: 5, D: 2, E: 3 },
    explanation:
      'Dalam aspek Anti-Radikalisme, ASN dituntut setia pada Pancasila, UUD 1945, NKRI, dan pemerintah yang sah, serta mampu melakukan pencegahan dini. Menolak dengan tenang namun tegas sekaligus melaporkan ke saluran kepatuhan internal (Opsi C = 5 poin) adalah langkah paling akuntabel.',
  },
  {
    id: 'tkp-07',
    category: 'TKP',
    subtopic: 'Pelayanan Publik · Penanganan Keluhan',
    prompt:
      'Seorang pemohon layanan datang dengan nada tinggi dan memarahi Anda karena berkasnya tertolak oleh sistem verifikasi otomatis, padahal persyaratan kurang lengkap berasal dari kelalaian pemohon sendiri. Anda akan...',
    options: [
      { key: 'A', text: 'Membalas dengan nada tegas agar pemohon sadar bahwa dirinya sendiri yang lalai.' },
      { key: 'B', text: 'Tetap tenang, mendengarkan keluhannya dengan empati, lalu menjelaskan kekurangan berkas dan langkah melengkapinya secara terstruktur.' },
      { key: 'C', text: 'Meninggalkan meja pelayanan sejenak agar pemohon tenang sendiri.' },
      { key: 'D', text: 'Meloloskan berkasnya secara manual agar keributan cepat berakhir.' },
      { key: 'E', text: 'Memanggil petugas keamanan sebelum berbicara sepatah kata pun.' },
    ],
    tkpScores: { A: 2, B: 5, C: 3, D: 1, E: 2 },
    explanation:
      'Pengendalian emosi dan orientasi solusi adalah kunci penanganan komplain publik. Tetap tenang, berempati, dan memandu langkah perbaikan tanpa melanggar SOP (Opsi B = 5 poin) menjaga martabat layanan publik.',
  },
  {
    id: 'tkp-08',
    category: 'TKP',
    subtopic: 'Profesionalisme · Manajemen Beban Kerja',
    prompt:
      'Atasan memberikan tugas mendadak yang harus selesai sore ini, padahal pada saat yang sama Anda masih memiliki dua laporan rutin yang tenggat waktunya juga hari ini. Langkah paling efektif adalah...',
    options: [
      { key: 'A', text: 'Mengerjakan semuanya sekaligus tanpa skala prioritas.' },
      { key: 'B', text: 'Menolak tugas mendadak tersebut karena beban kerja sudah penuh.' },
      { key: 'C', text: 'Memetakan urgensi tiap tugas, mengomunikasikan kondisi beban kerja kepada atasan untuk menyepakati prioritas, lalu fokus menyelesaikannya secara berurutan.' },
      { key: 'D', text: 'Menunda laporan rutin hingga minggu depan tanpa memberi tahu atasan.' },
      { key: 'E', text: 'Meminta rekan lain mengerjakan seluruh tugas rutin Anda.' },
    ],
    tkpScores: { A: 3, B: 1, C: 5, D: 2, E: 2 },
    explanation:
      'Mengkomunikasikan beban kerja untuk konfirmasi prioritas secara transparan (Opsi C = 5 poin) menunjukkan kecakapan manajemen waktu, integritas, dan akuntabilitas kerja.',
  },
  {
    id: 'tkp-09',
    category: 'TKP',
    subtopic: 'Jejaring Kerja · Kepemimpinan Tim',
    prompt:
      'Dalam rapat penyusunan program kerja, dua anggota tim Anda berselisih pendapat cukup tajam mengenai metode pelaksanaan kegiatan sehingga suasana rapat menjadi tegang. Sebagai ketua tim, sikap Anda...',
    options: [
      { key: 'A', text: 'Memilih salah satu pendapat teman yang paling dekat dengan Anda agar rapat cepat selesai.' },
      { key: 'B', text: 'Menunda rapat tanpa batas waktu sampai keduanya berdamai.' },
      { key: 'C', text: 'Menengahi dengan merangkum poin positif kedua gagasan, mengajak tim mengevaluasi berdasarkan kriteria efektivitas dan anggaran, lalu mengambil keputusan objektif.' },
      { key: 'D', text: 'Membiarkan mereka berdebat terus sampai ada yang mengalah.' },
      { key: 'E', text: 'Membatalkan kedua gagasan dan memaksakan ide pribadi tanpa diskusi.' },
    ],
    tkpScores: { A: 1, B: 2, C: 5, D: 1, E: 3 },
    explanation:
      'Fasilitasi konflik secara objektif berbasis data/kriteria (Opsi C = 5 poin) mencerminkan kolaborasi dan kepemimpinan demokratis yang menjaga kekompakan tim.',
  },
  {
    id: 'tkp-10',
    category: 'TKP',
    subtopic: 'TIK · Keamanan Informasi',
    prompt:
      'Saat bekerja dari ruang publik atau menggunakan jaringan Wi-Fi terbuka untuk menghadiri rapat daring, Anda perlu mengirim dokumen kepegawaian yang memuat data pribadi warga. Tindakan paling bijak terkait keamanan digital adalah...',
    options: [
      { key: 'A', text: 'Langsung mengirim dokumen melalui Wi-Fi publik karena rapat segera dimulai.' },
      { key: 'B', text: 'Menggunakan jaringan pribadi terenkripsi (tethering/VPN resmi instansi) serta mengenkripsi/melindungi kata sandi berkas sebelum dikirim.' },
      { key: 'C', text: 'Mengunggah dokumen ke tautan publik terbuka agar mudah diunduh semua peserta rapat.' },
      { key: 'D', text: 'Memfoto layar data warga dan mengirimkannya melalui pesan singkat biasa.' },
      { key: 'E', text: 'Menyimpan dokumen di komputer umum agar bisa diakses dari mana saja.' },
    ],
    tkpScores: { A: 2, B: 5, C: 1, D: 2, E: 1 },
    explanation:
      'Kesadaran keamanan siber dan perlindungan data pribadi (UU PDP) merupakan kompetensi TIK krusial ASN. Menggunakan koneksi aman serta proteksi kata sandi dokumen (Opsi B = 5 poin) mencegah kebocoran data sensitif.',
  },
  {
    id: 'tkp-11',
    category: 'TKP',
    subtopic: 'Sosial Budaya · Toleransi',
    prompt:
      'Panitia acara kantor berencana mengadakan rapat evaluasi tahunan bertepatan dengan waktu ibadah penting salah satu rekan kerja yang berbeda keyakinan. Sebagai anggota panitia, usulan Anda adalah...',
    options: [
      { key: 'A', text: 'Tetap mengadakan rapat di jam tersebut karena mayoritas peserta bisa hadir.' },
      { key: 'B', text: 'Mengusulkan penjadwalan ulang di jam yang memungkinkan seluruh anggota hadir tanpa mengganggu waktu ibadah rekan tersebut.' },
      { key: 'C', text: 'Meminta rekan tersebut tidak usah ikut rapat dan cukup membaca notula.' },
      { key: 'D', text: 'Menyuruhnya mempercepat ibadah agar rapat tidak terganggu.' },
      { key: 'E', text: 'Membatalkan acara evaluasi tahunan secara keseluruhan.' },
    ],
    tkpScores: { A: 2, B: 5, C: 3, D: 1, E: 2 },
    explanation:
      'Penghormatan atas hak beribadah dan inklusivitas tim (Opsi B = 5 poin) mewujudkan nilai Harmonis dalam ASN BerAKHLAK sekaligus menjaga partisipasi penuh seluruh anggota.',
  },
  {
    id: 'tkp-12',
    category: 'TKP',
    subtopic: 'Anti-Radikalisme · Etika Bermedia Sosial',
    prompt:
      'Anda melihat unggahan artikel di media sosial dari akun tidak dikenal yang memprovokasi kebencian terhadap kelompok masyarakat tertentu dengan mencatut nama sebuah kementerian. Sikap Anda...',
    options: [
      { key: 'A', text: 'Membagikannya ke grup WhatsApp keluarga untuk menanyakan kebenarannya.' },
      { key: 'B', text: 'Memverifikasi informasi melalui kanal resmi instansi terkait, tidak ikut menyebarkan, dan melaporkan akun/konten tersebut melalui fitur pelaporan platform.' },
      { key: 'C', text: 'Menulis komentar kasar di kolom unggahan tersebut.' },
      { key: 'D', text: 'Langsung mempercayainya karena judul artikel terlihat meyakinkan.' },
      { key: 'E', text: 'Mengabaikannya tanpa mengecek apakah informasi resmi instansi perlu diklarifikasi.' },
    ],
    tkpScores: { A: 2, B: 5, C: 1, D: 1, E: 3 },
    explanation:
      'ASN harus cakap menyaring informasi (saring sebelum sharing), merujuk sumber resmi, memutus rantai hoaks provokatif, dan memanfaatkan fitur pelaporan konten berbahaya (Opsi B = 5 poin).',
  },
  {
    id: 'tkp-13',
    category: 'TKP',
    subtopic: 'Pelayanan Publik · Inovasi Layanan',
    prompt:
      'Setiap awal bulan, antrean pengurusan surat keterangan di kantor Anda selalu membeludak hingga keluar ruangan karena banyak warga datang hanya untuk menanyakan status berkas. Gagasan yang paling relevan untuk Anda usulkan kepada pimpinan adalah...',
    options: [
      { key: 'A', text: 'Membatasi kuota pemohon maksimal 20 orang per hari.' },
      { key: 'B', text: 'Membuat sistem pelacakan status berkas daring sederhana atau notifikasi pesan otomatis sehingga warga tidak perlu datang hanya untuk mengecek progres.' },
      { key: 'C', text: 'Menambah jumlah kursi plastik di luar gedung tanpa mengubah alur layanan.' },
      { key: 'D', text: 'Menutup layanan setiap awal bulan selama dua hari untuk merapikan arsip.' },
      { key: 'E', text: 'Menyuruh warga menelepon petugas satu per satu setiap jam.' },
    ],
    tkpScores: { A: 1, B: 5, C: 3, D: 1, E: 2 },
    explanation:
      'Nilai Adaptif dan Berorientasi Pelayanan mendorong ASN menciptakan perbaikan sistemik atas akar masalah antrean, yakni transparansi status berkas secara digital/otomatis (Opsi B = 5 poin).',
  },
  {
    id: 'tkp-14',
    category: 'TKP',
    subtopic: 'Profesionalisme · Adaptabilitas',
    prompt:
      'Anda dipindahtugaskan ke divisi baru yang alur kerjanya sangat berbeda dari pengalaman Anda sebelumnya. Pada bulan pertama, target kerja terasa cukup berat. Sikap yang menunjukkan profesionalisme tinggi adalah...',
    options: [
      { key: 'A', text: 'Mempelajari SOP divisi baru secara mandiri, proaktif berdiskusi dengan mentor/rekan, serta menyusun rencana belajar harian.' },
      { key: 'B', text: 'Mengeluh kepada rekan divisi lama bahwa penempatan baru tidak sesuai minat Anda.' },
      { key: 'C', text: 'Bekerja seadanya sambil berharap segera dikembalikan ke divisi lama.' },
      { key: 'D', text: 'Menyerahkan seluruh tugas teknis kepada staf junior di divisi baru.' },
      { key: 'E', text: 'Menunggu jadwal pelatihan resmi tahun depan sebelum mulai mengerjakan tugas.' },
    ],
    tkpScores: { A: 5, B: 1, C: 1, D: 2, E: 3 },
    explanation:
      'Kemampuan belajar cepat (Kompeten & Adaptif) diukur dari inisiatif menguasai tugas baru melalui SOP, pendampingan, dan perencanaan terukur (Opsi A = 5 poin).',
  },
  {
    id: 'tkp-15',
    category: 'TKP',
    subtopic: 'Jejaring Kerja · Integritas Kolaborasi',
    prompt:
      'Seorang kenalan lama yang bekerja sebagai konsultan meminta bocoran nilai penawaran peserta tender lain di unit Anda dengan imbalan akan membantu mempercepat proyek sosial yang sedang Anda tangani. Sikap Anda...',
    options: [
      { key: 'A', text: 'Memberikan sedikit gambaran harga agar proyek sosial Anda terbantu.' },
      { key: 'B', text: 'Menolak permintaan tersebut dengan tegas karena melanggar kerahasiaan pengadaan dan etika jabatan, meski hubungan pribadi menjadi canggung.' },
      { key: 'C', text: 'Menyarankannya menghubungi rekan panitia lain saja.' },
      { key: 'D', text: 'Menerima tawaran bantuan proyek sosialnya terlebih dahulu lalu memikirkan permintaan bocoran itu nanti.' },
      { key: 'E', text: 'Memblokir nomornya tanpa menjelaskan bahwa hal tersebut melanggar aturan.' },
    ],
    tkpScores: { A: 1, B: 5, C: 1, D: 1, E: 4 },
    explanation:
      'Menjaga kerahasiaan dokumen pengadaan dan menolak konflik kepentingan dalam situasi apa pun (Opsi B = 5 poin) merupakan wujud integritas dan profesionalisme jejaring kerja yang sehat.',
  },
  {
    id: 'tkp-16',
    category: 'TKP',
    subtopic: 'Pelayanan Publik · Aksesibilitas Difabel',
    prompt:
      'Seorang penyandang disabilitas rungu datang ke meja layanan untuk mengurus administrasi kependudukan tanpa pendamping. Sebagai petugas layanan, tindakan paling tepat adalah...',
    options: [
      { key: 'A', text: 'Memintanya pulang terlebih dahulu untuk membawa pendamping keluarga.' },
      { key: 'B', text: 'Menyapanya dengan ramah, berkomunikasi menggunakan tulisan yang jelas atau alat bantu visual, dan mendampingi proses hingga selesai.' },
      { key: 'C', text: 'Berbicara sangat keras agar ia dapat mendengar.' },
      { key: 'D', text: 'Mengalihkan antreannya ke bagian paling belakang sampai loket sepi.' },
      { key: 'E', text: 'Memberikan brosur aturan layanan tanpa berinteraksi lebih lanjut.' },
    ],
    tkpScores: { A: 2, B: 5, C: 1, D: 1, E: 3 },
    explanation:
      'Pelayanan publik inklusif menuntut penyesuaian komunikasi yang bermartabat tanpa membebani pemohon disabilitas (Opsi B = 5 poin).',
  },
  {
    id: 'tkp-17',
    category: 'TKP',
    subtopic: 'Jejaring Kerja · Kemitraan Eksternal',
    prompt:
      'Instansi Anda bekerja sama dengan perguruan tinggi setempat untuk program riset data daerah, namun jadwal penyerahan data dari tim kampus mundur akibat perbedaan format tabel. Sikap Anda sebagai koordinator instansi...',
    options: [
      { key: 'A', text: 'Langsung membatalkan nota kesepahaman karena mitra dianggap tidak profesional.' },
      { key: 'B', text: 'Mengadakan pertemuan singkat bersama perwakilan tim kampus untuk menyepakati templat standar data dan tenggat baru yang realistis.' },
      { key: 'C', text: 'Mengirim surat teguran keras tanpa memberi panduan format yang diharapkan.' },
      { key: 'D', text: 'Menghentikan seluruh proyek riset menunggu inisiatif mereka.' },
      { key: 'E', text: 'Mengubah format data kampus secara sepihak tanpa konfirmasi.' },
    ],
    tkpScores: { A: 1, B: 5, C: 2, D: 2, E: 3 },
    explanation:
      'Kemitraan kolaboratif diselesaikan dengan penyelarasan standar kerja dan komunikasi konstruktif (Opsi B = 5 poin).',
  },
  {
    id: 'tkp-18',
    category: 'TKP',
    subtopic: 'TIK · Otomatisasi & Efisiensi',
    prompt:
      'Anda melihat rekan-rekan satu subbagian setiap bulan menghabiskan tiga hari penuh menyalin rekap data secara manual dari puluhan berkas spreadsheet ke satu laporan induk. Sebagai ASN yang adaptif terhadap teknologi, Anda...',
    options: [
      { key: 'A', text: 'Tetap menyalin manual seperti yang lain agar tidak dianggap sok pintar.' },
      { key: 'B', text: 'Merancang templat formula/otomasi penggabungan data sederhana, mengujinya agar akurat, lalu membagikan cara pakainya kepada tim.' },
      { key: 'C', text: 'Mengeluh kepada atasan bahwa metode kerja bagian tersebut sangat tertinggal.' },
      { key: 'D', text: 'Menggunakan otomasi hanya untuk pekerjaan pribadi dan merahasiakannya dari rekan.' },
      { key: 'E', text: 'Menyarankan pengadaan perangkat lunak mahal tanpa mengevaluasi fitur aplikasi yang sudah ada.' },
    ],
    tkpScores: { A: 2, B: 5, C: 1, D: 3, E: 3 },
    explanation:
      'Nilai Adaptif dan Kompeten pada aspek TIK tercermin dari inisiatif meningkatkan efisiensi kerja kolektif menggunakan perangkat yang tersedia (Opsi B = 5 poin).',
  },
  {
    id: 'tkp-19',
    category: 'TKP',
    subtopic: 'Sosial Budaya · Keragaman Pendapat Budaya',
    prompt:
      'Saat bertugas menyelenggarakan sosialisasi program pemerintah di wilayah adat yang menjunjung tinggi musyawarah tokoh masyarakat, warga tampak pasif saat Anda memaparkan materi teknis satu arah. Langkah Anda...',
    options: [
      { key: 'A', text: 'Mempercepat presentasi dan segera membagikan daftar hadir agar acara cepat usai.' },
      { key: 'B', text: 'Melibatkan tokoh masyarakat setempat sebagai jembatan dialog, memakai bahasa yang membumi, dan membuka forum tanya jawab santai.' },
      { key: 'C', text: 'Menilai warga tidak peduli terhadap program pemerintah.' },
      { key: 'D', text: 'Meminta aparat keamanan mewajibkan warga bertanya.' },
      { key: 'E', text: 'Menyampaikan bahwa warga wajib menaati aturan pusat tanpa perlu diskusi.' },
    ],
    tkpScores: { A: 2, B: 5, C: 1, D: 1, E: 2 },
    explanation:
      'Kepekaan sosial budaya menuntut penyesuaian pendekatan komunikasi publik dengan kearifan lokal agar pesan kebijakan diterima efektif (Opsi B = 5 poin).',
  },
  {
    id: 'tkp-20',
    category: 'TKP',
    subtopic: 'Profesionalisme · Etika Kerja Tim',
    prompt:
      'Rekan satu tim Anda mengalami musibah keluarga mendadak sehingga harus izin selama tiga hari, padahal tenggat laporan bersama semakin dekat. Sikap Anda...',
    options: [
      { key: 'A', text: 'Menuntut rekan tersebut tetap mengerjakan bagiannya dari rumah sakit.' },
      { key: 'B', text: 'Berkoordinasi dengan atasan dan anggota tim lain untuk membagi sementara porsi tugasnya agar target laporan tetap aman.' },
      { key: 'C', text: 'Membiarkan bagian laporan yang menjadi tanggung jawabnya kosong saat dikumpulkan.' },
      { key: 'D', text: 'Mengajukan protes kepada bagian kepegawaian karena izinnya mengganggu kinerja.' },
      { key: 'E', text: 'Meminta penundaan laporan hingga minggu depan tanpa menghubungi atasan.' },
    ],
    tkpScores: { A: 1, B: 5, C: 1, D: 2, E: 3 },
    explanation:
      'Solidaritas profesional dan tanggung jawab atas capaian tim diwujudkan dengan pengalihan beban tugas terkoordinasi saat situasi darurat (Opsi B = 5 poin).',
  },
  {
    id: 'tkp-21',
    category: 'TKP',
    subtopic: 'Anti-Radikalisme · Sikap Inklusif',
    prompt:
      'Salah satu anggota komunitas binaan di kantor menolak bekerja sama dalam kegiatan sosial kemasyarakatan hanya karena ketua panitia berasal dari latar belakang suku dan agama yang berbeda. Pendekatan Anda sebagai ASN pembina...',
    options: [
      { key: 'A', text: 'Mengganti ketua panitia secara sepihak agar anggota tersebut mau ikut.' },
      { key: 'B', text: 'Mengajaknya berdialog secara tenang tentang tujuan bersama program, menegaskan prinsip kesetaraan warga negara, dan memfasilitasi kerja sama profesional.' },
      { key: 'C', text: 'Membiarkan sikap intolerannya demi menghindari perdebatan.' },
      { key: 'D', text: 'Mengeluarkan seluruh anggota komunitas tersebut tanpa penjelasan.' },
      { key: 'E', text: 'Memihak salah satu pihak di forum terbuka.' },
    ],
    tkpScores: { A: 2, B: 5, C: 1, D: 2, E: 1 },
    explanation:
      'ASN berperan sebagai perekat dan pemersatu bangsa yang menegakkan prinsip non-diskriminasi melalui dialog konstruktif (Opsi B = 5 poin).',
  },
  {
    id: 'tkp-22',
    category: 'TKP',
    subtopic: 'Pelayanan Publik · Transparansi Antrean',
    prompt:
      'Seorang kenalan pejabat daerah menelepon Anda agar berkas izin milik kerabatnya didahulukan melewati antrean reguler yang sudah penuh hari ini. Sikap Anda...',
    options: [
      { key: 'A', text: 'Memprosesnya diam-diam di luar sistem antrean demi menjaga hubungan baik.' },
      { key: 'B', text: 'Menolak permintaan mendahului antrean secara sopan dan menjelaskan bahwa sistem antrean berlaku setara bagi seluruh pemohon.' },
      { key: 'C', text: 'Menyetujui asalkan kerabatnya bersedia menunggu hingga sore setelah kantor tutup.' },
      { key: 'D', text: 'Meminta rekan loket sebelah yang memproses agar bukan nama Anda yang tercatat.' },
      { key: 'E', text: 'Mematikan telepon tanpa memberi penjelasan apa pun.' },
    ],
    tkpScores: { A: 1, B: 5, C: 3, D: 1, E: 2 },
    explanation:
      'Keadilan pelayanan publik melarang perlakuan istimewa (nepotisme/kolusi) di luar prosedur resmi; penolakan santun namun tegas menjaga integritas layanan (Opsi B = 5 poin).',
  },
  {
    id: 'tkp-23',
    category: 'TKP',
    subtopic: 'TIK · Literasi Verifikasi Data',
    prompt:
      'Saat mengoperasikan dasbor data kependudukan internal, Anda menemukan angka anomali lonjakan data akibat kesalahan sinkronisasi server semalam. Tindakan pertama Anda...',
    options: [
      { key: 'A', text: 'Langsung memublikasikan angka dasbor tersebut dalam siaran pers pagi karena sudah otomatis dari sistem.' },
      { key: 'B', text: 'Menunda publikasi data, melakukan verifikasi silang log pembaruan dengan tim IT/pengelola data, dan mendokumentasikan perbaikannya.' },
      { key: 'C', text: 'Menghapus baris data yang tampak aneh secara manual tanpa melapor.' },
      { key: 'D', text: 'Menunggu hingga rapat evaluasi triwulanan bulan depan.' },
      { key: 'E', text: 'Mengabaikan anomali karena menganggap sistem komputer tidak pernah keliru.' },
    ],
    tkpScores: { A: 1, B: 5, C: 2, D: 2, E: 1 },
    explanation:
      'Kecakapan digital ASN mencakup ketelitian memvalidasi keandalan output sistem sebelum digunakan untuk keputusan atau publikasi (Opsi B = 5 poin).',
  },
  {
    id: 'tkp-24',
    category: 'TKP',
    subtopic: 'Profesionalisme · Pengembangan Diri',
    prompt:
      'Instansi mengeluarkan kebijakan kompetensi baru bahwa seluruh analis wajib memahami teknik visualisasi data modern dalam enam bulan ke depan, sementara pelatihan berbayar kantor kuotanya terbatas. Sikap Anda...',
    options: [
      { key: 'A', text: 'Menunggu giliran dikirim kantor meskipun memakan waktu dua tahun.' },
      { key: 'B', text: 'Aktif belajar mandiri melalui modul daring kredibel, berlatih pada data simulasi kerja, dan berdiskusi dengan rekan yang sudah mahir.' },
      { key: 'C', text: 'Meminta pengecualian kebijakan karena merasa kemampuan lama sudah memadai.' },
      { key: 'D', text: 'Menyerahkan tugas visualisasi data kepada pegawai magang saja.' },
      { key: 'E', text: 'Membeli sertifikat kursus tanpa mempelajari materinya.' },
    ],
    tkpScores: { A: 3, B: 5, C: 1, D: 2, E: 1 },
    explanation:
      'Nilai Kompeten dalam ASN BerAKHLAK mendorong belajar berkelanjutan secara proaktif tanpa bergantung sepenuhnya pada fasilitasi berbayar (Opsi B = 5 poin).',
  },
  {
    id: 'tkp-25',
    category: 'TKP',
    subtopic: 'Jejaring Kerja · Menerima Kritik Rekan',
    prompt:
      'Dalam rapat evaluasi, seorang rekan dari unit lain memberikan kritik cukup tajam terhadap alur dokumen yang Anda susun karena dianggap memperlambat proses verifikasi di unitnya. Respons Anda...',
    options: [
      { key: 'A', text: 'Membela diri secara emosional dan menyalahkan balik kinerja unit mereka.' },
      { key: 'B', text: 'Menyimak masukan secara terbuka, menanyakan titik hambat spesifiknya, dan mengajak bersama-sama menyederhanakan alur dokumen.' },
      { key: 'C', text: 'Diam sepanjang rapat namun tidak lagi berkomunikasi dengan rekan tersebut.' },
      { key: 'D', text: 'Langsung menarik seluruh dokumen tanpa mendiskusikan perbaikannya.' },
      { key: 'E', text: 'Menganggap kritik tersebut sebagai serangan pribadi.' },
    ],
    tkpScores: { A: 1, B: 5, C: 2, D: 3, E: 1 },
    explanation:
      'Kedewasaan profesional dalam jejaring kerja terlihat dari kemampuan mengolah kritik menjadi peluang perbaikan alur kerja lintas unit (Opsi B = 5 poin).',
  },
  {
    id: 'tkp-26',
    category: 'TKP',
    subtopic: 'Sosial Budaya · Penugasan Daerah Terpencil',
    prompt:
      'Anda dinyatakan lulus seleksi dan ditempatkan di unit pelayanan wilayah perbatasan yang akses internet dan fasilitas hiburannya terbatas. Sikap Anda menjalani penugasan tersebut...',
    options: [
      { key: 'A', text: 'Menerima penempatan dengan penuh komitmen pengabdian, beradaptasi dengan kondisi setempat, dan mencari cara kreatif agar pelayanan tetap optimal.' },
      { key: 'B', text: 'Mengundurkan diri segera setelah mengetahui lokasi penempatan.' },
      { key: 'C', text: 'Bekerja setengah hati sambil terus mencari cara pindah ke kota besar di bulan pertama.' },
      { key: 'D', text: 'Sering izin pulang ke kota asal di luar jadwal resmi.' },
      { key: 'E', text: 'Menjalankan tugas hanya jika fasilitas kantor disamakan dengan ibu kota.' },
    ],
    tkpScores: { A: 5, B: 2, C: 1, D: 1, E: 2 },
    explanation:
      'Kesediaan ditempatkan di seluruh wilayah NKRI merupakan sumpah ASN sekaligus bentuk kesiapan adaptasi sosial budaya (Opsi A = 5 poin).',
  },
  {
    id: 'tkp-27',
    category: 'TKP',
    subtopic: 'Anti-Radikalisme · Netralitas Ruang Kerja',
    prompt:
      'Anda mendapati papan pengumuman ruang kerja umum dipasangi selebaran tanpa izin yang menyudutkan kelompok keagamaan tertentu. Tindakan yang paling tepat Anda lakukan adalah...',
    options: [
      { key: 'A', text: 'Membiarkannya tertempel agar tidak menimbulkan ketegangan dengan pemasangnya.' },
      { key: 'B', text: 'Mengamankan/melepas selebaran tersebut karena melanggar tata tertib ruang kerja netral, lalu melaporkannya kepada bagian umum/kepegawaian.' },
      { key: 'C', text: 'Memotretnya dan mengunggah ke media sosial pribadi untuk memancing komentar publik.' },
      { key: 'D', text: 'Menempelkan selebaran tandingan dengan nada serupa.' },
      { key: 'E', text: 'Mengajak rekan lain berdebat panjang di depan papan pengumuman.' },
    ],
    tkpScores: { A: 2, B: 5, C: 1, D: 1, E: 2 },
    explanation:
      'Kantor pemerintah harus steril dari propaganda intoleransi; menertibkan secara prosedural dan melapor ke unit berwenang (Opsi B = 5 poin) mencegah eskalasi konflik.',
  },
  {
    id: 'tkp-28',
    category: 'TKP',
    subtopic: 'Pelayanan Publik · Kepastian Informasi',
    prompt:
      'Sistem antrean daring mengalami gangguan teknis selama 45 menit sehingga warga yang sudah datang sesuai jadwal mulai gelisah. Sebagai petugas di tempat, langkah terbaik Anda...',
    options: [
      { key: 'A', text: 'Menutup pintu ruang tunggu dan tidak memberikan penjelasan sampai sistem pulih.' },
      { key: 'B', text: 'Segera menyampaikan permohonan maaf secara terbuka kepada warga, menginformasikan perkiraan waktu pemulihan, dan menyiapkan pencatatan antrean manual sementara.' },
      { key: 'C', text: 'Menyalahkan penyedia jaringan internet pusat di hadapan warga.' },
      { key: 'D', text: 'Meminta seluruh warga pulang dan mendaftar ulang minggu depan.' },
      { key: 'E', text: 'Menunggu arahan tertulis pimpinan baru menemui warga.' },
    ],
    tkpScores: { A: 1, B: 5, C: 2, D: 2, E: 3 },
    explanation:
      'Komunikasi krisis yang jujur, cepat, dan disertai solusi darurat sementara (Opsi B = 5 poin) meredam keresahan dan menjaga kepercayaan publik.',
  },
  {
    id: 'tkp-29',
    category: 'TKP',
    subtopic: 'Profesionalisme · Ketelitian Pengadaan',
    prompt:
      'Saat menerima pengiriman barang pengadaan kantor, Anda menyadari spesifikasi dua unit perangkat tidak sepenuhnya sesuai kontrak meskipun terlihat mirip dan pemasok meminta Anda langsung menandatangani berita acara serah terima. Sikap Anda...',
    options: [
      { key: 'A', text: 'Menandatangani berita acara demi mempercepat pencairan agar penyerapan anggaran tinggi.' },
      { key: 'B', text: 'Menolak menandatangani penerimaan sebelum barang diganti sesuai spesifikasi kontrak dan mencatat ketidaksesuaian tersebut secara resmi.' },
      { key: 'C', text: 'Menerima barang tersebut dengan imbalan garansi pribadi lisan dari kurir.' },
      { key: 'D', text: 'Menyuruh staf honorer yang menandatangani berita acara.' },
      { key: 'E', text: 'Menyimpan barang tersebut di gudang tanpa membuat berita acara apa pun.' },
    ],
    tkpScores: { A: 1, B: 5, C: 2, D: 1, E: 3 },
    explanation:
      'Akuntabilitas pengelolaan aset negara melarang pengesahan penerimaan barang yang tidak sesuai kontrak (Opsi B = 5 poin).',
  },
  {
    id: 'tkp-30',
    category: 'TKP',
    subtopic: 'TIK · Etika Komunikasi Digital',
    prompt:
      'Pada malam hari di luar jam kerja, Anda menerima pesan di grup koordinasi mengenai adanya miskomunikasi jadwal rapat besok pagi yang berpotensi membuat mitra eksternal datang di jam yang salah. Langkah Anda...',
    options: [
      { key: 'A', text: 'Mengabaikan pesan hingga jam masuk kantor pukul 08.00 besok.' },
      { key: 'B', text: 'Mengonfirmasi ulang jadwal yang benar dengan singkat dan sopan di grup serta menghubungi PIC mitra agar tidak terjadi salah hadir.' },
      { key: 'C', text: 'Menyalahkan pengirim undangan di grup dengan kalimat menyindir.' },
      { key: 'D', text: 'Menghapus pesan undangan lama tanpa memberi tahu siapa pun.' },
      { key: 'E', text: 'Membiarkan mitra datang di jam salah lalu menjelaskan di tempat.' },
    ],
    tkpScores: { A: 2, B: 5, C: 1, D: 1, E: 2 },
    explanation:
      'Tindakan preventif yang cepat dan santun via kanal komunikasi digital mencegah kerugian waktu bagi mitra maupun instansi (Opsi B = 5 poin).',
  },
  {
    id: 'tkp-31',
    category: 'TKP',
    subtopic: 'Jejaring Kerja · Sinergi Lintas Generasi',
    prompt:
      'Anda bergabung dalam tim proyek yang beranggotakan pegawai senior berpengalaman dan pegawai muda yang sangat dinamis. Sering kali usulan pegawai muda dianggap kurang realistis oleh senior, sementara pegawai muda merasa senior terlalu lambat. Peran Anda...',
    options: [
      { key: 'A', text: 'Membentuk kelompok terpisah agar masing-masing bekerja sendiri.' },
      { key: 'B', text: 'Menjembatani diskusi dengan memadukan ide segar yang cepat dengan pengalaman tata kelola risiko dari rekan senior.' },
      { key: 'C', text: 'Memihak kelompok usia yang sama dengan Anda saja.' },
      { key: 'D', text: 'Diam saja dan hanya mengerjakan tugas administratif.' },
      { key: 'E', text: 'Meminta atasan membubarkan tim campuran tersebut.' },
    ],
    tkpScores: { A: 1, B: 5, C: 2, D: 3, E: 1 },
    explanation:
      'Kolaborasi lintas generasi menghasilkan inovasi yang tetap aman secara regulasi ketika keduanya saling melengkapi (Opsi B = 5 poin).',
  },
  {
    id: 'tkp-32',
    category: 'TKP',
    subtopic: 'Pelayanan Publik · Kepedulian Lingkungan Kerja',
    prompt:
      'Saat melewati ruang tunggu pelayanan yang sepi menjelang sore, Anda melihat tumpahan air minum di lantai dekat jalur masuk yang berisiko membuat pengunjung terpeleset, padahal petugas kebersihan sedang bertugas di lantai lain. Sikap Anda...',
    options: [
      { key: 'A', text: 'Berjalan melewatinya karena membersihkan lantai bukan uraian tugas jabatan Anda.' },
      { key: 'B', text: 'Segera memasang penanda peringatan atau mengelapnya dengan tisu/kain terdekat sambil mengabari petugas kebersihan demi keselamatan pengunjung.' },
      { key: 'C', text: 'Memotretnya dan mengirimkan keluhan ke grup kantor tanpa mengamankan lokasi.' },
      { key: 'D', text: 'Menunggu petugas kebersihan lewat sendiri.' },
      { key: 'E', text: 'Menegur petugas keamanan karena membiarkan lantai basah.' },
    ],
    tkpScores: { A: 1, B: 5, C: 3, D: 2, E: 2 },
    explanation:
      'Kepedulian terhadap keselamatan warga dan proaktif menangani risiko di ruang layanan merupakan bagian dari budaya pelayanan prima (Opsi B = 5 poin).',
  },
  {
    id: 'tkp-33',
    category: 'TKP',
    subtopic: 'Profesionalisme · Kepatuhan Prosedur',
    prompt:
      'Atasan langsung meminta Anda mempercepat penerbitan rekomendasi izin tertentu dengan melewatkan satu tahap verifikasi lapangan karena alasan kedekatan dengan pemohon. Sikap yang berintegritas adalah...',
    options: [
      { key: 'A', text: 'Langsung menuruti perintah atasan karena takut mendapat nilai kinerja buruk.' },
      { key: 'B', text: 'Menjelaskan secara santun kepada atasan mengenai kewajiban verifikasi lapangan sesuai regulasi dan mengusulkan penjadwalan survei tercepat agar tetap patuh aturan.' },
      { key: 'C', text: 'Melakukan verifikasi fiktif di atas kertas tanpa turun ke lapangan.' },
      { key: 'D', text: 'Meminta rekan lain yang menandatangani berkas verifikasi.' },
      { key: 'E', text: 'Melaporkan atasan ke media sosial secara anonim tanpa berdiskusi lebih dulu.' },
    ],
    tkpScores: { A: 1, B: 5, C: 1, D: 1, E: 3 },
    explanation:
      'Loyalitas ASN adalah kepada peraturan perundang-undangan dan pimpinan yang sah dalam koridor hukum; penolakan santun disertai solusi percepatan resmi menjaga kepatuhan (Opsi B = 5 poin).',
  },
  {
    id: 'tkp-34',
    category: 'TKP',
    subtopic: 'Sosial Budaya · Menghargai Kearifan Lokal',
    prompt:
      'Instansi berencana menyelenggarakan bazar produk UMKM binaan di halaman kantor. Sebagian pelaku usaha lokal merasa khawatir produk kerajinan tradisional mereka kalah bersaing dengan vendor modern dari luar daerah. Usulan Anda...',
    options: [
      { key: 'A', text: 'Menghilangkan stan produk tradisional karena dianggap kurang diminati.' },
      { key: 'B', text: 'Mengatur tata letak stan yang adil serta membantu kurasi kemasan dan promosi digital bagi produk kerajinan tradisional agar sama-sama menonjol.' },
      { key: 'C', text: 'Membatalkan acara bazar agar tidak ada yang merasa tersaingi.' },
      { key: 'D', text: 'Membatasi jumlah pengunjung pada stan vendor luar.' },
      { key: 'E', text: 'Menyerahkan nasib penjualan sepenuhnya tanpa pendampingan.' },
    ],
    tkpScores: { A: 1, B: 5, C: 2, D: 2, E: 3 },
    explanation:
      'Pemberdayaan inklusif yang mengangkat daya saing pelaku budaya/UMKM lokal menunjukkan kepekaan sosial dan keberpihakan pembangunan yang adil (Opsi B = 5 poin).',
  },
  {
    id: 'tkp-35',
    category: 'TKP',
    subtopic: 'Anti-Radikalisme · Pencegahan Dini',
    prompt:
      'Anda mengetahui adanya grup obrolan tidak resmi berisi beberapa pegawai baru yang sering membagikan tautan materi ekstremisme kekerasan dengan dalih kajian tertutup. Sikap yang paling tepat...',
    options: [
      { key: 'A', text: 'Ikut membaca materinya untuk menambah wawasan tanpa memberi tahu siapa pun.' },
      { key: 'B', text: 'Tidak menyebarkan materi tersebut, keluar atau menolak keterlibatan secara tegas, serta melaporkan temuan tersebut secara berjenjang kepada atasan dan unit pembinaan ideologi/kepegawaian.' },
      { key: 'C', text: 'Menyebarkan daftar nama anggota grup ke forum publik.' },
      { key: 'D', text: 'Menganggapnya urusan pribadi masing-masing di luar jam dinas.' },
      { key: 'E', text: 'Menghapus aplikasi pesan tanpa tindakan lanjutan.' },
    ],
    tkpScores: { A: 1, B: 5, C: 2, D: 1, E: 3 },
    explanation:
      'Deteksi dini dan pelaporan melalui saluran internal resmi merupakan kewajiban ASN untuk mencegah penyebaran paham ekstremisme di lingkungan birokrasi (Opsi B = 5 poin).',
  },
  {
    id: 'tkp-36',
    category: 'TKP',
    subtopic: 'TIK · Perlindungan Kredensial',
    prompt:
      'Seorang rekan kerja meminjam akun dan kata sandi aplikasi keuangan instansi milik Anda karena akunnya sendiri sedang bermasalah dan ia butuh menginput data segera. Sikap Anda...',
    options: [
      { key: 'A', text: 'Memberikan kata sandi Anda kali ini saja karena ia teman akrab.' },
      { key: 'B', text: 'Menolak berbagi kredensial akun secara santun karena setiap aktivitas tercatat atas nama pemilik akun, lalu membantunya menghubungi admin IT untuk pemulihan akunnya.' },
      { key: 'C', text: 'Menuliskan kata sandi di kertas catatan di meja kerjanya.' },
      { key: 'D', text: 'Membiarkannya memakai komputer Anda dalam keadaan akun Anda masih masuk.' },
      { key: 'E', text: 'Menginputkan datanya atas nama Anda tanpa memeriksa kebenaran berkas pendukung.' },
    ],
    tkpScores: { A: 1, B: 5, C: 1, D: 2, E: 2 },
    explanation:
      'Prinsip keamanan informasi (non-repudiation) melarang berbagi akun dan kata sandi; membantu eskalasi ke admin IT adalah solusi aman dan akuntabel (Opsi B = 5 poin).',
  },
  {
    id: 'tkp-37',
    category: 'TKP',
    subtopic: 'Pelayanan Publik · Evaluasi Berkelanjutan',
    prompt:
      'Setelah kotak saran dan survei kepuasan masyarakat dibuka, ternyata mayoritas keluhan menyoroti bahasa formulir permohonan yang terlalu teknis dan sulit dipahami warga awam. Langkah tindak lanjut Anda...',
    options: [
      { key: 'A', text: 'Mengabaikan survei karena formulir tersebut sudah dipakai selama sepuluh tahun.' },
      { key: 'B', text: 'Mengusulkan penyederhanaan redaksi formulir dengan bahasa Indonesia yang lugas serta menambahkan contoh pengisian yang jelas.' },
      { key: 'C', text: 'Menutup survei kepuasan agar keluhan tidak bertambah.' },
      { key: 'D', text: 'Menyarankan warga mencari jasa pengisian formulir di luar kantor.' },
      { key: 'E', text: 'Menyalahkan tingkat pendidikan pemohon.' },
    ],
    tkpScores: { A: 1, B: 5, C: 1, D: 2, E: 1 },
    explanation:
      'Umpan balik masyarakat adalah dasar perbaikan mutu layanan (continuous improvement) menuju layanan yang mudah diakses (Opsi B = 5 poin).',
  },
  {
    id: 'tkp-38',
    category: 'TKP',
    subtopic: 'Profesionalisme · Akuntabilitas Kesalahan',
    prompt:
      'Anda tidak sengaja salah mengirimkan lampiran surat undangan yang berisi versi draf awal kepada beberapa kepala dinas mitra. Begitu menyadari kekeliruan tersebut, tindakan Anda...',
    options: [
      { key: 'A', text: 'Diam saja berharap para penerima tidak memperhatikan perbedaan draf.' },
      { key: 'B', text: 'Segera melapor kepada atasan, mengirimkan surat ralat resmi disertai lampiran final yang benar kepada seluruh penerima, serta meminta maaf atas kekeliruan tersebut.' },
      { key: 'C', text: 'Menghapus jejak pengiriman di komputer tanpa mengirim klarifikasi.' },
      { key: 'D', text: 'Menyalahkan staf pengarsipan yang menyimpan draf di folder yang sama.' },
      { key: 'E', text: 'Mengirim ulang lampiran baru tanpa kata pengantar atau penjelasan ralat.' },
    ],
    tkpScores: { A: 1, B: 5, C: 1, D: 2, E: 3 },
    explanation:
      'Mengakui kekeliruan secara cepat, terbuka, dan segera melakukan koreksi resmi menunjukkan tanggung jawab dan profesionalisme tinggi (Opsi B = 5 poin).',
  },
  {
    id: 'tkp-39',
    category: 'TKP',
    subtopic: 'Jejaring Kerja · Keterbukaan Kolaborasi',
    prompt:
      'Anda mendapat tugas menyusun kajian kebijakan strategis yang bersinggungan dengan data tiga kementerian/lembaga lain. Agar hasil kajian komprehensif dan didukung banyak pihak, langkah Anda...',
    options: [
      { key: 'A', text: 'Menyusun kajian hanya berdasarkan asumsi internal agar tidak repot mengundang pihak luar.' },
      { key: 'B', text: 'Mengundang perwakilan teknis dari ketiga instansi tersebut dalam diskusi terpumpun untuk menyinkronkan data dan perspektif sejak tahap awal.' },
      { key: 'C', text: 'Mengambil data dari media sosial tanpa konfirmasi instansi pemilik data.' },
      { key: 'D', text: 'Menyerahkan seluruh penulisan kajian kepada satu instansi luar.' },
      { key: 'E', text: 'Menyelesaikan naskah final terlebih dahulu baru meminta tanda tangan persetujuan mendadak.' },
    ],
    tkpScores: { A: 2, B: 5, C: 1, D: 2, E: 2 },
    explanation:
      'Pelibatan pemangku kepentingan sejak awal penyusunan kebijakan (Opsi B = 5 poin) memperkuat validitas data dan meminimalkan ego sektoral.',
  },
  {
    id: 'tkp-40',
    category: 'TKP',
    subtopic: 'Sosial Budaya · Konflik di Lingkungan Kerja',
    prompt:
      'Terjadi salah paham antara dua pegawai di unit Anda akibat perbedaan gaya komunikasi—yang satu terbiasa berbicara lugas dengan intonasi tinggi, sedangkan yang lain merasa tersinggung karena terbiasa berkomunikasi halus. Sikap Anda sebagai rekan kerja...',
    options: [
      { key: 'A', text: 'Membesar-besarkan cerita tersebut kepada pegawai divisi lain.' },
      { key: 'B', text: 'Membantu mencairkan suasana dengan mengajak keduanya berbicara santai agar memahami perbedaan latar gaya komunikasi tanpa niat buruk.' },
      { key: 'C', text: 'Memihak rekan yang berbicara halus dan menjauhi rekan yang bersuara keras.' },
      { key: 'D', text: 'Membiarkan mereka bermusuhan sepanjang tahun.' },
      { key: 'E', text: 'Meminta salah satu dari mereka segera dipindahkan.' },
    ],
    tkpScores: { A: 1, B: 5, C: 2, D: 2, E: 1 },
    explanation:
      'Literasi lintas budaya di tempat kerja membantu membedakan gaya komunikasi kultural dengan niat buruk, sehingga konflik mereda secara harmonis (Opsi B = 5 poin).',
  },
  {
    id: 'tkp-41',
    category: 'TKP',
    subtopic: 'TIK · Pemanfaatan Arsip Digital',
    prompt:
      'Banyak dokumen surat keputusan tahun-tahun sebelumnya masih tersimpan dalam map fisik yang mulai lapuk dan sering sulit dicari saat dibutuhkan mendadak. Inisiatif yang dapat Anda ajukan...',
    options: [
      { key: 'A', text: 'Membuang seluruh dokumen lama agar lemari arsip tampak rapi.' },
      { key: 'B', text: 'Mengusulkan program pemindaian (digitalisasi) bertahap dengan penamaan berkas terstandar dan indeks pencarian di penyimpanan resmi instansi.' },
      { key: 'C', text: 'Menyimpan berkas fisik di rumah pribadi agar lebih aman.' },
      { key: 'D', text: 'Membeli lebih banyak lemari besi tanpa menata sistem indeksnya.' },
      { key: 'E', text: 'Membiarkannya karena pencarian manual sudah menjadi kebiasaan.' },
    ],
    tkpScores: { A: 1, B: 5, C: 1, D: 3, E: 2 },
    explanation:
      'Pengelolaan arsip berbasis digital dengan standar penamaan dan pencarian mempercepat layanan informasi serta melindungi memori kelembagaan (Opsi B = 5 poin).',
  },
  {
    id: 'tkp-42',
    category: 'TKP',
    subtopic: 'Anti-Radikalisme · Kepatuhan Simbol & Konstitusi',
    prompt:
      'Ketika mengikuti kegiatan orientasi pegawai baru, Anda mendengar peserta lain bercanda meremehkan makna lagu kebangsaan dan dasar negara. Sikap Anda...',
    options: [
      { key: 'A', text: 'Ikut tertawa agar dianggap ramah oleh teman baru.' },
      { key: 'B', text: 'Mengingatkan dengan sikap tenang namun tegas bahwa simbol dan dasar negara wajib dihormati sebagai bagian dari jati diri dan etika ASN.' },
      { key: 'C', text: 'Memukul meja dan memarahinya dengan kata-kata kasar.' },
      { key: 'D', text: 'Diam saja sepanjang kegiatan karena bukan tanggung jawab Anda.' },
      { key: 'E', text: 'Menjauhinya tanpa memberi pemahaman yang benar.' },
    ],
    tkpScores: { A: 1, B: 5, C: 2, D: 2, E: 3 },
    explanation:
      'Menjaga kehormatan simbol negara dan ideologi Pancasila dilakukan secara bermartabat, edukatif, dan tegas tanpa kekerasan (Opsi B = 5 poin).',
  },
  {
    id: 'tkp-43',
    category: 'TKP',
    subtopic: 'Pelayanan Publik · Kepastian Standar Waktu',
    prompt:
      'Sesuai standar pelayanan, penerbitan surat keterangan selesai dalam maksimal 3 hari kerja, namun Anda mampu menyelesaikannya dalam 1 hari kerja dengan tetap memverifikasi seluruh syarat secara teliti. Sikap Anda...',
    options: [
      { key: 'A', text: 'Menahan surat hingga hari ketiga agar terkesan pekerjaan sangat berat.' },
      { key: 'B', text: 'Segera menerbitkan dan menginformasikan penyelesaiannya kepada pemohon tanpa pungutan apa pun karena pelayanan yang lebih cepat dan akurat memberi manfaat nyata bagi warga.' },
      { key: 'C', text: 'Mempercepat hanya bagi pemohon yang memberikan ucapan terima kasih berupa bingkisan.' },
      { key: 'D', text: 'Melewatkan tahap pengecekan agar rekor tercepat tercapai.' },
      { key: 'E', text: 'Membiarkan surat menumpuk di meja sampai diambil sendiri tanpa kabar.' },
    ],
    tkpScores: { A: 2, B: 5, C: 1, D: 1, E: 3 },
    explanation:
      'Melampaui ekspektasi kecepatan layanan tanpa mengorbankan akurasi dan tanpa pamrih adalah wujud nyata Berorientasi Pelayanan (Opsi B = 5 poin).',
  },
  {
    id: 'tkp-44',
    category: 'TKP',
    subtopic: 'Profesionalisme · Menjaga Kerahasiaan Jabatan',
    prompt:
      'Dalam perjalanan pulang menggunakan transportasi umum, Anda menerima panggilan telepon dari rekan kerja yang menanyakan rincian hasil pemeriksaan internal kasus disiplin pegawai yang sifatnya rahasia. Sikap Anda...',
    options: [
      { key: 'A', text: 'Membahas seluruh nama dan rincian kasus tersebut dengan suara lantang di dalam kereta.' },
      { key: 'B', text: 'Menunda pembahasan materi rahasia tersebut hingga berada di ruang aman/kantor dan memastikannya hanya melalui saluran resmi dengan pihak berwenang.' },
      { key: 'C', text: 'Mengirimkan dokumen hasil pemeriksaan melalui pesan instan biasa saat itu juga.' },
      { key: 'D', text: 'Menceritakan pokok masalahnya dengan menyamarkan sedikit nama di tempat umum.' },
      { key: 'E', text: 'Meminta penumpang di sebelah Anda tidak mendengarkan.' },
    ],
    tkpScores: { A: 1, B: 5, C: 1, D: 2, E: 2 },
    explanation:
      'Kewajiban menyimpan rahasia jabatan dalam UU ASN berlaku di dalam maupun di luar kantor, termasuk menjaga privasi pembicaraan di ruang publik (Opsi B = 5 poin).',
  },
  {
    id: 'tkp-45',
    category: 'TKP',
    subtopic: 'Jejaring Kerja · Apresiasi Tim',
    prompt:
      'Program inovasi layanan yang Anda rintis bersama empat rekan tim akhirnya meraih penghargaan instansi dan Anda diundang mempresentasikannya di hadapan pimpinan. Sikap Anda...',
    options: [
      { key: 'A', text: 'Menyampaikan bahwa keberhasilan tersebut murni hasil kerja keras pribadi Anda.' },
      { key: 'B', text: 'Menyampaikan paparan dengan menyoroti kontribusi kolektif seluruh anggota tim dan unit pendukung yang membuat inovasi berhasil.' },
      { key: 'C', text: 'Menolak hadir dalam presentasi karena merasa kurang percaya diri.' },
      { key: 'D', text: 'Hanya menyebut nama rekan yang paling dekat secara pribadi.' },
      { key: 'E', text: 'Meminta bonus tunjangan hanya diberikan kepada ketua tim.' },
    ],
    tkpScores: { A: 1, B: 5, C: 2, D: 2, E: 1 },
    explanation:
      'Pengakuan terbuka atas kontribusi tim (Opsi B = 5 poin) memperkuat rasa memiliki, kepercayaan, dan kolaborasi jangka panjang dalam organisasi.',
  },
];
