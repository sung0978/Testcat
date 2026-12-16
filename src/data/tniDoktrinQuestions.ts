import { SKDQuestion } from '../types/exam';

// 30 Soal Khusus Wawasan Kebangsaan, Sejarah, & Doktrin TNI (WK_TNI)
// Digabungkan dengan 20 soal Pilar Kebangsaan inti menjadi 50 soal standar nasional TNI.
export const TNI_DOKTRIN_QUESTIONS: SKDQuestion[] = [
  {
    id: 'tni-wk-01',
    category: 'WK_TNI',
    subtopic: 'Undang-Undang TNI · Jati Diri Prajurit',
    prompt:
      'Menurut Undang-Undang Nomor 34 Tahun 2004 tentang Tentara Nasional Indonesia, jati diri TNI dirumuskan ke dalam empat identitas utama, yaitu...',
    options: [
      { key: 'A', text: 'Tentara Rakyat, Tentara Pejuang, Tentara Nasional, dan Tentara Profesional' },
      { key: 'B', text: 'Tentara Rakyat, Tentara Politik, Tentara Daerah, dan Tentara Ekonomi' },
      { key: 'C', text: 'Tentara Sipil, Tentara Bisnis, Tentara Nasional, dan Tentara Sukarela' },
      { key: 'D', text: 'Tentara Pejuang, Tentara Regional, Tentara Partai, dan Tentara Cadangan' },
      { key: 'E', text: 'Tentara Nasional, Tentara Bayaran, Tentara Adat, dan Tentara Kepolisian' },
    ],
    correctOption: 'A',
    explanation:
      'Pasal 2 UU No. 34 Tahun 2004 menegaskan empat jati diri TNI: Tentara Rakyat (berasal dari warga negara Indonesia), Tentara Pejuang (berjuang menegakkan NKRI dan tidak mengenal menyerah), Tentara Nasional (mengabdi bagi kepentingan nasional di atas kepentingan daerah/golongan), dan Tentara Profesional (terlatih, terdidik, diperlengkapi baik, tidak berpolitik praktis, serta patuh pada kebijakan politik negara).',
    referenceNote: 'UU No. 34 Tahun 2004 Pasal 2',
  },
  {
    id: 'tni-wk-02',
    category: 'WK_TNI',
    subtopic: 'Undang-Undang TNI · Kedudukan Kelembagaan',
    prompt:
      'Dalam hal pengerahan dan penggunaan kekuatan militer secara langsung, Panglima TNI berkedudukan di bawah...',
    options: [
      { key: 'A', text: 'Menteri Pertahanan' },
      { key: 'B', text: 'Presiden' },
      { key: 'C', text: 'Ketua MPR' },
      { key: 'D', text: 'Menteri Dalam Negeri' },
      { key: 'E', text: 'Kepala Staf Gabungan' },
    ],
    correctOption: 'B',
    explanation:
      'Sesuai Pasal 3 ayat (1) UU No. 34 Tahun 2004, dalam pengerahan dan penggunaan kekuatan militer, TNI berkedudukan di bawah Presiden. Adapun dalam kebijakan dan strategi pertahanan serta dukungan administrasi, TNI berada di bawah koordinasi Kementerian Pertahanan.',
    referenceNote: 'UU No. 34 Tahun 2004 Pasal 3',
  },
  {
    id: 'tni-wk-03',
    category: 'WK_TNI',
    subtopic: 'Konstitusi · Sistem Pertahanan Semesta',
    prompt:
      'Menurut Pasal 30 ayat (2) UUD NRI Tahun 1945, dalam Sistem Pertahanan dan Keamanan Rakyat Semesta (Sishankamrata), kedudukan TNI dan Polri adalah sebagai...',
    options: [
      { key: 'A', text: 'Kekuatan pendukung, sedangkan rakyat sebagai kekuatan utama' },
      { key: 'B', text: 'Kekuatan cadangan, sedangkan pemerintah daerah sebagai kekuatan utama' },
      { key: 'C', text: 'Kekuatan utama, sedangkan rakyat sebagai kekuatan pendukung' },
      { key: 'D', text: 'Satu-satunya unsur pertahanan tanpa melibatkan peran warga negara' },
      { key: 'E', text: 'Pengawas administratif di bidang ekonomi dan perdagangan' },
    ],
    correctOption: 'C',
    explanation:
      'Pasal 30 ayat (2) UUD 1945 menegaskan bahwa usaha pertahanan dan keamanan negara dilaksanakan melalui Sishankamrata oleh TNI dan Kepolisian Negara RI sebagai kekuatan utama, dan rakyat sebagai kekuatan pendukung.',
    referenceNote: 'UUD 1945 Pasal 30 Ayat (2)',
  },
  {
    id: 'tni-wk-04',
    category: 'WK_TNI',
    subtopic: 'Doktrin · Sapta Marga',
    prompt:
      'Isi Marga Kedua dalam Sapta Marga yang menegaskan jati diri prajurit sebagai pembela ideologi negara dengan sikap pantang menyerah adalah...',
    options: [
      { key: 'A', text: 'Kami warga negara kesatuan Republik Indonesia yang bersendikan Pancasila' },
      { key: 'B', text: 'Kami patriot Indonesia, pendukung serta pembela ideologi negara yang bertanggung jawab dan tidak mengenal menyerah' },
      { key: 'C', text: 'Kami kesatria Indonesia yang bertakwa kepada Tuhan Yang Maha Esa serta membela kejujuran, kebenaran, dan keadilan' },
      { key: 'D', text: 'Kami prajurit Tentara Nasional Indonesia adalah bhayangkari negara dan bangsa Indonesia' },
      { key: 'E', text: 'Kami prajurit Tentara Nasional Indonesia memegang teguh disiplin, patuh dan taat kepada pimpinan' },
    ],
    correctOption: 'B',
    explanation:
      'Susunan tiga marga pertama Sapta Marga: Marga 1 menegaskan warga negara NKRI bersendikan Pancasila; Marga 2 berbunyi "Kami patriot Indonesia, pendukung serta pembela ideologi negara yang bertanggung jawab dan tidak mengenal menyerah"; dan Marga 3 menegaskan kesatria yang bertakwa serta membela kejujuran, kebenaran, dan keadilan.',
    referenceNote: 'Doktrin Kode Etik TNI · Sapta Marga',
  },
  {
    id: 'tni-wk-05',
    category: 'WK_TNI',
    subtopic: 'Doktrin · Sumpah Prajurit',
    prompt:
      'Pernyataan dalam Sumpah Prajurit yang menegaskan ketaatan terhadap hukum dan atasan tanpa membantah perintah atau putusan adalah butir...',
    options: [
      { key: 'A', text: 'Setia kepada Negara Kesatuan Republik Indonesia yang berdasarkan Pancasila dan UUD 1945' },
      { key: 'B', text: 'Tunduk kepada hukum dan memegang teguh disiplin keprajuritan' },
      { key: 'C', text: 'Taat kepada atasan dengan tidak membantah perintah atau putusan' },
      { key: 'D', text: 'Menjalankan segala kewajiban dengan penuh rasa tanggung jawab kepada tentara dan negara' },
      { key: 'E', text: 'Memegang segala rahasia tentara sekeras-kerasnya' },
    ],
    correctOption: 'C',
    explanation:
      'Sumpah Prajurit terdiri atas lima butir: (1) Setia kepada NKRI berdasarkan Pancasila dan UUD 1945; (2) Tunduk kepada hukum dan memegang teguh disiplin keprajuritan; (3) Taat kepada atasan dengan tidak membantah perintah atau putusan; (4) Menjalankan segala kewajiban dengan penuh tanggung jawab; (5) Memegang segala rahasia tentara sekeras-kerasnya.',
    referenceNote: 'Sumpah Prajurit Butir ke-3',
  },
  {
    id: 'tni-wk-06',
    category: 'WK_TNI',
    subtopic: 'Doktrin · Delapan Wajib TNI',
    prompt:
      'Manakah sikap berikut yang mencerminkan butir kedelapan dalam Delapan Wajib TNI terkait pengabdian di tengah masyarakat?',
    options: [
      { key: 'A', text: 'Menjadi contoh dan mempelopori usaha-usaha untuk mengatasi kesulitan rakyat sekelilingnya' },
      { key: 'B', text: 'Menjaga kerahasiaan sandi komunikasi strategis satuan tempur' },
      { key: 'C', text: 'Menuntut fasilitas khusus saat bertugas di daerah terpencil' },
      { key: 'D', text: 'Menjalankan usaha dagang di lingkungan asrama militer' },
      { key: 'E', text: 'Membatasi komunikasi prajurit dengan tokoh masyarakat desa' },
    ],
    correctOption: 'A',
    explanation:
      'Butir ke-8 dari Delapan Wajib TNI berbunyi: "Menjadi contoh dan mempelopori usaha-usaha untuk mengatasi kesulitan rakyat sekelilingnya", yang menjadi ruh kemanunggalan TNI dengan rakyat.',
    referenceNote: 'Delapan Wajib TNI Butir ke-8',
  },
  {
    id: 'tni-wk-07',
    category: 'WK_TNI',
    subtopic: 'Undang-Undang TNI · Tugas Pokok & OMSP',
    prompt:
      'Berdasarkan Pasal 7 UU No. 34 Tahun 2004, tugas pokok TNI dalam menjaga kedaulatan dan keutuhan wilayah NKRI dilaksanakan melalui dua bentuk operasi, yaitu...',
    options: [
      { key: 'A', text: 'Operasi Penyelidikan dan Operasi Penyidikan' },
      { key: 'B', text: 'Operasi Militer untuk Perang (OMP) dan Operasi Militer Selain Perang (OMSP)' },
      { key: 'C', text: 'Operasi Ketertiban Umum dan Operasi Pajak Daerah' },
      { key: 'D', text: 'Operasi Teritorial Tunggal dan Operasi Politik Praktis' },
      { key: 'E', text: 'Operasi Pengamanan Internal dan Operasi Kepolisian Khusus' },
    ],
    correctOption: 'B',
    explanation:
      'Pasal 7 ayat (2) UU No. 34 Tahun 2004 membagi pelaksanaan tugas pokok TNI menjadi Operasi Militer untuk Perang (OMP) dan Operasi Militer Selain Perang (OMSP), seperti penanggulangan bencana alam, pengamanan perbatasan, hingga tugas perdamaian dunia.',
    referenceNote: 'UU No. 34 Tahun 2004 Pasal 7',
  },
  {
    id: 'tni-wk-08',
    category: 'WK_TNI',
    subtopic: 'Undang-Undang TNI · Pengangkatan Panglima',
    prompt:
      'Pengangkatan dan pemberhentian Panglima TNI menurut UU No. 34 Tahun 2004 dilakukan oleh Presiden setelah mendapatkan persetujuan dari...',
    options: [
      { key: 'A', text: 'Mahkamah Agung' },
      { key: 'B', text: 'Dewan Perwakilan Rakyat (DPR)' },
      { key: 'C', text: 'Majelis Permusyawaratan Rakyat (MPR)' },
      { key: 'D', text: 'Dewan Perwakilan Daerah (DPD)' },
      { key: 'E', text: 'Menteri Koordinator Bidang Politik, Hukum, dan Keamanan' },
    ],
    correctOption: 'B',
    explanation:
      'Pasal 13 UU No. 34 Tahun 2004 mengatur bahwa Panglima TNI diangkat dan diberhentikan oleh Presiden setelah mendapat persetujuan DPR RI.',
    referenceNote: 'UU No. 34 Tahun 2004 Pasal 13',
  },
  {
    id: 'tni-wk-09',
    category: 'WK_TNI',
    subtopic: 'Sejarah Militer · Hari Lahir TNI',
    prompt:
      'Pada tanggal 5 Oktober 1945 pemerintah membentuk organisasi militer pertama yang menjadi cikal bakal TNI dan diperingati sebagai Hari TNI, bernama...',
    options: [
      { key: 'A', text: 'Badan Keamanan Rakyat (BKR)' },
      { key: 'B', text: 'Tentara Keamanan Rakyat (TKR)' },
      { key: 'C', text: 'Tentara Keselamatan Rakyat' },
      { key: 'D', text: 'Tentara Republik Indonesia (TRI)' },
      { key: 'E', text: 'Angkatan Perang Republik Indonesia (APRI)' },
    ],
    correctOption: 'B',
    explanation:
      'Pemerintah mengeluarkan maklumat pada 5 Oktober 1945 untuk membentuk Tentara Keamanan Rakyat (TKR) sebagai penyempurnaan dari BKR. Tanggal tersebut hingga kini diperingati sebagai Hari Lahir TNI.',
    referenceNote: 'Sejarah Perjuangan TNI · 5 Oktober 1945',
  },
  {
    id: 'tni-wk-10',
    category: 'WK_TNI',
    subtopic: 'Sejarah Militer · Panglima Besar Pertama',
    prompt:
      'Tokoh prajurit yang memimpin taktik perang gerilya pada masa Agresi Militer Belanda II sekaligus menjabat sebagai Panglima Besar TKR/TNI pertama adalah...',
    options: [
      { key: 'A', text: 'Jenderal Ahmad Yani' },
      { key: 'B', text: 'Jenderal Abdul Haris Nasution' },
      { key: 'C', text: 'Jenderal Soedirman' },
      { key: 'D', text: 'Letnan Jenderal Oerip Soemohardjo' },
      { key: 'E', text: 'Laksamana Muda Yos Sudarso' },
    ],
    correctOption: 'C',
    explanation:
      'Jenderal Besar Soedirman terpilih sebagai Panglima Besar TKR pada konferensi di Yogyakarta November 1945 dan memimpin perlawanan perang gerilya semesta saat Agresi Militer Belanda II meski dalam kondisi sakit parah.',
    referenceNote: 'Sejarah Kepemimpinan TNI',
  },
  {
    id: 'tni-wk-11',
    category: 'WK_TNI',
    subtopic: 'Tri Matra · Tugas TNI Angkatan Laut',
    prompt:
      'Berdasarkan Pasal 9 UU No. 34 Tahun 2004, salah satu tugas utama TNI Angkatan Laut adalah...',
    options: [
      { key: 'A', text: 'Menegakkan hukum dan menjaga keamanan di wilayah laut yurisdiksi nasional' },
      { key: 'B', text: 'Melaksanakan pemberdayaan wilayah pertahanan dirgantara' },
      { key: 'C', text: 'Mengatur lalu lintas jalan raya antarprovinsi' },
      { key: 'D', text: 'Menerbitkan paspor lintas batas darat' },
      { key: 'E', text: 'Mengelola pajak pelabuhan dan bea masuk barang mewah' },
    ],
    correctOption: 'A',
    explanation:
      'Pasal 9 UU No. 34 Tahun 2004 menetapkan tugas TNI AL antara lain melaksanakan tugas TNI matra laut di bidang pertahanan, menegakkan hukum dan menjaga keamanan di wilayah laut yurisdiksi nasional sesuai ketentuan hukum nasional dan internasional, melaksanakan tugas diplomasi angkatan laut, serta pemberdayaan wilayah pertahanan laut.',
    referenceNote: 'UU No. 34 Tahun 2004 Pasal 9',
  },
  {
    id: 'tni-wk-12',
    category: 'WK_TNI',
    subtopic: 'Tri Matra · Tugas TNI Angkatan Udara',
    prompt:
      'Pengamanan wilayah udara yurisdiksi nasional serta pelaksanaan pemberdayaan wilayah pertahanan udara merupakan tugas pokok dari...',
    options: [
      { key: 'A', text: 'TNI Angkatan Darat' },
      { key: 'B', text: 'TNI Angkatan Laut' },
      { key: 'C', text: 'TNI Angkatan Udara' },
      { key: 'D', text: 'Polisi Udara Sipil' },
      { key: 'E', text: 'Otoritas Bandar Udara Daerah' },
    ],
    correctOption: 'C',
    explanation:
      'Pasal 10 UU No. 34 Tahun 2004 menegaskan bahwa TNI Angkatan Udara bertugas melaksanakan tugas TNI matra udara di bidang pertahanan, menegakkan hukum dan menjaga keamanan di wilayah udara yurisdiksi nasional, serta membina potensi dirgantara menjadi kekuatan pertahanan negara.',
    referenceNote: 'UU No. 34 Tahun 2004 Pasal 10',
  },
  {
    id: 'tni-wk-13',
    category: 'WK_TNI',
    subtopic: 'Netralitas Prajurit · Larangan UU TNI',
    prompt:
      'Sesuai Pasal 39 UU No. 34 Tahun 2004, prajurit TNI aktif dilarang keras melakukan hal berikut, KECUALI...',
    options: [
      { key: 'A', text: 'Terlibat dalam kegiatan menjadi anggota partai politik' },
      { key: 'B', text: 'Melakukan kegiatan politik praktis atau kampanye calon legislatif' },
      { key: 'C', text: 'Melakukan kegiatan bisnis di luar ketentuan perundang-undangan' },
      { key: 'D', text: 'Mengikuti pemilihan untuk menjadi anggota legislatif atau jabatan politis tanpa pensiun/mundur' },
      { key: 'E', text: 'Melaksanakan tugas pengamanan pemilu sesuai perintah pengerahan OMSP' },
    ],
    correctOption: 'E',
    explanation:
      'Pasal 39 melarang prajurit menjadi anggota partai politik, berpolitik praktis, berbisnis, atau dipilih menduduki jabatan politis. Namun membantu pengamanan pelaksanaan pemilu dalam kerangka Operasi Militer Selain Perang (OMSP) secara netral merupakan tugas negara yang sah.',
    referenceNote: 'UU No. 34 Tahun 2004 Pasal 39',
  },
  {
    id: 'tni-wk-14',
    category: 'WK_TNI',
    subtopic: 'Doktrin Induk · Tri Dharma Eka Karma',
    prompt:
      'Doktrin induk TNI yang memadukan kekuatan darat, laut, dan udara dalam satu kesatuan pengabdian demi menjaga kedaulatan NKRI dikenal dengan sebutan...',
    options: [
      { key: 'A', text: 'Tribrata' },
      { key: 'B', text: 'Catur Prasetya' },
      { key: 'C', text: 'Tri Dharma Eka Karma (Tridek)' },
      { key: 'D', text: 'Astha Brata' },
      { key: 'E', text: 'Nawacita Nusantara' },
    ],
    correctOption: 'C',
    explanation:
      'Tri Dharma Eka Karma (Tridek) bermakna tiga pengabdian (matra darat, laut, dan udara) dalam satu kesatuan perbuatan/karma demi mempertahankan kedaulatan dan keutuhan NKRI.',
    referenceNote: 'Doktrin Pertahanan TNI · Tridek',
  },
  {
    id: 'tni-wk-15',
    category: 'WK_TNI',
    subtopic: 'Sejarah Kemerdekaan · Palagan Ambarawa',
    prompt:
      'Keberhasilan taktik "Supit Urang" dalam mengusir pasukan Sekutu dari Ambarawa pada Desember 1945 diperingati TNI Angkatan Darat setiap tanggal 15 Desember sebagai...',
    options: [
      { key: 'A', text: 'Hari Juang Kartika (Hari Juang TNI AD)' },
      { key: 'B', text: 'Hari Dharma Samudera' },
      { key: 'C', text: 'Hari Bakti TNI AU' },
      { key: 'D', text: 'Hari Infanteri Nusantara' },
      { key: 'E', text: 'Hari Kesaktian Pancasila' },
    ],
    correctOption: 'A',
    explanation:
      'Pertempuran Palagan Ambarawa yang berakhir dengan kemenangan TKR pimpinan Kolonel Soedirman pada 15 Desember 1945 diperingati setiap tahun sebagai Hari Juang TNI AD (sebelumnya Hari Juang Kartika).',
    referenceNote: 'Sejarah TNI Angkatan Darat · 15 Desember 1945',
  },
  {
    id: 'tni-wk-16',
    category: 'WK_TNI',
    subtopic: 'Sejarah Maritim · Pertempuran Laut Aru',
    prompt:
      'Peristiwa gugurnya Komodor Yos Sudarso bersama KRI Macan Tutul pada 15 Januari 1962 dalam perjuangan pembebasan Irian Barat diperingati sebagai...',
    options: [
      { key: 'A', text: 'Hari Armada RI' },
      { key: 'B', text: 'Hari Dharma Samudera' },
      { key: 'C', text: 'Hari Pahlawan Maritim' },
      { key: 'D', text: 'Hari Kavaleri Laut' },
      { key: 'E', text: 'Hari Nusantara' },
    ],
    correctOption: 'B',
    explanation:
      'Pengorbanan Komodor Yos Sudarso dan awak KRI Macan Tutul pada Pertempuran Laut Aru 15 Januari 1962 diperingati oleh TNI AL dan bangsa Indonesia setiap 15 Januari sebagai Hari Dharma Samudera.',
    referenceNote: 'Sejarah TNI Angkatan Laut · 15 Januari 1962',
  },
  {
    id: 'tni-wk-17',
    category: 'WK_TNI',
    subtopic: 'Sejarah Dirgantara · Peristiwa 29 Juli 1947',
    prompt:
      'Serangan udara pertama Angkatan Udara RI terhadap kedudukan Belanda di Semarang, Salatiga, dan Ambarawa serta gugurnya tokoh perintis dirgantara dalam misi kemanusiaan di pesawat VT-CLA diperingati setiap 29 Juli sebagai...',
    options: [
      { key: 'A', text: 'Hari Bakti TNI Angkatan Udara' },
      { key: 'B', text: 'Hari Penerbangan Sipil Nasional' },
      { key: 'C', text: 'Hari Radar Nasional' },
      { key: 'D', text: 'Hari Dirgantara Internasional' },
      { key: 'E', text: 'Hari Paskhas' },
    ],
    correctOption: 'A',
    explanation:
      'Setiap tanggal 29 Juli diperingati sebagai Hari Bakti TNI AU untuk mengenang aksi heroik tiga kadet penerbang pada pagi hari 29 Juli 1947 serta gugurnya Adisutjipto, Abdulrahman Saleh, dan Adisumarmo pada sore harinya saat pesawat VT-CLA ditembak jatuh.',
    referenceNote: 'Sejarah TNI Angkatan Udara · 29 Juli 1947',
  },
  {
    id: 'tni-wk-18',
    category: 'WK_TNI',
    subtopic: 'Hukum Pertahanan · Komponen Cadangan',
    prompt:
      'Berdasarkan UU No. 23 Tahun 2019 tentang Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara, kedudukan Komponen Cadangan (Komcad) adalah...',
    options: [
      { key: 'A', text: 'Pengganti permanen prajurit TNI di pos perbatasan setiap hari' },
      { key: 'B', text: 'Sumber daya nasional yang disiapkan untuk dikerahkan melalui mobilisasi guna memperbesar dan memperkuat kekuatan serta kemampuan Komponen Utama (TNI)' },
      { key: 'C', text: 'Satuan keamanan swakarsa perusahaan swasta' },
      { key: 'D', text: 'Organisasi politik pendukung program pemerintah daerah' },
      { key: 'E', text: 'Lembaga peradilan militer tingkat pertama' },
    ],
    correctOption: 'B',
    explanation:
      'Pasal 1 angka 9 UU No. 23 Tahun 2019 mendefinisikan Komponen Cadangan sebagai sumber daya nasional yang telah disiapkan untuk dikerahkan melalui mobilisasi guna memperbesar dan memperkuat kekuatan dan kemampuan Komponen Utama (TNI).',
    referenceNote: 'UU No. 23 Tahun 2019 tentang PSDN',
  },
  {
    id: 'tni-wk-19',
    category: 'WK_TNI',
    subtopic: 'Wawasan Nusantara · Zona Ekonomi Eksklusif',
    prompt:
      'Batas Zona Ekonomi Eksklusif (ZEE) Indonesia yang harus diawasi kedaulatan dan hak berdaulatnya sesuai UNCLOS 1982 berjarak maksimal...',
    options: [
      { key: 'A', text: '12 mil laut dari garis pangkal kepulauan' },
      { key: 'B', text: '24 mil laut dari garis pantai surut' },
      { key: 'C', text: '100 mil laut dari batas terluar pulau kecil' },
      { key: 'D', text: '200 mil laut dari garis pangkal kepulauan' },
      { key: 'E', text: '350 mil laut untuk seluruh wilayah perairan dangkal' },
    ],
    correctOption: 'D',
    explanation:
      'Sesuai UNCLOS 1982 (diratifikasi dengan UU No. 17 Tahun 1985), Laut Teritorial berjarak 12 mil laut, Zona Tambahan 24 mil laut, sedangkan Zona Ekonomi Eksklusif (ZEE) berjarak hingga 200 mil laut dari garis pangkal kepulauan.',
    referenceNote: 'Hukum Laut Internasional · UNCLOS 1982',
  },
  {
    id: 'tni-wk-20',
    category: 'WK_TNI',
    subtopic: 'Geopolitik · Alur Laut Kepulauan Indonesia',
    prompt:
      'Indonesia menetapkan tiga Alur Laut Kepulauan Indonesia (ALKI I, II, dan III) untuk pelayaran dan penerbangan lintas damai internasional guna mencegah kerawanan keamanan di selat-selat strategis. Selat manakah yang termasuk jalur ALKI I?',
    options: [
      { key: 'A', text: 'Selat Sunda dan Selat Karimata menuju Laut Natuna/Laut Cina Selatan' },
      { key: 'B', text: 'Selat Lombok dan Selat Makassar menuju Laut Sulawesi' },
      { key: 'C', text: 'Laut Banda menuju Selat Ombai dan Laut Timor' },
      { key: 'D', text: 'Selat Malaka menuju Teluk Bengal' },
      { key: 'E', text: 'Selat Bali menuju Samudra Pasifik Utara' },
    ],
    correctOption: 'A',
    explanation:
      'ALKI I melintasi Selat Sunda – Selat Karimata – Laut Natuna (menghubungkan Samudra Hindia dan Laut Cina Selatan). ALKI II melintasi Selat Lombok – Selat Makassar – Laut Sulawesi, sedangkan ALKI III berada di perairan Indonesia bagian timur.',
    referenceNote: 'PP No. 37 Tahun 2002 tentang ALKI',
  },
  {
    id: 'tni-wk-21',
    category: 'WK_TNI',
    subtopic: 'Organisasi TNI · Komando Gabungan Wilayah Pertahanan',
    prompt:
      'Untuk mengintegrasikan operasi gabungan ketiga matra (AD, AL, AU) secara kewilayahan strategis, TNI membentuk tiga Komando Gabungan Wilayah Pertahanan (Kogabwilhan I, II, dan III) yang berada langsung di bawah...',
    options: [
      { key: 'A', text: 'Kepala Staf Angkatan Darat' },
      { key: 'B', text: 'Panglima TNI' },
      { key: 'C', text: 'Komandan Koramil setempat' },
      { key: 'D', text: 'Gubernur Provinsi terkait' },
      { key: 'E', text: 'Kepala Badan Intelijen Daerah' },
    ],
    correctOption: 'B',
    explanation:
      'Kogabwilhan merupakan Komando Utama Operasi (Kotamaops) TNI yang langsung berada di bawah komando Panglima TNI guna menyinergikan operasi gabungan TNI AD, AL, dan AU di tiga mandala wilayah Indonesia.',
    referenceNote: 'Struktur Organisasi Mabes TNI',
  },
  {
    id: 'tni-wk-22',
    category: 'WK_TNI',
    subtopic: 'Ketahanan Nasional · Astagatra',
    prompt:
      'Dalam konsep Ketahanan Nasional Indonesia, tiga aspek alamiah yang disebut Trigatra terdiri atas...',
    options: [
      { key: 'A', text: 'Ideologi, Politik, dan Ekonomi' },
      { key: 'B', text: 'Geografi, Sumber Kekayaan Alam, dan Demografi (Keadaan & Kemampuan Penduduk)' },
      { key: 'C', text: 'Sosial Budaya, Pertahanan, dan Keamanan' },
      { key: 'D', text: 'Hukum, Pendidikan, dan Diplomasi Luar Negeri' },
      { key: 'E', text: 'Teknologi Informasi, Keuangan, dan Infrastruktur' },
    ],
    correctOption: 'B',
    explanation:
      'Astagatra terdiri atas Trigatra (aspek alamiah: Geografi, Kekayaan Alam, Demografi/Penduduk) dan Pancagatra (aspek sosial: Ideologi, Politik, Ekonomi, Sosial Budaya, Pertahanan & Keamanan/Ipoleksosbudhankam).',
    referenceNote: 'Ketahanan Nasional · Lemhannas RI',
  },
  {
    id: 'tni-wk-23',
    category: 'WK_TNI',
    subtopic: 'Doktrin · Nilai Kepemimpinan TNI',
    prompt:
      'Prinsip kepemimpinan yang menjadi pedoman perwira dan prajurit TNI di tengah satuan maupun masyarakat sesuai falsafah Ki Hajar Dewantara adalah...',
    options: [
      { key: 'A', text: 'Ing Ngarsa Sung Tuladha, Ing Madya Mangun Karsa, Tut Wuri Handayani' },
      { key: 'B', text: 'Divide et Impera sebagai strategi pengelolaan satuan' },
      { key: 'C', text: 'Laissez-faire tanpa pengawasan berjenjang' },
      { key: 'D', text: 'Sentralisasi mutlak tanpa delegasi komando' },
      { key: 'E', text: 'Otoritarianisme berbasis kepentingan golongan' },
    ],
    correctOption: 'A',
    explanation:
      'Kepemimpinan TNI mengedepankan keteladanan di depan (Ing Ngarsa Sung Tuladha), membangun semangat di tengah (Ing Madya Mangun Karsa), dan memberi dorongan dari belakang (Tut Wuri Handayani).',
    referenceNote: 'Asas Kepemimpinan TNI',
  },
  {
    id: 'tni-wk-24',
    category: 'WK_TNI',
    subtopic: 'Peran Internasional · Misi Perdamaian PBB',
    prompt:
      'Kontingen pasukan TNI yang ditugaskan dalam misi pemeliharaan perdamaian Perserikatan Bangsa-Bangsa (UN Peacekeeping) dikenal dengan nama...',
    options: [
      { key: 'A', text: 'Kontingen Rajawali' },
      { key: 'B', text: 'Kontingen Garuda (Konga)' },
      { key: 'C', text: 'Kontingen Nusantara Sakti' },
      { key: 'D', text: 'Pasukan Khusus Tri Matra' },
      { key: 'E', text: 'Brigade Perbatasan Mandiri' },
    ],
    correctOption: 'B',
    explanation:
      'Kontingen Garuda (Konga) merupakan pengiriman pasukan pemelihara perdamaian TNI di bawah bendera PBB sejak 1957 (Konga I di Mesir) hingga berbagai misi aktif seperti UNIFIL Lebanon dan MONUSCO Kongo, sebagai wujud amanat Pembukaan UUD 1945 ikut melaksanakan ketertiban dunia.',
    referenceNote: 'Pembukaan UUD 1945 Alinea IV & OMSP',
  },
  {
    id: 'tni-wk-25',
    category: 'WK_TNI',
    subtopic: 'Hukum Militer · Peradilan Militer',
    prompt:
      'Berdasarkan Undang-Undang Nomor 31 Tahun 1997, perkara tindak pidana yang dilakukan oleh prajurit TNI aktif diperiksa dan diadili dalam lingkungan...',
    options: [
      { key: 'A', text: 'Peradilan Tata Usaha Negara' },
      { key: 'B', text: 'Peradilan Militer (di bawah puncak kekuasaan Mahkamah Agung)' },
      { key: 'C', text: 'Peradilan Agama tingkat kabupaten' },
      { key: 'D', text: 'Komisi Pengawas Persaingan Usaha' },
      { key: 'E', text: 'Dewan Adat Daerah setempat' },
    ],
    correctOption: 'B',
    explanation:
      'Pasal 24 ayat (2) UUD 1945 dan UU No. 31 Tahun 1997 menetapkan Peradilan Militer sebagai salah satu badan peradilan di bawah Mahkamah Agung untuk mengadili tindak pidana prajurit atau pihak yang dipersamakan sesuai ketentuan hukum.',
    referenceNote: 'UU No. 31 Tahun 1997 tentang Peradilan Militer',
  },
  {
    id: 'tni-wk-26',
    category: 'WK_TNI',
    subtopic: 'Bela Negara · Ancaman Hibrida',
    prompt:
      'Bentuk ancaman pertahanan modern yang memadukan serangan militer konvensional, serangan siber, sabotase infrastruktur vital, dan perang informasi/disinformasi disebut...',
    options: [
      { key: 'A', text: 'Ancaman Hibrida' },
      { key: 'B', text: 'Ancaman Agraris Tradisional' },
      { key: 'C', text: 'Ancaman Demografis Tunggal' },
      { key: 'D', text: 'Ancaman Geologis Alami' },
      { key: 'E', text: 'Ancaman Administratif Daerah' },
    ],
    correctOption: 'A',
    explanation:
      'Doktrin pertahanan modern menyebut perpaduan strategi militer konvensional, non-konvensional, serangan siber, ekonomi, dan disinformasi untuk melemahkan ketahanan suatu negara sebagai Ancaman Hibrida.',
    referenceNote: 'Buku Putih Pertahanan Indonesia',
  },
  {
    id: 'tni-wk-27',
    category: 'WK_TNI',
    subtopic: 'Sejarah Nasional · Serangan Umum 1 Maret 1949',
    prompt:
      'Tujuan strategis utama dilancarkannya Serangan Umum 1 Maret 1949 di Yogyakarta oleh pasukan TNI yang dipimpin Letkol Soeharto atas persetujuan Sri Sultan Hamengku Buwono IX dan Jenderal Soedirman adalah...',
    options: [
      { key: 'A', text: 'Membuktikan kepada dunia internasional dan Dewan Keamanan PBB bahwa Republik Indonesia dan TNI masih eksis dan mampu melakukan perlawanan terorganisasi' },
      { key: 'B', text: 'Membuka jalur perdagangan ekspor ke Eropa Timur' },
      { key: 'C', text: 'Memindahkan ibu kota negara ke wilayah Kalimantan Tengah secara permanen' },
      { key: 'D', text: 'Membubarkan kabinet darurat di Bukittinggi' },
      { key: 'E', text: 'Mengakhiri masa berlakunya Piagam Jakarta di parlemen' },
    ],
    correctOption: 'A',
    explanation:
      'Serangan Umum 1 Maret 1949 mematahkan propaganda Belanda di forum internasional yang mengklaim RI sudah tamat, sehingga memperkuat posisi diplomasi Indonesia menuju Konferensi Meja Bundar.',
    referenceNote: 'Sejarah Perjuangan Mempertahankan Kemerdekaan',
  },
  {
    id: 'tni-wk-28',
    category: 'WK_TNI',
    subtopic: 'Doktrin · Pengabdian Kewilayahan (Binter)',
    prompt:
      'Tujuan utama penyelenggaraan Pembinaan Teritorial (Binter) oleh satuan kewilayahan TNI seperti Kodam, Korem, Kodim, dan Koramil adalah...',
    options: [
      { key: 'A', text: 'Mengambil alih tugas pemungutan pajak daerah dari pemerintah kabupaten' },
      { key: 'B', text: 'Menyiapkan potensi geografi, demografi, dan kondisi sosial wilayah menjadi ruang, alat, dan kondisi juang yang tangguh bagi pertahanan negara' },
      { key: 'C', text: 'Menentukan calon kepala daerah dalam pemilihan serentak' },
      { key: 'D', text: 'Menggantikan fungsi pengadilan negeri di tingkat kecamatan' },
      { key: 'E', text: 'Mengatur izin pendirian badan usaha komersial milik swasta' },
    ],
    correctOption: 'B',
    explanation:
      'Pembinaan Teritorial (Binter) bertujuan menyiapkan Ruang, Alat, dan Kondisi (RAK) Juang yang tangguh serta memantapkan kemanunggalan TNI–Rakyat guna mendukung pertahanan wilayah sesuai UU TNI.',
    referenceNote: 'UU No. 34 Tahun 2004 Pasal 8 · Binter',
  },
  {
    id: 'tni-wk-29',
    category: 'WK_TNI',
    subtopic: 'Pilar Negara · Hubungan Kemajemukan & Disiplin',
    prompt:
      'Sebagai Tentara Nasional, seorang prajurit TNI ditempatkan di daerah penugasan yang adat dan bahasanya sangat berbeda dari kampung halamannya. Sikap profesional yang paling tepat adalah...',
    options: [
      { key: 'A', text: 'Memaksakan kebiasaan daerah asal kepada warga setempat' },
      { key: 'B', text: 'Menghormati adat istiadat lokal sesuai Delapan Wajib TNI sambil tetap menjaga kehormatan diri dan netralitas tugas' },
      { key: 'C', text: 'Menolak penugasan dan meminta mutasi seketika' },
      { key: 'D', text: 'Membatasi interaksi sosial dengan seluruh warga sekitar pos' },
      { key: 'E', text: 'Hanya bergaul dengan rekan satu suku di barak' },
    ],
    correctOption: 'B',
    explanation:
      'Sesuai jati diri Tentara Nasional dan butir keempat Delapan Wajib TNI ("Menghormati kehormatan wanita") serta prinsip kemanunggalan, prajurit wajib menghormati kearifan lokal tanpa mengorbankan disiplin dan netralitas dinas.',
    referenceNote: 'Delapan Wajib TNI & Bhinneka Tunggal Ika',
  },
  {
    id: 'tni-wk-30',
    category: 'WK_TNI',
    subtopic: 'Integritas · Anti Pelanggaran & Disiplin',
    prompt:
      'Apabila seorang calon prajurit atau prajurit menemukan upaya penyuapan maupun percaloan dalam proses seleksi atau penugasan dinas, sikap yang wajib diambil sesuai nilai integritas keprajuritan adalah...',
    options: [
      { key: 'A', text: 'Menerima tawaran selama tidak diketahui atasan langsung' },
      { key: 'B', text: 'Menolak tegas dan melaporkannya melalui saluran pengawasan resmi karena bertentangan dengan hukum dan Sumpah Prajurit' },
      { key: 'C', text: 'Diam saja agar dianggap pandai menjaga solidaritas semu' },
      { key: 'D', text: 'Menjadi perantara bagi rekan lainnya' },
      { key: 'E', text: 'Menggunakan jalur tidak resmi agar proses berjalan lebih cepat' },
    ],
    correctOption: 'B',
    explanation:
      'Seleksi TNI menganut prinsip bersih, transparan, akuntabel, dan bebas KKN. Menolak serta melaporkan praktik percaloan/suap merupakan wujud ketaatan terhadap hukum dan integritas prajurit.',
    referenceNote: 'Sumpah Prajurit & Integritas Seleksi TNI',
  },
];
