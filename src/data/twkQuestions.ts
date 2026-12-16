import { SKDQuestion } from '../types/exam';

export const TWK_QUESTIONS: SKDQuestion[] = [
  {
    id: 'twk-01',
    category: 'TWK',
    subtopic: 'Pilar Negara · UUD 1945',
    prompt:
      'Setelah dilakukan perubahan (amandemen) UUD NRI Tahun 1945, lembaga negara yang berwenang memutus sengketa kewenangan lembaga negara yang kewenangannya diberikan oleh Undang-Undang Dasar adalah...',
    options: [
      { key: 'A', text: 'Mahkamah Agung bersama Komisi Yudisial' },
      { key: 'B', text: 'Mahkamah Konstitusi' },
      { key: 'C', text: 'Majelis Permusyawaratan Rakyat' },
      { key: 'D', text: 'Dewan Perwakilan Daerah' },
      { key: 'E', text: 'Pengadilan Tata Usaha Negara' },
    ],
    correctOption: 'B',
    explanation:
      'Berdasarkan Pasal 24C ayat (1) UUD NRI Tahun 1945, Mahkamah Konstitusi berwenang mengadili pada tingkat pertama dan terakhir yang putusannya bersifat final untuk menguji undang-undang terhadap UUD, memutus sengketa kewenangan lembaga negara yang kewenangannya diberikan oleh UUD, memutus pembubaran partai politik, dan memutus perselisihan tentang hasil pemilu.',
    referenceNote: 'Pasal 24C ayat (1) UUD NRI 1945',
  },
  {
    id: 'twk-02',
    category: 'TWK',
    subtopic: 'Pilar Negara · Pancasila',
    prompt:
      'Seorang pejabat pengadaan barang menolak tawaran komisi dari rekanan meskipun proyek tersebut telah berjalan sesuai prosedur, karena ia meyakini bahwa amanah jabatan harus dipertanggungjawabkan secara moral dan hukum. Sikap ini mencerminkan pengamalan Pancasila khususnya sila...',
    options: [
      { key: 'A', text: 'Ketuhanan Yang Maha Esa dan Kemanusiaan yang Adil dan Beradab' },
      { key: 'B', text: 'Persatuan Indonesia' },
      { key: 'C', text: 'Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan' },
      { key: 'D', text: 'Keadilan Sosial bagi Seluruh Rakyat Indonesia' },
      { key: 'E', text: 'Ketuhanan Yang Maha Esa dan Keadilan Sosial bagi Seluruh Rakyat Indonesia' },
    ],
    correctOption: 'E',
    explanation:
      'Menolak suap/komisi karena keyakinan pertanggungjawaban moral kepada Tuhan mencerminkan Sila ke-1 (Ketuhanan Yang Maha Esa), sekaligus menjaga hak publik dan mencegah kerugian keuangan negara demi terwujudnya Sila ke-5 (Keadilan Sosial bagi Seluruh Rakyat Indonesia).',
    referenceNote: 'Butir Pengamalan Pancasila & Nilai Integritas ASN',
  },
  {
    id: 'twk-03',
    category: 'TWK',
    subtopic: 'Nasionalisme',
    prompt:
      'Kongres Pemuda II tanggal 27–28 Oktober 1928 menghasilkan ikrar Sumpah Pemuda yang menjadi tonggak persatuan bangsa. Faktor utama yang membedakan semangat perjuangan pasca-1908 dan 1928 dibandingkan perlawanan sebelumnya adalah...',
    options: [
      { key: 'A', text: 'Penggunaan senjata modern dan bantuan logistik dari luar negeri' },
      { key: 'B', text: 'Perjuangan bersifat terorganisasi secara modern dan melampaui batas kedaerahan' },
      { key: 'C', text: 'Ketergantungan penuh pada tokoh bangsawan kerajaan lokal' },
      { key: 'D', text: 'Penolakan total terhadap jalur diplomasi dan pendidikan barat' },
      { key: 'E', text: 'Fokus perlawanan hanya terpusat di wilayah Pulau Jawa' },
    ],
    correctOption: 'B',
    explanation:
      'Sebelum Kebangkitan Nasional 1908, perlawanan bersifat kedaerahan, fisik, dan bergantung pada pemimpin karismatik lokal. Sejak 1908 hingga Sumpah Pemuda 1928, perjuangan beralih ke organisasi modern lintas suku, agama, dan wilayah dengan cita-cita bersama yaitu Indonesia merdeka.',
    referenceNote: 'Sejarah Pergerakan Nasional Indonesia',
  },
  {
    id: 'twk-04',
    category: 'TWK',
    subtopic: 'Integritas',
    prompt:
      'Menurut Undang-Undang Tindak Pidana Korupsi, pegawai negeri yang menerima hadiah atau janji karena kekuasaan atau kewenangan yang berhubungan dengan jabatannya dikategorikan sebagai...',
    options: [
      { key: 'A', text: 'Konflik kepentingan administratif biasa' },
      { key: 'B', text: 'Gratifikasi yang dianggap suap apabila tidak dilaporkan ke KPK dalam 30 hari kerja' },
      { key: 'C', text: 'Hadiah kedinasan yang sah apabila diberikan di luar jam kantor' },
      { key: 'D', text: 'Kompensasi wajar atas pelayanan prima' },
      { key: 'E', text: 'Pelanggaran disiplin ringan tanpa konsekuensi pidana' },
    ],
    correctOption: 'B',
    explanation:
      'Pasal 12B UU No. 31 Tahun 1999 jo. UU No. 20 Tahun 2001 menyatakan setiap gratifikasi kepada pegawai negeri atau penyelenggara negara dianggap pemberian suap apabila berhubungan dengan jabatannya dan berlawanan dengan kewajiban/tugasnya, kecuali penerima melaporkannya kepada KPK paling lambat 30 hari kerja sejak diterima.',
    referenceNote: 'Pasal 12B & 12C UU Pemberantasan Tipikor',
  },
  {
    id: 'twk-05',
    category: 'TWK',
    subtopic: 'Bela Negara',
    prompt:
      'Di era transformasi digital, bentuk ancaman non-militer yang paling berpotensi melemahkan ketahanan nasional dan kohesi sosial di kalangan aparatur negara adalah...',
    options: [
      { key: 'A', text: 'Pelatihan literasi keamanan siber bagi pegawai baru' },
      { key: 'B', text: 'Penyebaran disinformasi, ujaran kebencian berbasis SARA, dan kebocoran data strategis instansi' },
      { key: 'C', text: 'Digitalisasi arsip kependudukan melalui sistem terpadu' },
      { key: 'D', text: 'Peningkatan kerja sama riset teknologi antarperguruan tinggi' },
      { key: 'E', text: 'Penerapan tanda tangan elektronik tersertifikasi dalam surat dinas' },
    ],
    correctOption: 'B',
    explanation:
      'Ancaman non-militer berdimensi ideologi, sosial budaya, dan teknologi informasi mencakup perang informasi (hoaks/disinformasi), polarisasi SARA, serta serangan siber/kebocoran data instansi pemerintah. Hal ini menggerus kepercayaan publik dan keutuhan NKRI.',
    referenceNote: 'UU No. 23 Tahun 2019 tentang PSDN & Doktrin Pertahanan Nirmiliter',
  },
  {
    id: 'twk-06',
    category: 'TWK',
    subtopic: 'Pilar Negara · NKRI & Otonomi Daerah',
    prompt:
      'Dalam sistem otonomi daerah di Indonesia, terdapat urusan pemerintahan absolut yang sepenuhnya menjadi kewenangan Pemerintah Pusat. Manakah kelompok urusan berikut yang seluruhnya termasuk urusan pemerintahan absolut?',
    options: [
      { key: 'A', text: 'Pertahanan, keamanan, agama, dan kesehatan masyarakat' },
      { key: 'B', text: 'Politik luar negeri, pertahanan, keamanan, yustisi, moneter/fiskal nasional, dan agama' },
      { key: 'C', text: 'Pendidikan dasar, yustisi, tata ruang wilayah, dan moneter nasional' },
      { key: 'D', text: 'Pertanian, kehutanan, politik luar negeri, dan ketenagakerjaan' },
      { key: 'E', text: 'Keamanan, pariwisata daerah, yustisi, dan pertambangan rakyat' },
    ],
    correctOption: 'B',
    explanation:
      'Sesuai Pasal 10 ayat (1) UU No. 23 Tahun 2014 tentang Pemerintahan Daerah, terdapat 6 urusan pemerintahan absolut yang sepenuhnya menjadi kewenangan Pemerintah Pusat: (1) politik luar negeri, (2) pertahanan, (3) keamanan, (4) yustisi, (5) moneter dan fiskal nasional, serta (6) agama.',
    referenceNote: 'Pasal 10 ayat (1) UU No. 23 Tahun 2014',
  },
  {
    id: 'twk-07',
    category: 'TWK',
    subtopic: 'Pilar Negara · Bhinneka Tunggal Ika',
    prompt:
      'Semboyan Bhinneka Tunggal Ika pertama kali termuat dalam kitab Sutasoma karya Mpu Tantular. Dalam konteks kehidupan bernegara modern, prinsip utama yang terkandung di dalamnya adalah...',
    options: [
      { key: 'A', text: 'Penyeragaman budaya daerah agar tercipta satu budaya nasional tunggal' },
      { key: 'B', text: 'Pengakuan atas keberagaman identitas sekaligus komitmen menjaga persatuan nasional' },
      { key: 'C', text: 'Pemberian hak istimewa bagi kelompok mayoritas dalam perumusan kebijakan publik' },
      { key: 'D', text: 'Pemisahan wilayah administratif berdasarkan kesamaan suku dan bahasa' },
      { key: 'E', text: 'Pelarangan penggunaan bahasa daerah dalam komunikasi sosial sehari-hari' },
    ],
    correctOption: 'B',
    explanation:
      'Bhinneka Tunggal Ika (berbeda-beda tetapi tetap satu) bermakna bahwa kemajemukan suku, agama, ras, dan budaya adalah kekayaan bangsa yang diakui dan dihormati tanpa menghilangkan identitas lokal, selama tetap berada dalam bingkai persatuan NKRI.',
    referenceNote: 'Pasal 36A UUD NRI 1945 & Wawasan Nusantara',
  },
  {
    id: 'twk-08',
    category: 'TWK',
    subtopic: 'Bahasa Indonesia Baku',
    prompt:
      'Manakah kalimat berikut yang penulisannya paling tepat sesuai kaidah Ejaan Bahasa Indonesia yang Disempurnakan (EYD V) untuk naskah dinas?',
    options: [
      { key: 'A', text: 'Para peserta diharapkan hadir tepat waktu di aula lantai 3.' },
      { key: 'B', text: 'Kepada para hadirin sekalian dimohon berdiri sejenak.' },
      { key: 'C', text: 'Rapat koordinasi tersebut membahas tentang strategi percepatan layanan.' },
      { key: 'D', text: 'Dimana berkas usulan tersebut harus segera diarsipkan oleh petugas.' },
      { key: 'E', text: 'Seluruh pegawai wajib mengikuti apel pagi pada hari Senin-Jumat.' },
    ],
    correctOption: 'A',
    explanation:
      'Pilihan A efektif dan baku. Pilihan B pleonasme ("para hadirin sekalian"). Pilihan C tidak baku karena "membahas" adalah verba transitif yang tidak perlu diikuti preposisi "tentang". Pilihan D menggunakan kata tanya "dimana" sebagai konjungsi dan tidak dipisah ("di mana"). Pilihan E menggunakan tanda hubung (-) alih-alih tanda pisah (–) untuk makna "sampai dengan".',
    referenceNote: 'EYD Edisi V & Pedoman Kalimat Efektif',
  },
  {
    id: 'twk-09',
    category: 'TWK',
    subtopic: 'Pilar Negara · UUD 1945',
    prompt:
      'Pasal 33 ayat (3) UUD NRI Tahun 1945 menegaskan bahwa bumi dan air dan kekayaan alam yang terkandung di dalamnya dikuasai oleh negara dan dipergunakan untuk sebesar-besar kemakmuran rakyat. Makna "dikuasai oleh negara" menurut penafsiran konstitusional adalah...',
    options: [
      { key: 'A', text: 'Negara memiliki hak milik mutlak sehingga masyarakat dilarang memanfaatkan sumber daya alam' },
      { key: 'B', text: 'Negara merumuskan kebijakan, melakukan pengurusan, pengaturan, pengelolaan, dan pengawasan demi kemakmuran rakyat' },
      { key: 'C', text: 'Seluruh pengelolaan tambang dan energi harus diserahkan sepenuhnya kepada swasta asing' },
      { key: 'D', text: 'Pemerintah daerah berhak membatalkan seluruh izin nasional tanpa koordinasi pusat' },
      { key: 'E', text: 'Hasil bumi hanya digunakan untuk membiayai operasional birokrasi negara' },
    ],
    correctOption: 'B',
    explanation:
      'Putusan Mahkamah Konstitusi menafsirkan frasa "dikuasai oleh negara" dalam Pasal 33 UUD 1945 bukan sekadar kepemilikan perdata, melainkan mandat negara untuk mengatur (regelendaad), mengurus (bestuursdaad), mengelola (beheersdaad), dan mengawasi (toezichthoudensdaad) agar manfaatnya kembali kepada rakyat banyak.',
    referenceNote: 'Pasal 33 ayat (3) UUD 1945 & Yurisprudensi MK',
  },
  {
    id: 'twk-10',
    category: 'TWK',
    subtopic: 'Integritas & Netralitas ASN',
    prompt:
      'Menjelang pemilihan kepala daerah, seorang ASN menerima pesan berantai berisi materi kampanye salah satu pasangan calon di grup percakapan resmi kantor. Langkah yang paling berintegritas dan sesuai regulasi kepegawaian adalah...',
    options: [
      { key: 'A', text: 'Memberikan tanda suka (like) sebagai bentuk penghormatan kepada pengirim pesan' },
      { key: 'B', text: 'Meneruskan pesan ke grup keluarga karena bukan merupakan grup kedinasan' },
      { key: 'C', text: 'Tidak menyebarkan ulang, mengingatkan rekan kerja mengenai kewajiban netralitas ASN, serta menjaga grup tetap fokus pada urusan dinas' },
      { key: 'D', text: 'Mengunggah tangkapan layar pesan tersebut ke media sosial pribadi untuk memicu perdebatan publik' },
      { key: 'E', text: 'Membalas dengan materi kampanye pasangan calon lain agar terlihat berimbang' },
    ],
    correctOption: 'C',
    explanation:
      'Sesuai UU No. 20 Tahun 2023 tentang ASN dan SKB Netralitas ASN, pegawai ASN wajib bebas dari pengaruh dan intervensi semua golongan serta partai politik, termasuk dilarang menyebarluaskan atau memberi dukungan (like/share/komentar) pada materi kampanye di media sosial maupun grup percakapan.',
    referenceNote: 'Asas Netralitas dalam UU No. 20 Tahun 2023 tentang ASN',
  },
  {
    id: 'twk-11',
    category: 'TWK',
    subtopic: 'Nasionalisme · Sejarah Ketatanegaraan',
    prompt:
      'Maklumat Wakil Presiden Nomor X tanggal 16 Oktober 1945 memiliki arti penting dalam sejarah ketatanegaraan Indonesia pada awal kemerdekaan karena mengubah kedudukan KNIP dari...',
    options: [
      { key: 'A', text: 'Lembaga eksekutif pusat menjadi lembaga peradilan tertinggi' },
      { key: 'B', text: 'Pembantu Presiden menjadi lembaga yang diserahi kekuasaan legislatif dan ikut menetapkan GBHN' },
      { key: 'C', text: 'Organisasi militer rakyat menjadi tentara reguler' },
      { key: 'D', text: 'Dewan penasihat daerah menjadi perwakilan negara federal' },
      { key: 'E', text: 'Partai tunggal negara menjadi gabungan serikat buruh' },
    ],
    correctOption: 'B',
    explanation:
      'Maklumat Wakil Presiden No. X (16 Oktober 1945) memberikan kekuasaan legislatif kepada Komite Nasional Indonesia Pusat (KNIP) sebelum MPR dan DPR terbentuk, sehingga KNIP tidak lagi hanya menjadi pembantu Presiden sebagaimana aturan peralihan awal.',
    referenceNote: 'Sejarah Ketatanegaraan RI 1945–1949',
  },
  {
    id: 'twk-12',
    category: 'TWK',
    subtopic: 'Bahasa Indonesia · Kata Baku & Serapan',
    prompt:
      'Kelompok kata berikut yang seluruhnya merupakan penulisan kata baku menurut Kamus Besar Bahasa Indonesia (KBBI) adalah...',
    options: [
      { key: 'A', text: 'Analisis, antre, risiko, hakikat, nasihat' },
      { key: 'B', text: 'Analisa, antri, resiko, hakekat, nasehat' },
      { key: 'C', text: 'Analisis, antri, risiko, hakikat, nasehat' },
      { key: 'D', text: 'Sistem, jadwal, ijin, kualitas, apotek' },
      { key: 'E', text: 'Sistim, jadual, izin, kwalitas, apotik' },
    ],
    correctOption: 'A',
    explanation:
      'Bentuk baku dalam KBBI: analisis (bukan analisa), antre (bukan antri), risiko (bukan resiko), hakikat (bukan hakekat), dan nasihat (bukan nasehat). Pada opsi D, "ijin" tidak baku (bakunya "izin").',
    referenceNote: 'KBBI V / VI — Pedoman Penyerapan & Kata Baku',
  },
  {
    id: 'twk-13',
    category: 'TWK',
    subtopic: 'Pilar Negara · Hubungan Pusat & Legislatif',
    prompt:
      'Dalam mekanisme pembentukan undang-undang berdasarkan Pasal 20 UUD NRI Tahun 1945, apabila Rancangan Undang-Undang (RUU) yang telah disetujui bersama oleh DPR dan Presiden ternyata tidak disahkan Presiden dalam waktu 30 hari, maka akibat hukumnya adalah...',
    options: [
      { key: 'A', text: 'RUU tersebut batal demi hukum dan harus diajukan ulang pada masa sidang berikutnya' },
      { key: 'B', text: 'RUU tersebut sah menjadi undang-undang dan wajib diundangkan' },
      { key: 'C', text: 'RUU dikembalikan kepada Mahkamah Konstitusi untuk disahkan' },
      { key: 'D', text: 'Presiden berhak memveto secara sepihak tanpa persetujuan DPR' },
      { key: 'E', text: 'DPR wajib melakukan pemungutan suara ulang dengan kuorum penuh' },
    ],
    correctOption: 'B',
    explanation:
      'Pasal 20 ayat (5) UUD NRI Tahun 1945 menyatakan: "Dalam hal rancangan undang-undang yang telah disetujui bersama tersebut tidak disahkan oleh Presiden dalam waktu tiga puluh hari semenjak rancangan undang-undang tersebut disetujui, rancangan undang-undang tersebut sah menjadi undang-undang dan wajib diundangkan."',
    referenceNote: 'Pasal 20 ayat (5) UUD NRI 1945',
  },
  {
    id: 'twk-14',
    category: 'TWK',
    subtopic: 'Bela Negara · Wawasan Nusantara',
    prompt:
      'Deklarasi Djuanda tanggal 13 Desember 1957 merupakan tonggak strategis kedaulatan wilayah NKRI karena menegaskan prinsip...',
    options: [
      { key: 'A', text: 'Laut di antara pulau-pulau Indonesia merupakan laut bebas internasional' },
      { key: 'B', text: 'Indonesia menganut asas negara kepulauan (archipelagic state) di mana laut antar-pulau adalah bagian utuh wilayah NKRI' },
      { key: 'C', text: 'Batas laut teritorial Indonesia ditetapkan maksimal 3 mil dari garis pantai surut' },
      { key: 'D', text: 'Seluruh selat strategis dikelola oleh Perserikatan Bangsa-Bangsa' },
      { key: 'E', text: 'Hak lintas damai kapal asing ditiadakan di seluruh perairan Nusantara' },
    ],
    correctOption: 'B',
    explanation:
      'Deklarasi Djuanda membatalkan aturan kolonial (Ordonansi 1939) yang hanya memberi batas laut 3 mil per pulau. Indonesia menegaskan bahwa seluruh perairan di sekitar, di antara, dan yang menghubungkan pulau-pulau Indonesia merupakan bagian integral wilayah daratan dan laut NKRI, yang kemudian diakui dalam UNCLOS 1982.',
    referenceNote: 'Deklarasi Djuanda 1957 & UNCLOS 1982',
  },
  {
    id: 'twk-15',
    category: 'TWK',
    subtopic: 'Integritas · Sistem Pengendalian Internal',
    prompt:
      'Upaya membangun budaya transparansi di unit layanan publik melalui publikasi standar biaya, waktu penyelesaian, dan saluran pengaduan yang jelas bertujuan utama untuk...',
    options: [
      { key: 'A', text: 'Memperpanjang alur verifikasi dokumen agar tidak terjadi kesalahan ketik' },
      { key: 'B', text: 'Mencegah praktik pungutan liar dan mempersempit peluang penyalahgunaan wewenang' },
      { key: 'C', text: 'Mengalihkan tanggung jawab pimpinan unit kepada petugas loket' },
      { key: 'D', text: 'Mengurangi jumlah pemohon layanan yang datang ke kantor' },
      { key: 'E', text: 'Membebaskan instansi dari kewajiban audit eksternal' },
    ],
    correctOption: 'B',
    explanation:
      'Keterbukaan informasi standar pelayanan (SOP, tarif resmi, SLA waktu, dan kanal pengaduan) merupakan pilar utama pencegahan korupsi/pungli karena masyarakat mengetahui haknya dan proses pengawasan berjalan secara partisipatif.',
    referenceNote: 'UU No. 25 Tahun 2009 tentang Pelayanan Publik',
  },
  {
    id: 'twk-16',
    category: 'TWK',
    subtopic: 'Pilar Negara · UUD 1945 & Hak Asasi Manusia',
    prompt:
      'Dalam Pasal 28I ayat (1) UUD NRI Tahun 1945 ditegaskan adanya hak asasi manusia yang tidak dapat dikurangi dalam keadaan apa pun (non-derogable rights). Manakah di antara hak berikut yang termasuk dalam kategori tersebut?',
    options: [
      { key: 'A', text: 'Hak memperoleh izin mendirikan usaha dan hak memilih tempat tinggal' },
      { key: 'B', text: 'Hak untuk hidup, hak tidak disiksa, hak kemerdekaan pikiran dan hati nurani, serta hak beragama' },
      { key: 'C', text: 'Hak bebas dari pajak penghasilan dan hak cuti tahunan' },
      { key: 'D', text: 'Hak mendapatkan fasilitas kredit perbankan dan jaminan modal usaha' },
      { key: 'E', text: 'Hak memegang jabatan struktural di pemerintahan tanpa seleksi' },
    ],
    correctOption: 'B',
    explanation:
      'Pasal 28I ayat (1) UUD NRI Tahun 1945 merinci non-derogable rights meliputi hak untuk hidup, hak untuk tidak disiksa, hak kemerdekaan pikiran dan hati nurani, hak beragama, hak untuk tidak diperbudak, hak untuk diakui sebagai pribadi di hadapan hukum, dan hak untuk tidak dituntut atas dasar hukum yang berlaku surut.',
    referenceNote: 'Pasal 28I ayat (1) UUD NRI 1945',
  },
  {
    id: 'twk-17',
    category: 'TWK',
    subtopic: 'Nasionalisme · Sumpah Pemuda & Bahasa Persatuan',
    prompt:
      'Pengangkatan bahasa Melayu menjadi bahasa Indonesia sebagai bahasa persatuan pada ikrar ketiga Sumpah Pemuda 1928 didasarkan pada pertimbangan sosiopolitik yang sangat strategis, yaitu...',
    options: [
      { key: 'A', text: 'Bahasa Melayu hanya digunakan oleh kaum bangsawan keraton di Jawa' },
      { key: 'B', text: 'Bahasa Melayu telah menjadi lingua franca perdagangan Nusantara, strukturnya relatif sederhana, dan tidak bersifat feodalistik bertingkat' },
      { key: 'C', text: 'Pemerintah kolonial mewajibkan seluruh sekolah memakai bahasa Melayu tinggi' },
      { key: 'D', text: 'Jumlah penutur asli bahasa Melayu saat itu melampaui seluruh suku lain digabungkan' },
      { key: 'E', text: 'Bahasa Melayu berasal dari adopsi langsung tata bahasa Belanda' },
    ],
    correctOption: 'B',
    explanation:
      'Meskipun penutur aslinya bukan yang terbanyak dibanding bahasa Jawa, bahasa Melayu dipilih secara demokratis karena telah berfungsi sebagai bahasa perhubungan (lingua franca) lintas pulau, mudah dipelajari, dan tidak memiliki tingkatan kasta bahasa (ngoko-krama) sehingga mencerminkan semangat kesetaraan.',
    referenceNote: 'Kongres Pemuda II 1928 & Sejarah Bahasa Indonesia',
  },
  {
    id: 'twk-18',
    category: 'TWK',
    subtopic: 'Pilar Negara · Sistem Pemerintahan Presidensial',
    prompt:
      'Salah satu penguatan sistem pemerintahan presidensial pasca-amandemen UUD NRI Tahun 1945 yang tertuang dalam Pasal 7C adalah...',
    options: [
      { key: 'A', text: 'Presiden bertanggung jawab kepada MPR dan dapat dijatuhkan kapan saja karena perbedaan politik' },
      { key: 'B', text: 'Presiden tidak dapat membekukan dan/atau membubarkan Dewan Perwakilan Rakyat' },
      { key: 'C', text: 'Menteri-menteri kabinet dipilih dan diberhentikan oleh Ketua DPR' },
      { key: 'D', text: 'Presiden menjabat seumur hidup sepanjang disetujui DPD' },
      { key: 'E', text: 'DPR tidak memiliki fungsi pengawasan terhadap pelaksanaan APBN' },
    ],
    correctOption: 'B',
    explanation:
      'Pasal 7C UUD NRI 1945 menegaskan "Presiden tidak dapat membekukan dan/atau membubarkan Dewan Perwakilan Rakyat." Ketentuan ini menyeimbangkan kedudukan eksekutif dan legislatif agar sama-sama kuat dalam sistem presidensial.',
    referenceNote: 'Pasal 7C UUD NRI 1945',
  },
  {
    id: 'twk-19',
    category: 'TWK',
    subtopic: 'Bela Negara · Ketahanan Nasional',
    prompt:
      'Dalam konsep Astagatra Ketahanan Nasional Indonesia, terdapat aspek alamiah (Trigatra) dan aspek sosial (Pancagatra). Berikut ini yang seluruhnya merupakan unsur Trigatra adalah...',
    options: [
      { key: 'A', text: 'Ideologi, politik, dan ekonomi' },
      { key: 'B', text: 'Letak geografis, kekayaan alam, serta keadaan dan kemampuan penduduk' },
      { key: 'C', text: 'Sosial budaya, pertahanan keamanan, dan ideologi' },
      { key: 'D', text: 'Pendidikan nasional, stabilitas moneter, dan hukum' },
      { key: 'E', text: 'Kedaulatan maritim, teknologi informasi, dan diplomasi' },
    ],
    correctOption: 'B',
    explanation:
      'Astagatra terdiri atas Trigatra (aspek alamiah yang relatif tetap: geografi, sumber kekayaan alam, dan demografi/kependudukan) serta Pancagatra (aspek sosial dinamis: ideologi, politik, ekonomi, sosial budaya, dan pertahanan keamanan).',
    referenceNote: 'Konsep Ketahanan Nasional Lemhannas RI',
  },
  {
    id: 'twk-20',
    category: 'TWK',
    subtopic: 'Integritas · Nilai Anti-Korupsi',
    prompt:
      'Seorang bendahara pengeluaran meminjam sebagian kecil uang kas operasional kantor selama dua hari untuk keperluan pengobatan pribadi, lalu mengembalikannya utuh sebelum akhir bulan. Ditinjau dari integritas dan hukum keuangan negara, tindakan tersebut...',
    options: [
      { key: 'A', text: 'Dapat dibenarkan karena uang telah dikembalikan utuh dan tidak merugikan kas akhir tahun' },
      { key: 'B', text: 'Merupakan tindakan terpuji karena mengutamakan kemanusiaan di atas birokrasi' },
      { key: 'C', text: 'Tetap merupakan pelanggaran integritas dan penyalahgunaan wewenang pengelolaan uang negara meskipun telah dikembalikan' },
      { key: 'D', text: 'Diperbolehkan asalkan disertai kuitansi tulisan tangan pribadi' },
      { key: 'E', text: 'Hanya menjadi masalah apabila diketahui oleh media massa' },
    ],
    correctOption: 'C',
    explanation:
      'Pasal 4 UU Pemberantasan Tipikor menegaskan bahwa pengembalian kerugian keuangan negara tidak menghapuskan dipidananya pelaku tindak pidana. Uang kas dinas bukan dana pinjaman pribadi sehingga penggunaannya di luar peruntukan anggaran merupakan penyalahgunaan wewenang.',
    referenceNote: 'Pasal 3 & Pasal 4 UU No. 31 Tahun 1999 jo. UU No. 20 Tahun 2001',
  },
  {
    id: 'twk-21',
    category: 'TWK',
    subtopic: 'Pilar Negara · Kedudukan Pancasila',
    prompt:
      'Dalam tata urutan peraturan perundang-undangan Indonesia menurut UU No. 12 Tahun 2011, Pancasila berkedudukan sebagai...',
    options: [
      { key: 'A', text: 'Peraturan pelaksana di bawah Peraturan Pemerintah' },
      { key: 'B', text: 'Sumber segala sumber hukum negara' },
      { key: 'C', text: 'Ketetapan MPR yang setara dengan Undang-Undang' },
      { key: 'D', text: 'Pedoman internal khusus lembaga eksekutif pusat' },
      { key: 'E', text: 'Konvensi ketatanegaraan tidak tertulis' },
    ],
    correctOption: 'B',
    explanation:
      'Pasal 2 UU No. 12 Tahun 2011 tentang Pembentukan Peraturan Perundang-undangan (dan perubahannya) menyatakan secara tegas bahwa "Pancasila merupakan sumber segala sumber hukum negara."',
    referenceNote: 'Pasal 2 UU No. 12 Tahun 2011',
  },
  {
    id: 'twk-22',
    category: 'TWK',
    subtopic: 'Nasionalisme · Konferensi Asia Afrika 1955',
    prompt:
      'Penyelenggaraan Konferensi Asia Afrika (KAA) di Bandung tahun 1955 yang menghasilkan Dasasila Bandung merupakan perwujudan nyata politik luar negeri Indonesia yang bersifat...',
    options: [
      { key: 'A', text: 'Netral pasif dengan menutup seluruh hubungan diplomatik internasional' },
      { key: 'B', text: 'Bebas aktif, yakni tidak memihak blok kekuatan perang dingin namun aktif memperjuangkan perdamaian dan kemerdekaan bangsa-bangsa' },
      { key: 'C', text: 'Berafiliasi erat pada pakta pertahanan blok Barat' },
      { key: 'D', text: 'Ekspansif untuk memperluas batas teritorial di Asia Tenggara' },
      { key: 'E', text: 'Isolasionis demi menghindari persaingan ekonomi global' },
    ],
    correctOption: 'B',
    explanation:
      'Politik luar negeri bebas aktif berarti Indonesia bebas menentukan sikap dan tidak terikat aliansi militer blok mana pun, sekaligus aktif ikut melaksanakan ketertiban dunia berdasarkan kemerdekaan, perdamaian abadi, dan keadilan sosial sesuai Pembukaan UUD 1945 alinea ke-4.',
    referenceNote: 'Pembukaan UUD 1945 Alinea IV & Dasasila Bandung 1955',
  },
  {
    id: 'twk-23',
    category: 'TWK',
    subtopic: 'Bahasa Indonesia · Imbuhan & Bentuk Baku',
    prompt:
      'Manakah kalimat berikut yang menggunakan kata berimbuhan secara tepat sesuai kaidah morfologi bahasa Indonesia?',
    options: [
      { key: 'A', text: 'Tim auditor telah mensosialisasikan kebijakan baru kepada seluruh unit.' },
      { key: 'B', text: 'Instansi berupaya memopulerkan layanan pengaduan daring agar mudah diakses.' },
      { key: 'C', text: 'Petugas harus mentertibkan antrean sebelum loket dibuka.' },
      { key: 'D', text: 'Panitia akan mempublikasi daftar peserta lolos besok pagi.' },
      { key: 'E', text: 'Kepala dinas mengkritisi usulan anggaran yang tidak mengkordinasikan data lapangan.' },
    ],
    correctOption: 'B',
    explanation:
      'Sesuai kaidah peluluhan K, P, T, S ketika diawali awalan me(N)- yang diikuti vokal: "populer" → memopulerkan (luluh p, tepat pada B). Pada opsi A seharusnya menyosialisasikan (bukan mensosialisasikan), C seharusnya menertibkan, D seharusnya memublikasikan, dan E seharusnya mengoordinasikan.',
    referenceNote: 'Kaidah Morfologi Awalan me(N)- (KPTS)',
  },
  {
    id: 'twk-24',
    category: 'TWK',
    subtopic: 'Bahasa Indonesia · Gagasan Utama Paragraf',
    prompt:
      'Bacalah teks singkat berikut: "(1) Transformasi digital pelayanan publik menuntut tidak hanya ketersediaan perangkat lunak, tetapi juga kesiapan budaya kerja aparatur. (2) Tanpa perubahan pola pikir yang berorientasi pada pengguna, aplikasi tercanggih sekalipun berisiko menjadi sekadar formalitas administratif. (3) Oleh sebab itu, pelatihan literasi digital harus berjalan beriringan dengan pembinaan etika pelayanan." Kalimat utama paragraf tersebut terdapat pada nomor...',
    options: [
      { key: 'A', text: 'Kalimat (1) — Paragraf deduktif' },
      { key: 'B', text: 'Kalimat (2) — Paragraf ineratif' },
      { key: 'C', text: 'Kalimat (3) — Paragraf induktif' },
      { key: 'D', text: 'Kalimat (1) dan (3) — Paragraf campuran' },
      { key: 'E', text: 'Tidak memiliki kalimat utama karena berbentuk narasi' },
    ],
    correctOption: 'D',
    explanation:
      'Kalimat (1) menyatakan gagasan umum (transformasi digital menuntut perangkat dan budaya kerja), kalimat (2) menjelaskan risiko jika budaya kerja tidak berubah, dan kalimat (3) menegaskan kembali simpulan dengan konjungsi "Oleh sebab itu". Pola ini disebut paragraf campuran (deduktif-induktif).',
    referenceNote: 'Struktur Paragraf & Penarikan Simpulan Bahasa Indonesia',
  },
  {
    id: 'twk-25',
    category: 'TWK',
    subtopic: 'Pilar Negara · Lembaga Pemeriksa Keuangan',
    prompt:
      'Menurut Pasal 23E UUD NRI Tahun 1945, lembaga negara yang bebas dan mandiri untuk memeriksa pengelolaan dan tanggung jawab tentang keuangan negara serta menyerahkan hasil pemeriksaannya kepada DPR, DPD, dan DPRD adalah...',
    options: [
      { key: 'A', text: 'Badan Pengawasan Keuangan dan Pembangunan (BPKP)' },
      { key: 'B', text: 'Badan Pemeriksa Keuangan (BPK)' },
      { key: 'C', text: 'Inspektorat Jenderal Kementerian Keuangan' },
      { key: 'D', text: 'Otoritas Jasa Keuangan (OJK)' },
      { key: 'E', text: 'Komisi Pemberantasan Korupsi (KPK)' },
    ],
    correctOption: 'B',
    explanation:
      'Pasal 23E ayat (1) dan (2) UUD NRI Tahun 1945 menetapkan Badan Pemeriksa Keuangan (BPK) sebagai lembaga tinggi negara yang bebas dan mandiri sebagai auditor eksternal keuangan negara, yang melaporkan hasilnya kepada DPR, DPD, dan DPRD sesuai kewenangannya.',
    referenceNote: 'Pasal 23E UUD NRI 1945',
  },
  {
    id: 'twk-26',
    category: 'TWK',
    subtopic: 'Bela Negara · Kewajiban Warga Negara',
    prompt:
      'Pasal 27 ayat (3) UUD NRI Tahun 1945 menyatakan bahwa setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara. Wujud bela negara yang paling relevan bagi seorang analis kebijakan publik adalah...',
    options: [
      { key: 'A', text: 'Mengikuti wajib militer penuh waktu dengan meninggalkan tugas pemerintahan' },
      { key: 'B', text: 'Menyusun rekomendasi kebijakan berbasis data akurat yang berpihak pada kepentingan nasional dan kesejahteraan rakyat' },
      { key: 'C', text: 'Membatasi akses publik terhadap seluruh dokumen rencana pembangunan' },
      { key: 'D', text: 'Menolak kerja sama teknis internasional di segala bidang' },
      { key: 'E', text: 'Mengutamakan kepentingan kelompok daerah asal dalam merumuskan regulasi nasional' },
    ],
    correctOption: 'B',
    explanation:
      'Sesuai UU No. 23 Tahun 2019 tentang Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara, salah satu bentuk bela negara adalah pengabdian sesuai profesi. Bagi ASN/analis kebijakan, menghasilkan kebijakan publik yang akuntabel dan menjaga kedaulatan kepentingan rakyat adalah bela negara nyata.',
    referenceNote: 'Pasal 27 ayat (3) UUD 1945 & UU No. 23 Tahun 2019',
  },
  {
    id: 'twk-27',
    category: 'TWK',
    subtopic: 'Integritas · Benturan Kepentingan',
    prompt:
      'Seorang ketua panitia seleksi beasiswa kedinasan mengetahui bahwa keponakannya sendiri termasuk salah satu peserta yang berkasnya ia nilai. Sikap paling tepat untuk menjaga integritas tata kelola pemerintahan adalah...',
    options: [
      { key: 'A', text: 'Tetap menilai seperti biasa sambil berjanji dalam hati akan bersikap objektif' },
      { key: 'B', text: 'Memberikan nilai maksimal agar keluarga merasa terbantu' },
      { key: 'C', text: 'Mendeklarasikan adanya benturan kepentingan kepada pimpinan dan mengundurkan diri dari proses penilaian peserta yang memiliki hubungan keluarga' },
      { key: 'D', text: 'Menggugurkan keponakannya secara sepihak tanpa memeriksa berkas agar tidak dituduh nepotisme' },
      { key: 'E', text: 'Meminta peserta lain merahasiakan hubungan keluarga tersebut' },
    ],
    correctOption: 'C',
    explanation:
      'Prinsip penanganan benturan kepentingan (conflict of interest) menuntut pejabat publik melakukan pengungkapan terbuka (disclosure) dan menarik diri (recusal) dari pengambilan keputusan terkait pihak terafiliasi, bukan menggugurkan secara tidak adil atau tetap menilai diam-diam.',
    referenceNote: 'Pedoman Penanganan Benturan Kepentingan Aparatur Negara',
  },
  {
    id: 'twk-28',
    category: 'TWK',
    subtopic: 'Pilar Negara · Hubungan Pusat & Kewenangan Presiden',
    prompt:
      'Dalam menjalankan hak prerogatif di bidang yudikatif menurut Pasal 14 UUD NRI Tahun 1945 setelah amandemen, Presiden memberikan grasi dan rehabilitasi dengan memperhatikan pertimbangan dari...',
    options: [
      { key: 'A', text: 'Dewan Perwakilan Rakyat' },
      { key: 'B', text: 'Mahkamah Agung' },
      { key: 'C', text: 'Mahkamah Konstitusi' },
      { key: 'D', text: 'Komisi Yudisial' },
      { key: 'E', text: 'Kejaksaan Agung' },
    ],
    correctOption: 'B',
    explanation:
      'Pasal 14 UUD NRI Tahun 1945 membedakan dua pertimbangan: (1) Presiden memberi grasi dan rehabilitasi dengan memperhatikan pertimbangan Mahkamah Agung; (2) Presiden memberi amnesti dan abolisi dengan memperhatikan pertimbangan Dewan Perwakilan Rakyat.',
    referenceNote: 'Pasal 14 ayat (1) dan (2) UUD NRI 1945',
  },
  {
    id: 'twk-29',
    category: 'TWK',
    subtopic: 'Bahasa Indonesia · Penggunaan Tanda Baca',
    prompt:
      'Penulisan gelar, singkatan, dan tanda baca yang paling sesuai dengan EYD Edisi V terdapat pada kalimat...',
    options: [
      { key: 'A', text: 'Surat tersebut ditandatangani oleh Dr. Ratna Sari, M.Si. pada tanggal 14 Mei 2026.' },
      { key: 'B', text: 'Surat tersebut ditandatangani oleh Dr Ratna Sari, M.Si pada tanggal 14 Mei 2026.' },
      { key: 'C', text: 'Permohonan ditujukan kepada Yth: Kepala Badan Kepegawaian Negara.' },
      { key: 'D', text: 'Anggaran sebesar Rp. 15.000.000,- telah dicairkan kemarin.' },
      { key: 'E', text: 'Rapat dihadiri oleh perwakilan Kemenkeu, BKN, d.l.l.' },
    ],
    correctOption: 'A',
    explanation:
      'Pada opsi A, singkatan gelar akademik di depan dan di belakang nama dipisahkan koma dan menggunakan titik dengan tepat ("Dr. Ratna Sari, M.Si."). Pada C, "Yth." diikuti titik bukan titik dua. Pada D, penulisan "Rp" tidak memakai titik dan tanpa ",-" jika bukan di kuitansi atau penulisan standar baku ("Rp15.000.000,00"). Pada E, singkatan tiga huruf seperti "dll." hanya satu titik di akhir.',
    referenceNote: 'EYD Edisi V — Penulisan Singkatan & Mata Uang',
  },
  {
    id: 'twk-30',
    category: 'TWK',
    subtopic: 'Nasionalisme · Bhinneka Tunggal Ika dalam Kebijakan Publik',
    prompt:
      'Pembangunan fasilitas publik seperti penyediaan jalur pemandu tunanetra, loket prioritas lansia, serta panduan layanan multibahasa daerah merupakan wujud nyata pelaksanaan nilai kebangsaan karena...',
    options: [
      { key: 'A', text: 'Menghabiskan anggaran operasional agar serapan belanja mencapai seratus persen' },
      { key: 'B', text: 'Menjamin keadilan akses layanan negara bagi seluruh warga tanpa membedakan kondisi fisik maupun latar belakang sosial' },
      { key: 'C', text: 'Memberikan hak istimewa permanen hanya kepada warga kota besar' },
      { key: 'D', text: 'Menggantikan standar operasional baku dengan pendekatan informal' },
      { key: 'E', text: 'Memusatkan kewenangan pelayanan hanya pada satu kelompok masyarakat' },
    ],
    correctOption: 'B',
    explanation:
      'Pelayanan inklusif mencerminkan Sila ke-2 (Kemanusiaan yang Adil dan Beradab) dan Sila ke-5 (Keadilan Sosial) sekaligus menguatkan semangat Bhinneka Tunggal Ika bahwa negara hadir untuk seluruh lapisan warga secara setara.',
    referenceNote: 'Pasal 28H ayat (2) UUD 1945 & Prinsip Layanan Inklusif',
  },
];
