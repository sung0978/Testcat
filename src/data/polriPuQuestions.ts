import { SKDQuestion } from '../types/exam';

export const POLRI_PU_QUESTIONS: SKDQuestion[] = [
  {
    id: 'pu-01',
    category: 'PU_POLRI',
    subtopic: 'UU No. 2 Tahun 2002 · Tugas Pokok',
    prompt:
      'Berdasarkan Undang-Undang Nomor 2 Tahun 2002 tentang Kepolisian Negara Republik Indonesia, tiga pilar tugas pokok Polri mencakup pemeliharaan keamanan dan ketertiban masyarakat, penegakan hukum, serta...',
    options: [
      { key: 'A', text: 'Pengelolaan anggaran pertahanan wilayah perbatasan' },
      { key: 'B', text: 'Pemberian perlindungan, pengayoman, dan pelayanan kepada masyarakat' },
      { key: 'C', text: 'Pemutusan sengketa perdata di tingkat pengadilan tinggi' },
      { key: 'D', text: 'Pengawasan kebijakan fiskal bank sentral' },
      { key: 'E', text: 'Penyelenggaraan pemungutan pajak daerah secara langsung' },
    ],
    correctOption: 'B',
    explanation:
      'Pasal 13 UU No. 2 Tahun 2002 merumuskan tiga tugas pokok Polri: (a) memelihara keamanan dan ketertiban masyarakat, (b) menegakkan hukum, dan (c) memberikan perlindungan, pengayoman, dan pelayanan kepada masyarakat.',
    referenceNote: 'Pasal 13 UU No. 2 Tahun 2002',
  },
  {
    id: 'pu-02',
    category: 'PU_POLRI',
    subtopic: 'Pedoman Moral · Tribrata',
    prompt:
      'Sebagai pedoman hidup anggota kepolisian, Tribrata mengandung tiga nilai utama pengabdian Polri. Prinsip pertama dalam Tribrata menegaskan komitmen anggota Polri untuk...',
    options: [
      { key: 'A', text: 'Mengutamakan kepentingan golongan di atas kepentingan negara' },
      { key: 'B', text: 'Berbakti kepada nusa dan bangsa dengan penuh ketakwaan terhadap Tuhan Yang Maha Esa' },
      { key: 'C', text: 'Menghindari kerja sama dengan masyarakat sipil dalam pengamanan' },
      { key: 'E', text: 'Menjalankan tugas hanya apabila mendapat perintah tertulis pengadilan' },
      { key: 'D', text: 'Menyerahkan seluruh fungsi ketertiban kepada pemerintah daerah' },
    ],
    correctOption: 'B',
    explanation:
      'Tribrata terdiri dari tiga butir ikrar utama: (1) berbakti kepada nusa dan bangsa dengan penuh ketakwaan kepada Tuhan Yang Maha Esa, (2) menjunjung tinggi kebenaran, keadilan, dan kemanusiaan dalam menegakkan hukum NKRI berdasarkan Pancasila dan UUD 1945, serta (3) senantiasa melindungi, mengayomi, dan melayani masyarakat dengan keikhlasan.',
    referenceNote: 'Tribrata Polri',
  },
  {
    id: 'pu-03',
    category: 'PU_POLRI',
    subtopic: 'Pedoman Kerja · Catur Prasetya',
    prompt:
      'Apabila Tribrata merupakan pedoman hidup anggota Polri, maka pedoman karya atau etika pelaksanaan tugas operasional sehari-hari bagi insan Bhayangkara disebut...',
    options: [
      { key: 'A', text: 'Sapta Marga' },
      { key: 'B', text: 'Panca Prasetya Korpri' },
      { key: 'C', text: 'Catur Prasetya' },
      { key: 'D', text: 'Dasa Darma' },
      { key: 'E', text: 'Sumpah Pemuda' },
    ],
    correctOption: 'C',
    explanation:
      'Catur Prasetya berisi empat komitmen kerja operasional insan Polri: meniadakan segala bentuk gangguan keamanan, menjaga keselamatan jiwa raga harta benda dan hak asasi manusia, menjamin kepastian berdasarkan hukum, serta memelihara perasaan tenteram dan damai.',
    referenceNote: 'Pedoman Karya Polri — Catur Prasetya',
  },
  {
    id: 'pu-04',
    category: 'PU_POLRI',
    subtopic: 'Sejarah Kepolisian RI',
    prompt:
      'Peringatan Hari Bhayangkara setiap tanggal 1 Juli merujuk pada peristiwa bersejarah tahun 1946 berupa terbitnya Penetapan Pemerintah Nomor 11/S.D. yang menetapkan...',
    options: [
      { key: 'A', text: 'Pembentukan badan intelijen ekonomi nasional' },
      { key: 'B', text: 'Djawatan Kepolisian Negara berada langsung di bawah pimpinan Perdana Menteri' },
      { key: 'C', text: 'Penggabungan seluruh kesatuan kepolisian dengan angkatan laut' },
      { key: 'D', text: 'Pemindahan markas besar kepolisian ke luar Pulau Jawa' },
      { key: 'E', text: 'Pemberlakuan kitab hukum pidana nasional baru' },
    ],
    correctOption: 'B',
    explanation:
      'Pada 1 Juli 1946 melalui Penetapan Pemerintah No. 11/S.D., Djawatan Kepolisian Negara yang sebelumnya berada di bawah Kementerian Dalam Negeri disatukan dan bertanggung jawab langsung kepada Perdana Menteri, dengan R.S. Soekanto Tjokrodiatmodjo sebagai Kepala Kepolisian Negara pertama.',
    referenceNote: 'Sejarah Hari Bhayangkara 1 Juli 1946',
  },
  {
    id: 'pu-05',
    category: 'PU_POLRI',
    subtopic: 'Kapolri Pertama',
    prompt:
      'Tokoh yang diangkat Presiden Soekarno pada 29 September 1945 sebagai Kepala Kepolisian Negara Republik Indonesia pertama adalah...',
    options: [
      { key: 'A', text: 'Jenderal Pol. Hoegeng Iman Santoso' },
      { key: 'B', text: 'Komjen Pol. M. Jasin' },
      { key: 'C', text: 'Raden Said Soekanto Tjokrodiatmodjo' },
      { key: 'D', text: 'Jenderal Soedirman' },
      { key: 'E', text: 'Soekarno Djojonegoro' },
    ],
    correctOption: 'C',
    explanation:
      'R.S. Soekanto Tjokrodiatmodjo dilantik menjadi Kepala Kepolisian Negara RI pertama (1945–1959) dan berperan besar meletakkan dasar organisasi kepolisian nasional modern.',
    referenceNote: 'Sejarah Kepemimpinan Polri',
  },
  {
    id: 'pu-06',
    category: 'PU_POLRI',
    subtopic: 'Pemisahan Polri dan TNI',
    prompt:
      'Landasan ketetapan Majelis Permusyawaratan Rakyat tahun 2000 yang mempertegas pemisahan kelembagaan serta peran antara Tentara Nasional Indonesia dan Kepolisian Negara RI adalah...',
    options: [
      { key: 'A', text: 'Tap MPR Nomor I/MPR/2000 dan II/MPR/2000' },
      { key: 'B', text: 'Tap MPR Nomor VI/MPR/2000 dan VII/MPR/2000' },
      { key: 'C', text: 'Tap MPR Nomor III/MPR/1998 dan IV/MPR/1998' },
      { key: 'D', text: 'Tap MPR Nomor IX/MPR/2001 dan X/MPR/2001' },
      { key: 'E', text: 'Tap MPR Nomor XI/MPR/1998 dan XII/MPR/1998' },
    ],
    correctOption: 'B',
    explanation:
      'Tap MPR No. VI/MPR/2000 mengatur pemisahan TNI dan Polri, sedangkan Tap MPR No. VII/MPR/2000 merumuskan peran TNI sebagai alat pertahanan negara dan peran Polri sebagai alat negara pemelihara kamtibmas dan penegak hukum.',
    referenceNote: 'Tap MPR VI & VII Tahun 2000',
  },
  {
    id: 'pu-07',
    category: 'PU_POLRI',
    subtopic: 'Pengangkatan Kepala Polri',
    prompt:
      'Berdasarkan Pasal 11 UU No. 2 Tahun 2002, mekanisme pengangkatan dan pemberhentian Kepala Kepolisian Negara Republik Indonesia (Kapolri) dilakukan oleh...',
    options: [
      { key: 'A', text: 'Presiden secara mutlak tanpa persetujuan lembaga legislatif' },
      { key: 'B', text: 'Presiden dengan persetujuan Dewan Perwakilan Rakyat' },
      { key: 'C', text: 'Ketua Mahkamah Agung atas usul Kompolnas' },
      { key: 'D', text: 'Majelis Permusyawaratan Rakyat melalui sidang paripurna' },
      { key: 'E', text: 'Menteri Koordinator Politik dan Keamanan' },
    ],
    correctOption: 'B',
    explanation:
      'Pasal 11 ayat (1) UU No. 2 Tahun 2002 menyatakan bahwa Kapolri diangkat dan diberhentikan oleh Presiden dengan persetujuan Dewan Perwakilan Rakyat.',
    referenceNote: 'Pasal 11 UU No. 2 Tahun 2002',
  },
  {
    id: 'pu-08',
    category: 'PU_POLRI',
    subtopic: 'Diskresi Kepolisian',
    prompt:
      'Dalam situasi mendesak di lapangan yang belum diatur secara rinci dalam aturan tertulis, pejabat Polri berwenang mengambil keputusan menurut penilaiannya sendiri demi kepentingan umum dengan tetap memperhatikan hukum dan kode etik. Kewenangan ini disebut...',
    options: [
      { key: 'A', text: 'Imunitas absolut' },
      { key: 'B', text: 'Diskresi kepolisian' },
      { key: 'C', text: 'Hak uji materiil' },
      { key: 'D', text: 'Grasi administratif' },
      { key: 'E', text: 'Abolisi lapangan' },
    ],
    correctOption: 'B',
    explanation:
      'Pasal 18 ayat (1) UU No. 2 Tahun 2002 mengatur bahwa untuk kepentingan umum, pejabat Polri dalam melaksanakan tugas dan wewenangnya dapat bertindak menurut penilaiannya sendiri (diskresi) hanya dalam keadaan sangat perlu dengan memperhatikan peraturan perundang-undangan dan Kode Etik Profesi Polri.',
    referenceNote: 'Pasal 18 UU No. 2 Tahun 2002',
  },
  {
    id: 'pu-09',
    category: 'PU_POLRI',
    subtopic: 'Lembaga Pengawas · Kompolnas',
    prompt:
      'Komisi Kepolisian Nasional (Kompolnas) merupakan lembaga kepolisian nasional yang berkedudukan di bawah dan bertanggung jawab kepada Presiden. Tugas utamanya adalah...',
    options: [
      { key: 'A', text: 'Melakukan penangkapan langsung terhadap tersangka tindak pidana umum' },
      { key: 'B', text: 'Membantu Presiden menetapkan arah kebijakan Polri dan memberikan pertimbangan pengangkatan atau pemberhentian Kapolri' },
      { key: 'C', text: 'Menjatuhkan vonis pidana penjara di pengadilan negeri' },
      { key: 'D', text: 'Menggantikan fungsi penyelidikan reserse kriminal di tingkat polres' },
      { key: 'E', text: 'Menerbitkan surat izin mengemudi dan surat keterangan catatan kepolisian' },
    ],
    correctOption: 'B',
    explanation:
      'Pasal 37 dan 38 UU No. 2 Tahun 2002 menetapkan tugas Kompolnas untuk membantu Presiden merumuskan arah kebijakan Polri serta memberi pertimbangan kepada Presiden dalam pengangkatan dan pemberhentian Kapolri, sekaligus menerima saran/keluhan masyarakat terkait kinerja kepolisian.',
    referenceNote: 'Pasal 37–38 UU No. 2 Tahun 2002',
  },
  {
    id: 'pu-10',
    category: 'PU_POLRI',
    subtopic: 'Hukum Acara Pidana · Penyelidikan vs Penyidikan',
    prompt:
      'Perbedaan mendasar antara penyelidikan dan penyidikan menurut Kitab Undang-Undang Hukum Acara Pidana (KUHAP) terletak pada tujuannya, yaitu...',
    options: [
      { key: 'A', text: 'Penyelidikan mencari dan menentukan ada tidaknya peristiwa pidana, sedangkan penyidikan mencari bukti guna membuat terang tindak pidana serta menemukan tersangkanya' },
      { key: 'B', text: 'Penyelidikan dilakukan oleh jaksa penuntut umum, sedangkan penyidikan dilakukan oleh hakim' },
      { key: 'C', text: 'Penyelidikan hanya untuk perkara perdata, sedangkan penyidikan untuk perkara tata usaha negara' },
      { key: 'D', text: 'Penyelidikan langsung menjatuhkan putusan hukuman, sedangkan penyidikan mengeksekusi denda' },
      { key: 'E', text: 'Keduanya merupakan istilah yang sama persis tanpa perbedaan tahap' },
    ],
    correctOption: 'A',
    explanation:
      'Pasal 1 angka 2 dan angka 5 KUHAP membedakan penyelidikan (tahap awal menentukan apakah suatu peristiwa merupakan tindak pidana) dan penyidikan (serangkaian tindakan mengumpulkan alat bukti untuk membuat terang tindak pidana dan menetapkan tersangka).',
    referenceNote: 'Pasal 1 angka 2 & 5 KUHAP',
  },
  {
    id: 'pu-11',
    category: 'PU_POLRI',
    subtopic: 'Hukum Acara Pidana · Batas Waktu Penangkapan',
    prompt:
      'Dalam penanganan tindak pidana umum sesuai Pasal 19 ayat (1) KUHAP, batas waktu maksimal penangkapan yang dapat dilakukan oleh penyidik sebelum harus diputuskan ditahan atau dilepaskan adalah...',
    options: [
      { key: 'A', text: '12 jam' },
      { key: 'B', text: '1 × 24 jam (satu hari)' },
      { key: 'C', text: '3 × 24 jam' },
      { key: 'D', text: '7 hari kerja' },
      { key: 'E', text: '20 hari' },
    ],
    correctOption: 'B',
    explanation:
      'Pasal 19 ayat (1) KUHAP menetapkan bahwa penangkapan hanya dapat dilakukan paling lama satu hari (1 × 24 jam). Untuk kasus khusus seperti terorisme atau narkotika diatur ketentuan tersendiri dalam undang-undang khusus.',
    referenceNote: 'Pasal 19 ayat (1) KUHAP',
  },
  {
    id: 'pu-12',
    category: 'PU_POLRI',
    subtopic: 'Hukum Acara Pidana · Alat Bukti Sah',
    prompt:
      'Pasal 184 KUHAP merinci lima jenis alat bukti yang sah di persidangan pidana. Manakah kelompok berikut yang seluruhnya termasuk alat bukti sah menurut Pasal 184 KUHAP?',
    options: [
      { key: 'A', text: 'Keterangan saksi, keterangan ahli, surat, petunjuk, dan keterangan terdakwa' },
      { key: 'B', text: 'Opini media massa, desas-desus warga, surat, dan sumpah pengacara' },
      { key: 'C', text: 'Keterangan saksi, petunjuk, dan hasil jajak pendapat publik' },
      { key: 'D', text: 'Pengakuan lisan di luar sidang tanpa berita acara, surat, dan asumsi penyidik' },
      { key: 'E', text: 'Keterangan saksi mahkota saja tanpa bukti pendukung lain' },
    ],
    correctOption: 'A',
    explanation:
      'Pasal 184 ayat (1) KUHAP menetapkan 5 alat bukti sah secara limitatif: (1) keterangan saksi, (2) keterangan ahli, (3) surat, (4) petunjuk, dan (5) keterangan terdakwa.',
    referenceNote: 'Pasal 184 KUHAP',
  },
  {
    id: 'pu-13',
    category: 'PU_POLRI',
    subtopic: 'Struktur Kewilayahan Polri',
    prompt:
      'Tingkatan kesatuan kewilayahan Polri yang menyelenggarakan tugas kepolisian di tingkat kabupaten atau kota disebut...',
    options: [
      { key: 'A', text: 'Mabes Polri' },
      { key: 'B', text: 'Polda (Kepolisian Daerah)' },
      { key: 'C', text: 'Polres / Polresta (Kepolisian Resor)' },
      { key: 'D', text: 'Polsek (Kepolisian Sektor)' },
      { key: 'E', text: 'Babhinkamtibmas' },
    ],
    correctOption: 'C',
    explanation:
      'Hierarki kewilayahan Polri dari pusat ke daerah meliputi: Mabes Polri (tingkat nasional), Polda (tingkat provinsi), Polres/Polresta/Polrestabes (tingkat kabupaten/kota), dan Polsek (tingkat kecamatan).',
    referenceNote: 'Struktur Organisasi Kewilayahan Polri',
  },
  {
    id: 'pu-14',
    category: 'PU_POLRI',
    subtopic: 'Fungsi Operasional · Lalu Lintas',
    prompt:
      'Undang-Undang Nomor 22 Tahun 2009 tentang Lalu Lintas dan Angkutan Jalan menugaskan Polri dalam fungsi Registrasi dan Identifikasi Kendaraan Bermotor serta Pengemudi, yang salah satu produk dokumennya adalah...',
    options: [
      { key: 'A', text: 'Akta pendirian perusahaan angkutan' },
      { key: 'B', text: 'SIM, STNK, dan BPKB' },
      { key: 'C', text: 'Sertifikat layak terbang pesawat sipil' },
      { key: 'D', text: 'Izin mendirikan bangunan terminal' },
      { key: 'E', text: 'Paspor lintas batas antarnegara' },
    ],
    correctOption: 'B',
    explanation:
      'Berdasarkan UU No. 22 Tahun 2009, Polri berwenang menyelenggarakan regident kendaraan bermotor (STNK, BPKB, TNKB) serta pengujian dan penerbitan Surat Izin Mengemudi (SIM).',
    referenceNote: 'UU No. 22 Tahun 2009 tentang LLAJ',
  },
  {
    id: 'pu-15',
    category: 'PU_POLRI',
    subtopic: 'Kepolisian Perairan & Udara',
    prompt:
      'Satuan kerja di bawah Badan Pemelihara Keamanan (Baharkam) Polri yang bertugas menjaga keamanan dan penegakan hukum di wilayah perairan Nusantara dan ruang udara adalah...',
    options: [
      { key: 'A', text: 'Korps Sabhara' },
      { key: 'B', text: 'Korps Brimob' },
      { key: 'C', text: 'Korpolairud (Korps Kepolisian Perairan dan Udara)' },
      { key: 'D', text: 'Divisi Propam' },
      { key: 'E', text: 'Densus 88 Antiteror' },
    ],
    correctOption: 'C',
    explanation:
      'Korpolairud Baharkam Polri menjalankan fungsi kepolisian perairan dan udara untuk patroli, pencarian dan pertolongan (SAR), serta penindakan kejahatan di perairan teritorial dan udara.',
    referenceNote: 'Organisasi Baharkam Polri',
  },
  {
    id: 'pu-16',
    category: 'PU_POLRI',
    subtopic: 'Pengawasan Internal · Propam',
    prompt:
      'Unsur pengawas dan pembantu pimpinan pada Mabes Polri yang bertugas membina dan menyelenggarakan fungsi pertanggungjawaban profesi, pengamanan internal, serta penegakan disiplin dan kode etik anggota Polri adalah...',
    options: [
      { key: 'A', text: 'Divisi Humas' },
      { key: 'B', text: 'Divisi Profesi dan Pengamanan (Divpropam)' },
      { key: 'C', text: 'Bareskrim Polri' },
      { key: 'D', text: 'Baintelkam Polri' },
      { key: 'E', text: 'Lemdiklat Polri' },
    ],
    correctOption: 'B',
    explanation:
      'Divisi Propam Polri bertanggung jawab atas pengamanan internal (Paminal), penegakan disiplin dan tata tertib (Provos), serta pemeriksaan pelanggaran Kode Etik Profesi Polri (Wabprof).',
    referenceNote: 'Struktur Mabes Polri — Divpropam',
  },
  {
    id: 'pu-17',
    category: 'PU_POLRI',
    subtopic: 'Pemolisian Masyarakat · Bhabinkamtibmas',
    prompt:
      'Anggota Polri yang ditugaskan sebagai pembina keamanan dan ketertiban masyarakat di tingkat desa atau kelurahan dengan pendekatan kemitraan disebut...',
    options: [
      { key: 'A', text: 'Bhabinkamtibmas' },
      { key: 'B', text: 'Inafis' },
      { key: 'C', text: 'Puslabfor' },
      { key: 'D', text: 'Kapolsek' },
      { key: 'E', text: 'Dittahti' },
    ],
    correctOption: 'A',
    explanation:
      'Bhabinkamtibmas (Bhayangkara Pembina Keamanan dan Ketertiban Masyarakat) bertugas melakukan sambang desa/kelurahan, problem solving konflik warga, serta deteksi dini gangguan kamtibmas di tingkat akar rumput.',
    referenceNote: 'Perpol Pemolisian Masyarakat (Polmas)',
  },
  {
    id: 'pu-18',
    category: 'PU_POLRI',
    subtopic: 'Identifikasi Forensik · Inafis & Puslabfor',
    prompt:
      'Unit teknis di bawah Bareskrim Polri yang berfungsi melakukan identifikasi sidik jari, fotografi forensik, serta olah tempat kejadian perkara secara ilmiah adalah...',
    options: [
      { key: 'A', text: 'Pusat Inafis (Indonesia Automatic Fingerprint Identification System)' },
      { key: 'B', text: 'Biro SDM Polri' },
      { key: 'C', text: 'Slog Polri' },
      { key: 'D', text: 'Korlantas Polri' },
      { key: 'E', text: 'Sops Polri' },
    ],
    correctOption: 'A',
    explanation:
      'Pusat Inafis Bareskrim Polri menangani identifikasi biometrik sidik jari, pengenalan wajah, dan dokumentasi ilmiah TKP untuk mendukung pembuktian ilmiah (scientific crime investigation).',
    referenceNote: 'Scientific Crime Investigation — Bareskrim Polri',
  },
  {
    id: 'pu-19',
    category: 'PU_POLRI',
    subtopic: 'Asas Hukum Pidana · Praduga Tak Bersalah',
    prompt:
      'Prinsip hukum yang mewajibkan setiap orang yang disangka, ditangkap, ditahan, atau dituntut di muka pengadilan dianggap belum bersalah sebelum adanya putusan pengadilan yang berkekuatan hukum tetap disebut...',
    options: [
      { key: 'A', text: 'Asas retroaktif' },
      { key: 'B', text: 'Asas praduga tak bersalah (presumption of innocence)' },
      { key: 'C', text: 'Asas ne bis in idem' },
      { key: 'D', text: 'Asas lex specialis derogat legi generali' },
      { key: 'E', text: 'Asas oportunitas mutlak' },
    ],
    correctOption: 'B',
    explanation:
      'Asas praduga tak bersalah tercantum dalam Penjelasan Umum KUHAP butir 3c dan UU Kekuasaan Kehakiman, yang menjamin hak asasi tersangka/terdakwa hingga hakim menjatuhkan putusan final (inkracht).',
    referenceNote: 'Penjelasan Umum KUHAP & UU Kekuasaan Kehakiman',
  },
  {
    id: 'pu-20',
    category: 'PU_POLRI',
    subtopic: 'Keadilan Restoratif (Restorative Justice)',
    prompt:
      'Pendekatan penyelesaian tindak pidana ringan atau perkara tertentu dengan melibatkan pelaku, korban, keluarga, dan tokoh masyarakat untuk mencari pemulihan keadaan semula serta perdamaian tanpa mengabaikan kepastian hukum dikenal sebagai...',
    options: [
      { key: 'A', text: 'Pembalasan retributif' },
      { key: 'B', text: 'Keadilan restoratif (restorative justice)' },
      { key: 'C', text: 'Eksekusi cepat sepihak' },
      { key: 'D', text: 'Penghentian perkara tanpa syarat' },
      { key: 'E', text: 'Arbitrase perdagangan internasional' },
    ],
    correctOption: 'B',
    explanation:
      'Peraturan Kepolisian No. 8 Tahun 2021 mengatur penanganan tindak pidana berdasarkan Keadilan Restoratif yang menekankan pemulihan hubungan dan kerugian korban apabila syarat materiil dan formil terpenuhi (bukan kejahatan berat/berulang).',
    referenceNote: 'Perpol No. 8 Tahun 2021 tentang Keadilan Restoratif',
  },
  {
    id: 'pu-21',
    category: 'PU_POLRI',
    subtopic: 'UU Informasi dan Transaksi Elektronik',
    prompt:
      'Dalam penanganan kejahatan siber di Indonesia, alat bukti berupa informasi elektronik dan/atau dokumen elektronik serta hasil cetaknya diakui sebagai alat bukti hukum yang sah berdasarkan...',
    options: [
      { key: 'A', text: 'UU Nomor 11 Tahun 2008 tentang ITE beserta perubahannya' },
      { key: 'B', text: 'UU Nomor 5 Tahun 1960 tentang Pokok Agraria' },
      { key: 'C', text: 'UU Nomor 1 Tahun 1974 tentang Perkawinan' },
      { key: 'D', text: 'UU Nomor 13 Tahun 2003 tentang Ketenagakerjaan' },
      { key: 'E', text: 'UU Nomor 28 Tahun 2014 tentang Hak Cipta saja' },
    ],
    correctOption: 'A',
    explanation:
      'Pasal 5 UU ITE memperluas jenis alat bukti hukum acara yang berlaku di Indonesia dengan mengakui informasi elektronik dan dokumen elektronik (dengan syarat keutuhan sistem elektronik yang andal) sebagai alat bukti yang sah.',
    referenceNote: 'Pasal 5 UU ITE',
  },
  {
    id: 'pu-22',
    category: 'PU_POLRI',
    subtopic: 'Pemberantasan Narkotika',
    prompt:
      'Menurut UU No. 35 Tahun 2009 tentang Narkotika, pengguna narkotika yang terbukti secara hukum sebagai korban penyalahgunaan atau pecandu wajib diarahkan negara untuk menjalani...',
    options: [
      { key: 'A', text: 'Pembuangan kewarganegaraan' },
      { key: 'B', text: 'Rehabilitasi medis dan rehabilitasi sosial' },
      { key: 'C', text: 'Pemberian izin edar terbatas' },
      { key: 'D', text: 'Kerja paksa seumur hidup tanpa sidang' },
      { key: 'E', text: 'Pembebasan pajak penghasilan' },
    ],
    correctOption: 'B',
    explanation:
      'Pasal 54 UU No. 35 Tahun 2009 menegaskan bahwa pecandu narkotika dan korban penyalahgunaan narkotika wajib menjalani rehabilitasi medis dan rehabilitasi sosial, berbeda dari pengedar atau bandar yang dikenai sanksi pidana berat.',
    referenceNote: 'Pasal 54 UU No. 35 Tahun 2009',
  },
  {
    id: 'pu-23',
    category: 'PU_POLRI',
    subtopic: 'Kepangkatan Polri',
    prompt:
      'Dalam sistem kepangkatan Polri, urutan pangkat Perwira Pertama (Pama) dari yang terendah hingga tertinggi adalah...',
    options: [
      { key: 'A', text: 'Bripda – Briptu – Brigpol' },
      { key: 'B', text: 'Ipda – Iptu – AKP' },
      { key: 'C', text: 'Kompol – AKBP – Kombes Pol' },
      { key: 'D', text: 'Brigjen – Irjen – Komjen' },
      { key: 'E', text: 'Aipda – Aiptu – Ipda' },
    ],
    correctOption: 'B',
    explanation:
      'Golongan Perwira Pertama Polri terdiri dari Inspektur Polisi Dua (Ipda), Inspektur Polisi Satu (Iptu), dan Ajun Komisaris Polisi (AKP). Di atasnya adalah Perwira Menengah (Kompol, AKBP, Kombes Pol) dan Perwira Tinggi (Brigjen, Irjen, Komjen, Jenderal).',
    referenceNote: 'PP tentang Peraturan Gaji & Kepangkatan Anggota Polri',
  },
  {
    id: 'pu-24',
    category: 'PU_POLRI',
    subtopic: 'Batas Usia Pensiun Anggota Polri',
    prompt:
      'Menurut Pasal 30 ayat (2) UU No. 2 Tahun 2002 tentang Kepolisian Negara RI, batas usia pensiun maksimum umum bagi anggota Polri adalah...',
    options: [
      { key: 'A', text: '55 tahun (dapat diperpanjang sampai 58 tahun bagi keahlian khusus)' },
      { key: 'B', text: '58 tahun (dan dapat dipertahankan sampai 60 tahun bagi pejabat yang memiliki keahlian khusus dan sangat dibutuhkan)' },
      { key: 'C', text: '62 tahun untuk seluruh golongan pangkat' },
      { key: 'D', text: '65 tahun untuk bintara dan tamtama' },
      { key: 'E', text: '50 tahun tanpa pengecualian' },
    ],
    correctOption: 'B',
    explanation:
      'Pasal 30 ayat (2) UU No. 2 Tahun 2002 mengatur usia pensiun maksimum anggota Polri adalah 58 tahun dan bagi anggota yang memiliki keahlian khusus serta sangat dibutuhkan dalam tugas kepolisian dapat dipertahankan sampai dengan 60 tahun.',
    referenceNote: 'Pasal 30 ayat (2) UU No. 2 Tahun 2002',
  },
  {
    id: 'pu-25',
    category: 'PU_POLRI',
    subtopic: 'Kerja Sama Kepolisian Internasional · Interpol',
    prompt:
      'Pemberitahuan internasional yang dikeluarkan oleh Interpol atas permintaan negara anggota untuk mencari dan menangkap sementara buronan pelaku kejahatan lintas negara guna keperluan ekstradisi dikenal sebagai...',
    options: [
      { key: 'A', text: 'Green Notice' },
      { key: 'B', text: 'Yellow Notice' },
      { key: 'C', text: 'Red Notice' },
      { key: 'D', text: 'Blue Notice' },
      { key: 'E', text: 'Black Notice' },
    ],
    correctOption: 'C',
    explanation:
      'Interpol Red Notice adalah permintaan kepada aparat penegak hukum seluruh dunia untuk melacak dan menahan sementara buronan yang dicari untuk penuntutan atau menjalani hukuman. Yellow Notice untuk orang hilang, Black Notice untuk jenazah tak dikenal.',
    referenceNote: 'Divhubinter Polri — NCB Interpol Indonesia',
  },
  {
    id: 'pu-26',
    category: 'PU_POLRI',
    subtopic: 'Lembaga Negara · Kekuasaan Kehakiman',
    prompt:
      'Lembaga independen yang dibentuk berdasarkan Pasal 24B UUD NRI Tahun 1945 yang berwenang mengusulkan pengangkatan hakim agung serta menjaga dan menegakkan kehormatan, keluhuran martabat, dan perilaku hakim adalah...',
    options: [
      { key: 'A', text: 'Ombudsman Republik Indonesia' },
      { key: 'B', text: 'Komisi Yudisial' },
      { key: 'C', text: 'Komisi Nasional Hak Asasi Manusia' },
      { key: 'D', text: 'Kejaksaan Agung' },
      { key: 'E', text: 'Dewan Kehormatan Penyelenggara Pemilu' },
    ],
    correctOption: 'B',
    explanation:
      'Pasal 24B ayat (1) UUD NRI 1945 menetapkan Komisi Yudisial bersifat mandiri, berwenang mengusulkan pengangkatan hakim agung, dan menjaga kehormatan serta perilaku hakim.',
    referenceNote: 'Pasal 24B UUD NRI 1945',
  },
  {
    id: 'pu-27',
    category: 'PU_POLRI',
    subtopic: 'Geografi Indonesia · Wilayah Waktu & Alur Laut',
    prompt:
      'Sebagai negara kepulauan strategis, Indonesia memiliki tiga Alur Laut Kepulauan Indonesia (ALKI) yang dibuka untuk lintas damai pelayaran internasional. Manakah jalur laut berikut yang termasuk bagian dari ALKI I?',
    options: [
      { key: 'A', text: 'Selat Sunda, Selat Karimata, dan Laut Natuna' },
      { key: 'B', text: 'Selat Lombok, Selat Makassar, dan Laut Sulawesi' },
      { key: 'C', text: 'Laut Banda, Laut Maluku, dan Samudra Pasifik' },
      { key: 'D', text: 'Laut Timor dan Selat Torres' },
      { key: 'E', text: 'Selat Bali dan Laut Arafura' },
    ],
    correctOption: 'A',
    explanation:
      'ALKI I menghubungkan Samudra Hindia dan Laut Cina Selatan melalui Selat Sunda, Laut Jawa bagian barat, Selat Karimata, dan Laut Natuna. ALKI II melalui Selat Lombok–Selat Makassar–Laut Sulawesi. ALKI III melalui perairan Indonesia timur.',
    referenceNote: 'PP No. 37 Tahun 2002 tentang Hak & Kewajiban Kapal Asing pada ALKI',
  },
  {
    id: 'pu-28',
    category: 'PU_POLRI',
    subtopic: 'Sistem Pertahanan & Keamanan Rakyat Semesta',
    prompt:
      'Dalam Pasal 30 ayat (2) UUD NRI Tahun 1945, sistem pertahanan dan keamanan rakyat semesta (Sishankamrata) menempatkan TNI dan Polri sebagai kekuatan utama, sedangkan rakyat berperan sebagai...',
    options: [
      { key: 'A', text: 'Pengamat netral di luar sistem' },
      { key: 'B', text: 'Kekuatan pendukung' },
      { key: 'C', text: 'Satu-satunya kekuatan tempur garis depan' },
      { key: 'D', text: 'Otoritas penentu kebijakan luar negeri' },
      { key: 'E', text: 'Lembaga pengadil militer' },
    ],
    correctOption: 'B',
    explanation:
      'Pasal 30 ayat (2) UUD NRI 1945 menyatakan usaha pertahanan dan keamanan negara dilaksanakan melalui sistem pertahanan dan keamanan rakyat semesta oleh TNI dan Polri sebagai kekuatan utama, dan rakyat sebagai kekuatan pendukung.',
    referenceNote: 'Pasal 30 ayat (2) UUD NRI 1945',
  },
  {
    id: 'pu-29',
    category: 'PU_POLRI',
    subtopic: 'Pengetahuan Internasional · ASEAN',
    prompt:
      'Piagam ASEAN (ASEAN Charter) menjadi dasar hukum organisasi kawasan Asia Tenggara dengan tiga pilar utama komunitas ASEAN, yaitu...',
    options: [
      { key: 'A', text: 'Politik-Keamanan, Ekonomi, dan Sosial-Budaya' },
      { key: 'B', text: 'Militer Tunggal, Mata Uang Tunggal, dan Parlemen Tunggal' },
      { key: 'C', text: 'Pertambangan, Pariwisata, dan Perikanan' },
      { key: 'D', text: 'Kepolisian Federal, Bea Cukai, dan Pendidikan Tinggi' },
      { key: 'E', text: 'Energi Nuklir, Antariksa, dan Maritim' },
    ],
    correctOption: 'A',
    explanation:
      'Masyarakat ASEAN bertumpu pada tiga pilar utama: ASEAN Political-Security Community (APSC), ASEAN Economic Community (AEC), dan ASEAN Socio-Cultural Community (ASCC).',
    referenceNote: 'ASEAN Charter & Deklarasi Bali Concord II',
  },
  {
    id: 'pu-30',
    category: 'PU_POLRI',
    subtopic: 'Pengetahuan Internasional · Perserikatan Bangsa-Bangsa',
    prompt:
      'Dalam misi pemeliharaan perdamaian Perserikatan Bangsa-Bangsa (UN Peacekeeping Operations), Indonesia tidak hanya mengirim pasukan militer TNI, tetapi juga mengirimkan satuan polisi terlatih dari Polri yang disebut...',
    options: [
      { key: 'A', text: 'Formed Police Unit (FPU) Garuda Bhayangkara' },
      { key: 'B', text: 'Korps Penjaga Pantai ASEAN' },
      { key: 'C', text: 'Pasukan Pengaman Presiden Dunia' },
      { key: 'D', text: 'Detasemen Khusus Ekonomi PBB' },
      { key: 'E', text: 'Satgas Bea Cukai Internasional' },
    ],
    correctOption: 'A',
    explanation:
      'Satgas FPU (Formed Police Unit) Garuda Bhayangkara merupakan kontingen kepolisian RI yang secara rutin ditugaskan di bawah bendera PBB (seperti di Darfur Sudan dan Bangui Afrika Tengah) untuk menjaga keamanan sipil dan pelatihan polisi lokal.',
    referenceNote: 'Kontribusi Polri pada Misi Perdamaian PBB',
  },
  {
    id: 'pu-31',
    category: 'PU_POLRI',
    subtopic: 'Ilmu Pengetahuan Alam · Atmosfer & Iklim',
    prompt:
      'Lapisan atmosfer bumi yang paling dekat dengan permukaan bumi tempat berlangsungnya hampir seluruh fenomena cuaca seperti hujan, angin, dan pembentukan awan adalah...',
    options: [
      { key: 'A', text: 'Stratosfer' },
      { key: 'B', text: 'Troposfer' },
      { key: 'C', text: 'Mesosfer' },
      { key: 'D', text: 'Termosfer' },
      { key: 'E', text: 'Eksosfer' },
    ],
    correctOption: 'B',
    explanation:
      'Urutan lapisan atmosfer dari bawah ke atas adalah Troposfer (fenomena cuaca, 0–12 km), Stratosfer (lapisan ozon), Mesosfer (membakar meteor), Termosfer/Ionosfer (pantulan gelombang radio & aurora), dan Eksosfer.',
    referenceNote: 'Pengetahuan Umum Geosains',
  },
  {
    id: 'pu-32',
    category: 'PU_POLRI',
    subtopic: 'Sejarah Nasional · Tokoh Pahlawan Polisi',
    prompt:
      'Komisaris Jenderal Polisi (Purn.) Dr. H. Moehammad Jasin ditetapkan sebagai Pahlawan Nasional Indonesia atas jasanya pada masa revolusi kemerdekaan dalam memimpin kesatuan...',
    options: [
      { key: 'A', text: 'Polisi Istimewa (cikal bakal Korps Brimob Polri) di Surabaya' },
      { key: 'B', text: 'Pasukan Udara Angkatan Laut di Sabang' },
      { key: 'C', text: 'Barisan Pelajar Bandung Lautan Api' },
      { key: 'D', text: 'Laskar Tani Sumatra Timur' },
      { key: 'E', text: 'Pengadilan Militer Jakarta' },
    ],
    correctOption: 'A',
    explanation:
      'M. Jasin memproklamasikan Polisi Istimewa sebagai Polisi Republik Indonesia pada 21 Agustus 1945 di Surabaya dan memimpin perjuangan bersenjata mempertahankan kemerdekaan, sehingga dikenal sebagai Bapak Brimob Polri.',
    referenceNote: 'Sejarah Korps Brimob & Pahlawan Nasional',
  },
  {
    id: 'pu-33',
    category: 'PU_POLRI',
    subtopic: 'Hukum Pidana · Perbedaan Pidana dan Perdata',
    prompt:
      'Manakah ciri yang membedakan perkara hukum pidana dengan perkara hukum perdata di Indonesia?',
    options: [
      { key: 'A', text: 'Hukum pidana menyangkut kepentingan umum/negara dengan inisiatif penuntutan oleh negara melalui jaksa, sedangkan perdata menyangkut kepentingan individu atas dasar gugatan penggugat' },
      { key: 'B', text: 'Hukum pidana hanya berlaku untuk badan usaha, sedangkan perdata khusus untuk aparatur sipil' },
      { key: 'C', text: 'Hukum pidana tidak mengenal putusan hakim, sedangkan perdata diputus oleh polisi' },
      { key: 'D', text: 'Hukum pidana selalu diselesaikan tanpa bukti tertulis, sedangkan perdata melarang saksi' },
      { key: 'E', text: 'Hukum perdata menjatuhkan sanksi penjara maksimal 20 tahun' },
    ],
    correctOption: 'A',
    explanation:
      'Dalam perkara pidana, negara bertindak aktif menjaga ketertiban umum melalui penyidik (Polri) dan penuntut umum (Jaksa). Dalam perkara perdata (seperti wanprestasi atau sengketa kontrak), proses pengadilan bergantung pada gugatan pihak yang dirugikan.',
    referenceNote: 'Pengantar Ilmu Hukum Indonesia',
  },
  {
    id: 'pu-34',
    category: 'PU_POLRI',
    subtopic: 'Penanggulangan Terorisme',
    prompt:
      'Badan Nasional Penanggulangan Terorisme (BNPT) bekerja sama dengan Polri dalam strategi penanggulangan terorisme yang memadukan pendekatan penegakan hukum (hard approach) dan pencegahan melalui...',
    options: [
      { key: 'A', text: 'Penutupan seluruh akses pendidikan tinggi' },
      { key: 'B', text: 'Kontra-radikalisasi dan deradikalisasi (soft approach)' },
      { key: 'C', text: 'Pemberian amnesti otomatis bagi pelaku peledakan' },
      { key: 'D', text: 'Penghapusan peran tokoh agama lokal' },
      { key: 'E', text: 'Privatisasi penjagaan perbatasan darat' },
    ],
    correctOption: 'B',
    explanation:
      'UU No. 5 Tahun 2018 tentang Pemberantasan Tindak Pidana Terorisme menekankan sinergi penindakan hukum bersama upaya pencegahan berupa kesiapsiagaan nasional, kontra-radikalisasi (bagi masyarakat umum/rentan), dan deradikalisasi (bagi napi/mantan napi terorisme).',
    referenceNote: 'UU No. 5 Tahun 2018',
  },
  {
    id: 'pu-35',
    category: 'PU_POLRI',
    subtopic: 'Tindak Pidana Perdagangan Orang (TPPO)',
    prompt:
      'Salah satu fokus kejahatan lintas negara yang ditangani oleh satuan tugas Polri bersama kementerian terkait adalah TPPO (Tindak Pidana Perdagangan Orang). Unsur utama yang mengategorikan suatu perekrutan tenaga kerja sebagai TPPO adalah...',
    options: [
      { key: 'A', text: 'Adanya kontrak kerja sah dengan upah sesuai standar provinsi' },
      { key: 'B', text: 'Adanya proses perekrutan/pemindahan disertai cara penipuan, pemaksaan, atau penyalahgunaan kekuasaan dengan tujuan eksploitasi' },
      { key: 'C', text: 'Pengurusan paspor resmi melalui kantor imigrasi' },
      { key: 'D', text: 'Pelatihan keterampilan bahasa sebelum keberangkatan' },
      { key: 'E', text: 'Pengiriman uang hasil kerja secara resmi lewat bank' },
    ],
    correctOption: 'B',
    explanation:
      'UU No. 21 Tahun 2007 tentang Pemberantasan TPPO mengidentifikasi tiga unsur utama: Proses (perekrutan, pengangkutan, penampungan), Cara (ancaman, kekerasan, penipuan, penyalahgunaan kekuasaan/jeratan utang), dan Tujuan (eksploitasi kerja paksa, seksual, atau organ).',
    referenceNote: 'UU No. 21 Tahun 2007 tentang TPPO',
  },
  {
    id: 'pu-36',
    category: 'PU_POLRI',
    subtopic: 'Ketahanan Bencana · BNPB & SAR Polri',
    prompt:
      'Dalam manajemen bencana nasional sesuai UU No. 24 Tahun 2007, fase tindakan yang dilakukan sebelum bencana terjadi untuk mengurangi dampak risiko seperti pemetaan wilayah rawan dan simulasi evakuasi disebut...',
    options: [
      { key: 'A', text: 'Tanggap darurat' },
      { key: 'B', text: 'Mitigasi bencana' },
      { key: 'C', text: 'Rekonstruksi pascabencana' },
      { key: 'D', text: 'Rehabilitasi infrastruktur' },
      { key: 'E', text: 'Evakuasi akhir' },
    ],
    correctOption: 'B',
    explanation:
      'Siklus penanggulangan bencana terbagi menjadi prabencana (mitigasi dan kesiapsiagaan), saat bencana (tanggap darurat), dan pascabencana (rehabilitasi dan rekonstruksi).',
    referenceNote: 'UU No. 24 Tahun 2007 tentang Penanggulangan Bencana',
  },
  {
    id: 'pu-37',
    category: 'PU_POLRI',
    subtopic: 'Ekonomi & Keuangan Negara · Inflasi',
    prompt:
      'Kenaikan harga barang dan jasa secara umum dan terus-menerus dalam jangka waktu tertentu yang dapat menurunkan daya beli masyarakat disebut...',
    options: [
      { key: 'A', text: 'Deflasi' },
      { key: 'B', text: 'Inflasi' },
      { key: 'C', text: 'Revaluasi' },
      { key: 'D', text: 'Surplus neraca' },
      { key: 'E', text: 'Amortisasi' },
    ],
    correctOption: 'B',
    explanation:
      'Inflasi adalah kecenderungan naiknya harga secara umum dan berkelanjutan, sedangkan deflasi adalah penurunan tingkat harga umum.',
    referenceNote: 'Pengetahuan Umum Ekonomi Makro',
  },
  {
    id: 'pu-38',
    category: 'PU_POLRI',
    subtopic: 'Teknologi Keamanan Siber · Phishing',
    prompt:
      'Modus kejahatan siber berupa pengiriman tautan atau pesan palsu yang menyerupai instansi resmi atau bank untuk mencuri kata sandi, kode OTP, dan data perbankan korban dikenal sebagai...',
    options: [
      { key: 'A', text: 'Phishing' },
      { key: 'B', text: 'Enkripsi' },
      { key: 'C', text: 'Firewall' },
      { key: 'D', text: 'Backup awan' },
      { key: 'E', text: 'Kompilasi kode' },
    ],
    correctOption: 'A',
    explanation:
      'Phishing adalah teknik rekayasa sosial (social engineering) untuk memancing korban menyerahkan kredensial sensitif (PIN, OTP, password) lewat situs atau aplikasi tiruan.',
    referenceNote: 'Literasi Keamanan Siber & Patroli Siber Polri',
  },
  {
    id: 'pu-39',
    category: 'PU_POLRI',
    subtopic: 'Layanan Publik Polri · SKCK & SPKT',
    prompt:
      'Unit pelayanan terpadu di tingkat Mabes, Polda, Polres, hingga Polsek yang menjadi pintu pertama penerimaan laporan serta pengaduan masyarakat selama 24 jam disebut...',
    options: [
      { key: 'A', text: 'SPKT (Sentra Pelayanan Kepolisian Terpadu)' },
      { key: 'B', text: 'Biro Logistik' },
      { key: 'C', text: 'Puskeu (Pusat Keuangan)' },
      { key: 'D', text: 'Bidkum (Bidang Hukum)' },
      { key: 'E', text: 'Lemdiklat' },
    ],
    correctOption: 'A',
    explanation:
      'SPKT bertugas memberikan pelayanan kepolisian secara terpadu kepada masyarakat dalam bentuk penerimaan dan penanganan pertama laporan/pengaduan, pelayanan bantuan/pertolongan kepolisian, termasuk layanan panggilan darurat 110.',
    referenceNote: 'Perpol Struktur Pelayanan SPKT & Call Center 110',
  },
  {
    id: 'pu-40',
    category: 'PU_POLRI',
    subtopic: 'Pengetahuan Umum · Geografi Dunia & Selat Strategis',
    prompt:
      'Selat sempit yang terletak di antara Semenanjung Malaya dan Pulau Sumatra serta menjadi salah satu jalur pelayaran tersibuk di dunia adalah...',
    options: [
      { key: 'A', text: 'Selat Gibraltar' },
      { key: 'B', text: 'Selat Malaka' },
      { key: 'C', text: 'Selat Hormuz' },
      { key: 'D', text: 'Selat Bosporus' },
      { key: 'E', text: 'Selat Bering' },
    ],
    correctOption: 'B',
    explanation:
      'Selat Malaka memisahkan Pulau Sumatra (Indonesia) dan Semenanjung Malaya (Malaysia/Singapura) dan menjadi jalur vital perdagangan antara Samudra Hindia dan Laut Cina Selatan.',
    referenceNote: 'Geografi Regional Asia Tenggara',
  },
  {
    id: 'pu-41',
    category: 'PU_POLRI',
    subtopic: 'Hukum Perlindungan Anak',
    prompt:
      'Dalam sistem peradilan pidana anak menurut UU No. 11 Tahun 2012, pengalihan penyelesaian perkara anak dari proses peradilan pidana ke proses di luar peradilan pidana disebut...',
    options: [
      { key: 'A', text: 'Diversi' },
      { key: 'B', text: 'Ekstradisi' },
      { key: 'C', text: 'Kassasi' },
      { key: 'D', text: 'Grasi' },
      { key: 'E', text: 'Peninjauan kembali' },
    ],
    correctOption: 'A',
    explanation:
      'Pasal 1 angka 7 UU No. 11 Tahun 2012 tentang Sistem Peradilan Pidana Anak mendefinisikan diversi sebagai pengalihan penyelesaian perkara Anak dari proses peradilan pidana ke proses di luar peradilan pidana guna mengutamakan kepentingan terbaik bagi anak.',
    referenceNote: 'UU No. 11 Tahun 2012 tentang SPPA',
  },
  {
    id: 'pu-42',
    category: 'PU_POLRI',
    subtopic: 'Pengetahuan Umum · Demografi & Ibu Kota Provinsi',
    prompt:
      'Sejalan dengan pemekaran wilayah di Papua pada tahun 2022, provinsi baru yang beribu kota di Merauke adalah...',
    options: [
      { key: 'A', text: 'Papua Tengah' },
      { key: 'B', text: 'Papua Pegunungan' },
      { key: 'C', text: 'Papua Selatan' },
      { key: 'D', text: 'Papua Barat Daya' },
      { key: 'E', text: 'Papua Barat' },
    ],
    correctOption: 'C',
    explanation:
      'Pemekaran Papua melahirkan empat DOB: Papua Selatan (ibu kota Merauke), Papua Tengah (Nabire), Papua Pegunungan (Wamena/Jayawijaya), dan Papua Barat Daya (Sorong).',
    referenceNote: 'UU Pembentukan Daerah Otonom Baru Papua 2022',
  },
  {
    id: 'pu-43',
    category: 'PU_POLRI',
    subtopic: 'Hak Asasi Manusia & Penggunaan Kekuatan Polri',
    prompt:
      'Berdasarkan Perkap No. 1 Tahun 2009 tentang Penggunaan Kekuatan dalam Tindakan Kepolisian, prinsip yang mensyaratkan bahwa tingkat kekuatan yang dipakai anggota Polri harus seimbang dengan ancaman yang dihadapi disebut prinsip...',
    options: [
      { key: 'A', text: 'Proporsionalitas' },
      { key: 'B', text: 'Eksklusivitas' },
      { key: 'C', text: 'Otomatisasi' },
      { key: 'D', text: 'Sentralisasi' },
      { key: 'E', text: 'Subjektivitas' },
    ],
    correctOption: 'A',
    explanation:
      'Perkap No. 1 Tahun 2009 memuat prinsip legalitas, nesesitas (kebutuhan mendesak), proporsionalitas (keseimbangan kekuatan dengan ancaman), kewajiban umum, preventif, dan masuk akal (reasonable).',
    referenceNote: 'Perkap No. 1 Tahun 2009',
  },
  {
    id: 'pu-44',
    category: 'PU_POLRI',
    subtopic: 'Pengetahuan Umum · Energi & Lingkungan',
    prompt:
      'Komitmen global untuk menurunkan emisi gas rumah kaca guna membatasi kenaikan suhu bumi di bawah 2°C (diupayakan 1,5°C) disepakati dalam perjanjian internasional...',
    options: [
      { key: 'A', text: 'Perjanjian Paris (Paris Agreement 2015)' },
      { key: 'B', text: 'Perjanjian Bretton Woods' },
      { key: 'C', text: 'Konvensi Jenewa 1949' },
      { key: 'D', text: 'Perjanjian Linggarjati' },
      { key: 'E', text: 'Deklarasi Bangkok 1967' },
    ],
    correctOption: 'A',
    explanation:
      'Paris Agreement (COP21, 2015) merupakan kesepakatan global di bawah UNFCCC untuk mitigasi perubahan iklim, adaptasi, serta transisi menuju energi rendah karbon.',
    referenceNote: 'Pengetahuan Umum Lingkungan Hidup Global',
  },
  {
    id: 'pu-45',
    category: 'PU_POLRI',
    subtopic: 'Kesehatan Masyarakat & Forensik Dasar',
    prompt:
      'Pemeriksaan jenazah secara ilmiah yang dilakukan oleh dokter ahli forensik atas permintaan resmi penyidik untuk mengetahui sebab kematian pada kasus pidana disebut...',
    options: [
      { key: 'A', text: 'Biopsi rutin' },
      { key: 'B', text: 'Autopsi forensik (bedah mayat kehakiman)' },
      { key: 'C', text: 'Vaksinasi massal' },
      { key: 'D', text: 'Kemoterapi' },
      { key: 'E', text: 'Hemodialisis' },
    ],
    correctOption: 'B',
    explanation:
      'Pasal 133–134 KUHAP mengatur permintaan keterangan ahli kedokteran kehakiman (Visum et Repertum dan bedah mayat/autopsi forensik) oleh penyidik guna membuat terang sebab kematian.',
    referenceNote: 'Pasal 133–134 KUHAP & Kedokteran Forensik',
  },
  {
    id: 'pu-46',
    category: 'PU_POLRI',
    subtopic: 'Etika Pelayanan · Presisi Polri',
    prompt:
      'Konsep transformasi Polri menuju Polri yang "Presisi" merupakan akronim dari tiga kata kunci utama, yaitu...',
    options: [
      { key: 'A', text: 'Profesional, Efisien, dan Sistematis' },
      { key: 'B', text: 'Prediktif, Responsibilitas, dan Transparansi Berkeadilan' },
      { key: 'C', text: 'Progresif, Sentralistik, dan Independen' },
      { key: 'D', text: 'Preventif, Represif, dan Selektif' },
      { key: 'E', text: 'Praktis, Ekonomis, dan Taktis' },
    ],
    correctOption: 'B',
    explanation:
      'Transformasi Polri Presisi menekankan pemolisian Prediktif (deteksi dini berbasis data), Responsibilitas (tanggung jawab cepat), dan Transparansi Berkeadilan.',
    referenceNote: 'Konsep Transformasi Polri Presisi',
  },
  {
    id: 'pu-47',
    category: 'PU_POLRI',
    subtopic: 'Tindak Pidana Pencucian Uang (TPPU)',
    prompt:
      'Lembaga independen di Indonesia yang bertugas mencegah dan memberantas tindak pidana pencucian uang serta menganalisis laporan transaksi keuangan mencurigakan sebelum diteruskan ke penyidik termasuk Polri adalah...',
    options: [
      { key: 'A', text: 'PPATK (Pusat Pelaporan dan Analisis Transaksi Keuangan)' },
      { key: 'B', text: 'Lembaga Sensor Film' },
      { key: 'C', text: 'Badan Meteorologi Klimatologi dan Geofisika' },
      { key: 'D', text: 'Badan Informasi Geospasial' },
      { key: 'E', text: 'Komisi Pengawas Persaingan Usaha' },
    ],
    correctOption: 'A',
    explanation:
      'Berdasarkan UU No. 8 Tahun 2010 tentang TPPU, PPATK berperan sebagai Financial Intelligence Unit (FIU) yang menerima laporan transaksi mencurigakan dan menyampaikan hasil analisisnya kepada penyidik (Polri, KPK, Kejaksaan).',
    referenceNote: 'UU No. 8 Tahun 2010 tentang Pencegahan & Pemberantasan TPPU',
  },
  {
    id: 'pu-48',
    category: 'PU_POLRI',
    subtopic: 'Pengetahuan Umum · Sejarah Perjuangan',
    prompt:
      'Peristiwa pertempuran rakyat dan kesatuan bersenjata Indonesia melawan pasukan sekutu di Surabaya pada 10 November 1945 dipicu oleh terbunuhnya perwira Inggris bernama...',
    options: [
      { key: 'A', text: 'Lord Mountbatten' },
      { key: 'B', text: 'Brigadir Jenderal A.W.S. Mallaby' },
      { key: 'C', text: 'Sir Philip Christison' },
      { key: 'D', text: 'Laksamana Maeda' },
      { key: 'E', text: 'Letnan Jenderal Ter Poorten' },
    ],
    correctOption: 'B',
    explanation:
      'Tewasnya Brigjen A.W.S. Mallaby pada 30 Oktober 1945 di Surabaya memicu ultimatum Inggris yang ditolak rakyat Surabaya, sehingga meletus pertempuran 10 November 1945 yang diperingati sebagai Hari Pahlawan.',
    referenceNote: 'Sejarah Nasional Indonesia — Pertempuran Surabaya',
  },
  {
    id: 'pu-49',
    category: 'PU_POLRI',
    subtopic: 'Lalu Lintas · Tilang Elektronik (ETLE)',
    prompt:
      'Penerapan sistem Electronic Traffic Law Enforcement (ETLE) oleh Korlantas Polri bertujuan utama untuk...',
    options: [
      { key: 'A', text: 'Menghapus seluruh rambu lalu lintas di jalan raya' },
      { key: 'B', text: 'Menindak pelanggaran lalu lintas secara objektif berbasis kamera pengawas guna menekan interaksi langsung dan potensi pungli' },
      { key: 'C', text: 'Menggantikan fungsi pengadilan negeri dalam perkara pidana berat' },
      { key: 'D', text: 'Membebaskan kendaraan pelat hitam dari kewajiban STNK' },
      { key: 'E', text: 'Melarang kendaraan roda dua melintas di jalan kabupaten' },
    ],
    correctOption: 'B',
    explanation:
      'ETLE memanfaatkan kamera sensor beresolusi tinggi untuk mendeteksi pelanggaran lalu lintas secara transparan, akuntabel, dan nir-kontak sehingga meningkatkan disiplin berkendara dan mencegah pungutan liar.',
    referenceNote: 'Inovasi Penegakan Hukum Lalu Lintas Polri',
  },
  {
    id: 'pu-50',
    category: 'PU_POLRI',
    subtopic: 'Wawasan Hukum · Kewenangan Penyidik Polri',
    prompt:
      'Sesuai Pasal 16 UU No. 2 Tahun 2002, dalam proses penyelidikan dan penyidikan tindak pidana, salah satu kewenangan penyidik Polri terhadap barang yang diduga berkaitan langsung dengan tindak pidana adalah melakukan...',
    options: [
      { key: 'A', text: 'Penjualan langsung barang bukti di pasar bebas sebelum sidang' },
      { key: 'B', text: 'Penyitaan untuk kepentingan pembuktian sesuai ketentuan hukum acara pidana' },
      { key: 'C', text: 'Pemusnahan seketika seluruh dokumen tanpa berita acara' },
      { key: 'D', text: 'Pemberian hak milik pribadi barang bukti kepada pelapor' },
      { key: 'E', text: 'Penghapusan catatan perkara di pengadilan' },
    ],
    correctOption: 'B',
    explanation:
      'Pasal 16 ayat (1) UU No. 2 Tahun 2002 dan KUHAP memberi wewenang kepada penyidik Polri untuk melakukan penangkapan, penahanan, penggeledahan, dan penyitaan benda yang berkaitan dengan tindak pidana untuk kepentingan pembuktian yang sah di pengadilan.',
    referenceNote: 'Pasal 16 UU No. 2 Tahun 2002 & KUHAP',
  },
];
