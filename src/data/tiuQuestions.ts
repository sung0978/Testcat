import { SKDQuestion } from '../types/exam';

export const TIU_QUESTIONS: SKDQuestion[] = [
  {
    id: 'tiu-01',
    category: 'TIU',
    subtopic: 'Verbal · Analogi',
    prompt: 'ASTRONOM : TELESKOP = MIKROBIOLOG : ...',
    options: [
      { key: 'A', text: 'Stetoskop' },
      { key: 'B', text: 'Mikroskop' },
      { key: 'C', text: 'Barometer' },
      { key: 'D', text: 'Spektrometer' },
      { key: 'E', text: 'Periskop' },
    ],
    correctOption: 'B',
    explanation:
      'Hubungan padanan kata adalah "profesi : alat bantu pengamatan objek utamanya". Astronom mengamati benda langit menggunakan teleskop, sedangkan mikrobiolog mengamati mikroorganisme menggunakan mikroskop.',
  },
  {
    id: 'tiu-02',
    category: 'TIU',
    subtopic: 'Verbal · Silogisme',
    prompt:
      'Semua peserta yang lolos ambang batas SKD berhak mengikuti tes SKB. Sebagian peserta CPNS tahun ini tidak berhak mengikuti tes SKB. Kesimpulan yang paling sah adalah...',
    options: [
      { key: 'A', text: 'Semua peserta CPNS tahun ini tidak lolos ambang batas SKD.' },
      { key: 'B', text: 'Sebagian peserta CPNS tahun ini lolos ambang batas SKD namun menolak ikut SKB.' },
      { key: 'C', text: 'Sebagian peserta CPNS tahun ini tidak lolos ambang batas SKD.' },
      { key: 'D', text: 'Peserta yang berhak mengikuti SKB pasti menjadi ASN.' },
      { key: 'E', text: 'Tidak ada peserta CPNS tahun ini yang lolos ambang batas SKD.' },
    ],
    correctOption: 'C',
    explanation:
      'Gunakan pola Modus Tollens: Jika p (lolos SKD) maka q (berhak ikut SKB). Karena ada sebagian peserta yang ¬q (tidak berhak ikut SKB), maka sebagian peserta tersebut pasti ¬p (tidak lolos ambang batas SKD).',
  },
  {
    id: 'tiu-03',
    category: 'TIU',
    subtopic: 'Verbal · Penalaran Analitis',
    prompt:
      'Lima peserta (Andi, Budi, Citra, Dewi, dan Eko) dijadwalkan wawancara berurutan dari urutan 1 sampai 5. Andi mendapat giliran paling pertama. Citra berada di urutan terakhir. Dewi diwawancarai tepat sebelum Eko, sedangkan Budi diwawancarai setelah Eko. Siapakah yang mendapat giliran wawancara ke-3?',
    options: [
      { key: 'A', text: 'Andi' },
      { key: 'B', text: 'Budi' },
      { key: 'C', text: 'Dewi' },
      { key: 'D', text: 'Eko' },
      { key: 'E', text: 'Citra' },
    ],
    correctOption: 'D',
    explanation:
      'Urutan 1 = Andi, Urutan 5 = Citra. Tersisa posisi 2, 3, dan 4 untuk Dewi, Eko, dan Budi. Syarat: Dewi tepat sebelum Eko (D-E berdampingan) dan Budi setelah Eko. Maka susunan tunggalnya: 1. Andi, 2. Dewi, 3. Eko, 4. Budi, 5. Citra. Jadi urutan ke-3 adalah Eko.',
  },
  {
    id: 'tiu-04',
    category: 'TIU',
    subtopic: 'Numerik · Deret Angka',
    prompt: 'Tentukan angka berikutnya pada deret: 3, 7, 15, 31, 63, ...',
    options: [
      { key: 'A', text: '95' },
      { key: 'B', text: '112' },
      { key: 'C', text: '125' },
      { key: 'D', text: '127' },
      { key: 'E', text: '131' },
    ],
    correctOption: 'D',
    explanation:
      'Pola deret adalah dikali 2 lalu ditambah 1 (atau selisih kelipatan 2: +4, +8, +16, +32, +64). Maka suku selanjutnya: (63 × 2) + 1 = 126 + 1 = 127.',
  },
  {
    id: 'tiu-05',
    category: 'TIU',
    subtopic: 'Numerik · Deret Angka Bertingkat',
    prompt: 'Tentukan angka yang tepat untuk melengkapi deret: 4, 6, 10, 16, 24, 34, ...',
    options: [
      { key: 'A', text: '42' },
      { key: 'B', text: '44' },
      { key: 'C', text: '46' },
      { key: 'D', text: '48' },
      { key: 'E', text: '50' },
    ],
    correctOption: 'C',
    explanation:
      'Selisih antar-suku membentuk barisan bilangan genap berurutan: 4(+2)→6(+4)→10(+6)→16(+8)→24(+10)→34. Maka penambahan berikutnya adalah +12: 34 + 12 = 46.',
  },
  {
    id: 'tiu-06',
    category: 'TIU',
    subtopic: 'Numerik · Deret Dua Larik',
    prompt: 'Angka yang tepat untuk mengisi titik-titik pada deret: 5, 12, 8, 16, 11, 20, 14, ...',
    options: [
      { key: 'A', text: '17' },
      { key: 'B', text: '22' },
      { key: 'C', text: '24' },
      { key: 'D', text: '26' },
      { key: 'E', text: '28' },
    ],
    correctOption: 'C',
    explanation:
      'Deret ini memiliki dua larik berselang-seling. Larik ganjil (posisi 1,3,5,7): 5, 8, 11, 14 (bertambah +3). Larik genap (posisi 2,4,6,8): 12, 16, 20, ... (bertambah +4). Maka angka pada posisi ke-8 adalah 20 + 4 = 24.',
  },
  {
    id: 'tiu-07',
    category: 'TIU',
    subtopic: 'Numerik · Aritmatika Sosial',
    prompt:
      'Seorang pedagang membeli barang seharga Rp400.000,00 lalu menetapkan harga jual dengan keuntungan 15%. Jika kepada pembeli tetap ia memberikan diskon 10% dari harga jual awal, berapakah harga akhir yang dibayar pembeli?',
    options: [
      { key: 'A', text: 'Rp410.000,00' },
      { key: 'B', text: 'Rp414.000,00' },
      { key: 'C', text: 'Rp420.000,00' },
      { key: 'D', text: 'Rp424.000,00' },
      { key: 'E', text: 'Rp430.000,00' },
    ],
    correctOption: 'B',
    explanation:
      'Harga jual awal = Rp400.000 + (15% × Rp400.000) = Rp400.000 + Rp60.000 = Rp460.000. Diskon 10% dari harga jual awal = 10% × Rp460.000 = Rp46.000. Harga akhir = Rp460.000 - Rp46.000 = Rp414.000,00.',
  },
  {
    id: 'tiu-08',
    category: 'TIU',
    subtopic: 'Numerik · Kecepatan & Waktu Berpapasan',
    prompt:
      'Jarak kota P ke kota Q adalah 210 km. Budi berangkat dari kota P menuju Q pukul 07.00 WIB dengan kecepatan rata-rata 60 km/jam. Pada waktu yang bersamaan, Rina berangkat dari kota Q menuju P dengan kecepatan rata-rata 80 km/jam. Pada pukul berapakah mereka akan berpapasan?',
    options: [
      { key: 'A', text: '08.15 WIB' },
      { key: 'B', text: '08.30 WIB' },
      { key: 'C', text: '08.45 WIB' },
      { key: 'D', text: '09.00 WIB' },
      { key: 'E', text: '09.15 WIB' },
    ],
    correctOption: 'B',
    explanation:
      'Rumus waktu berpapasan (berangkat bersamaan): t = Jarak / (v₁ + v₂) = 210 / (60 + 80) = 210 / 140 = 1,5 jam = 1 jam 30 menit. Maka mereka berpapasan pada pukul 07.00 + 01.30 = 08.30 WIB.',
  },
  {
    id: 'tiu-09',
    category: 'TIU',
    subtopic: 'Numerik · Perbandingan Kuantitatif',
    prompt: 'Diketahui nilai P = 3/4 dari 48 dan nilai Q = 40% dari 90. Manakah hubungan yang benar antara P dan Q?',
    options: [
      { key: 'A', text: 'P > Q' },
      { key: 'B', text: 'P < Q' },
      { key: 'C', text: 'P = Q' },
      { key: 'D', text: 'P = 2Q' },
      { key: 'E', text: 'Hubungan antara P dan Q tidak dapat ditentukan' },
    ],
    correctOption: 'C',
    explanation:
      'Hitung masing-masing: P = (3/4) × 48 = 3 × 12 = 36. Q = (40/100) × 90 = 0,4 × 90 = 36. Karena nilai keduanya sama-sama 36, maka P = Q.',
  },
  {
    id: 'tiu-10',
    category: 'TIU',
    subtopic: 'Numerik · Perbandingan Berbalik Nilai',
    prompt:
      'Suatu pekerjaan pengarsipan digital dapat diselesaikan oleh 12 pegawai dalam waktu 20 hari. Jika pimpinan meminta pekerjaan tersebut selesai dalam 15 hari, berapakah banyak TAMBAHAN pegawai yang diperlukan?',
    options: [
      { key: 'A', text: '3 pegawai' },
      { key: 'B', text: '4 pegawai' },
      { key: 'C', text: '6 pegawai' },
      { key: 'D', text: '15 pegawai' },
      { key: 'E', text: '16 pegawai' },
    ],
    correctOption: 'B',
    explanation:
      'Total beban kerja = 12 pegawai × 20 hari = 240 orang-hari. Untuk selesai dalam 15 hari, dibutuhkan 240 / 15 = 16 pegawai total. Yang ditanyakan adalah TAMBAHAN pegawai: 16 - 12 = 4 pegawai.',
  },
  {
    id: 'tiu-11',
    category: 'TIU',
    subtopic: 'Numerik · Peluang',
    prompt:
      'Di dalam sebuah laci arsip terdapat 5 map berwarna merah, 3 map berwarna biru, dan 2 map berwarna hijau. Jika diambil 1 map secara acak, berapakah peluang terambilnya map BUKAN merah?',
    options: [
      { key: 'A', text: '0,20' },
      { key: 'B', text: '0,30' },
      { key: 'C', text: '0,50' },
      { key: 'D', text: '0,70' },
      { key: 'E', text: '0,80' },
    ],
    correctOption: 'C',
    explanation:
      'Jumlah seluruh map = 5 + 3 + 2 = 10 map. Jumlah map bukan merah (biru + hijau) = 3 + 2 = 5 map. Peluang = 5/10 = 0,50.',
  },
  {
    id: 'tiu-12',
    category: 'TIU',
    subtopic: 'Numerik · Persamaan Aljabar',
    prompt: 'Jika diketahui 3a + 2b = 29 dan a - b = 3, maka nilai dari a + b adalah...',
    options: [
      { key: 'A', text: '9' },
      { key: 'B', text: '10' },
      { key: 'C', text: '11' },
      { key: 'D', text: '12' },
      { key: 'E', text: '13' },
    ],
    correctOption: 'C',
    explanation:
      'Dari a - b = 3 diperoleh a = b + 3. Substitusikan ke persamaan pertama: 3(b + 3) + 2b = 29 → 3b + 9 + 2b = 29 → 5b = 20 → b = 4. Maka a = 4 + 3 = 7. Nilai a + b = 7 + 4 = 11.',
  },
  {
    id: 'tiu-13',
    category: 'TIU',
    subtopic: 'Numerik · Operasi Pecahan & Persen',
    prompt: 'Hasil dari (0,375 × 64) + (25% × 48) adalah...',
    options: [
      { key: 'A', text: '28' },
      { key: 'B', text: '32' },
      { key: 'C', text: '36' },
      { key: 'D', text: '40' },
      { key: 'E', text: '44' },
    ],
    correctOption: 'C',
    explanation:
      'Ubah ke pecahan istimewa agar cepat dihitung: 0,375 = 3/8 dan 25% = 1/4. Maka (3/8 × 64) + (1/4 × 48) = (3 × 8) + 12 = 24 + 12 = 36.',
  },
  {
    id: 'tiu-14',
    category: 'TIU',
    subtopic: 'Numerik · Himpunan (Diagram Venn)',
    prompt:
      'Dari 40 pelamar suatu instansi, 25 orang lulus seleksi berkas fisik, 22 orang lulus tes kesehatan dasar, dan 5 orang tidak lulus keduanya. Berapa banyak pelamar yang lulus KEDUA tahapan tersebut?',
    options: [
      { key: 'A', text: '8 orang' },
      { key: 'B', text: '10 orang' },
      { key: 'C', text: '12 orang' },
      { key: 'D', text: '15 orang' },
      { key: 'E', text: '17 orang' },
    ],
    correctOption: 'C',
    explanation:
      'Pelamar yang lulus minimal salah satu tahap = 40 - 5 = 35 orang. Gunakan rumus irisan himpunan: Lulus keduanya = (25 + 22) - 35 = 47 - 35 = 12 orang.',
  },
  {
    id: 'tiu-15',
    category: 'TIU',
    subtopic: 'Figural · Penalaran Ruang',
    prompt:
      'Sebuah balok kayu berukuran panjang 12 cm, lebar 8 cm, dan tinggi 5 cm seluruh permukaan luarnya dicat biru. Setelah cat kering, balok dipotong menjadi kubus-kubus satuan berukuran 1 cm × 1 cm × 1 cm. Berapa banyak kubus satuan yang SAMA SEKALI TIDAK terkena cat?',
    options: [
      { key: 'A', text: '120 kubus' },
      { key: 'B', text: '150 kubus' },
      { key: 'C', text: '180 kubus' },
      { key: 'D', text: '216 kubus' },
      { key: 'E', text: '480 kubus' },
    ],
    correctOption: 'C',
    explanation:
      'Kubus yang tidak terkena cat berada di bagian inti dalam balok, yaitu masing-masing sisi dikurangi 2 lapisan terluar (depan-belakang, kiri-kanan, atas-bawah): (12 - 2) × (8 - 2) × (5 - 2) = 10 × 6 × 3 = 180 kubus.',
  },
  {
    id: 'tiu-16',
    category: 'TIU',
    subtopic: 'Verbal · Analogi',
    prompt: 'PERPUSTAKAAN : BUKU = GALERI : ...',
    options: [
      { key: 'A', text: 'Pelukis' },
      { key: 'B', text: 'Lukisan' },
      { key: 'C', text: 'Kuas' },
      { key: 'D', text: 'Tiket' },
      { key: 'E', text: 'Bingkai' },
    ],
    correctOption: 'B',
    explanation:
      'Hubungan padanan kata adalah "tempat khusus : benda koleksi utamanya". Perpustakaan menyimpan dan menyediakan koleksi buku, sedangkan galeri memamerkan koleksi lukisan.',
  },
  {
    id: 'tiu-17',
    category: 'TIU',
    subtopic: 'Verbal · Silogisme',
    prompt:
      'Semua pendaftar yang lolos seleksi administrasi memperoleh kartu peserta ujian. Sebagian pendaftar di wilayah X tidak memperoleh kartu peserta ujian. Simpulan yang tepat adalah...',
    options: [
      { key: 'A', text: 'Semua pendaftar di wilayah X tidak lolos seleksi administrasi.' },
      { key: 'B', text: 'Sebagian pendaftar di wilayah X tidak lolos seleksi administrasi.' },
      { key: 'C', text: 'Sebagian pendaftar di wilayah X lolos seleksi administrasi tanpa kartu.' },
      { key: 'D', text: 'Kartu peserta ujian hanya diberikan kepada pendaftar di wilayah X.' },
      { key: 'E', text: 'Tidak ada pendaftar di wilayah X yang memperoleh kartu ujian.' },
    ],
    correctOption: 'B',
    explanation:
      'Jika lolos administrasi (p) maka mendapat kartu ujian (q). Terdapat sebagian pendaftar wilayah X yang tidak mendapat kartu (¬q), sehingga menurut Modus Tollens sebagian pendaftar wilayah X tersebut tidak lolos seleksi administrasi (¬p).',
  },
  {
    id: 'tiu-18',
    category: 'TIU',
    subtopic: 'Verbal · Penalaran Analitis',
    prompt:
      'Tim inspektorat akan meninjau lima daerah (A, B, C, D, dan E) secara berurutan 1 hingga 5. Daerah A dikunjungi sebelum B. Daerah C dikunjungi tepat setelah D. Daerah E dikunjungi paling akhir, dan B dikunjungi sebelum D. Daerah manakah yang dikunjungi pada urutan ke-3?',
    options: [
      { key: 'A', text: 'Daerah A' },
      { key: 'B', text: 'Daerah B' },
      { key: 'C', text: 'Daerah C' },
      { key: 'D', text: 'Daerah D' },
      { key: 'E', text: 'Daerah E' },
    ],
    correctOption: 'D',
    explanation:
      'Urutan ke-5 = E. Pasangan (D, C) berurutan. Karena A sebelum B dan B sebelum D, maka urutan lengkap yang memenuhi seluruh syarat adalah: 1. A, 2. B, 3. D, 4. C, 5. E. Daerah pada urutan ke-3 adalah Daerah D.',
  },
  {
    id: 'tiu-19',
    category: 'TIU',
    subtopic: 'Numerik · Deret Angka',
    prompt: 'Tentukan angka selanjutnya pada deret: 2, 6, 12, 20, 30, 42, ...',
    options: [
      { key: 'A', text: '52' },
      { key: 'B', text: '54' },
      { key: 'C', text: '56' },
      { key: 'D', text: '58' },
      { key: 'E', text: '60' },
    ],
    correctOption: 'C',
    explanation:
      'Selisih antar-suku bertambah 2 secara berurutan (+4, +6, +8, +10, +12, +14) atau pola perkalian n×(n+1): 1×2=2, 2×3=6, ..., 6×7=42, maka suku ke-7 adalah 7×8 = 56 (atau 42 + 14 = 56).',
  },
  {
    id: 'tiu-20',
    category: 'TIU',
    subtopic: 'Verbal/Numerik · Deret Huruf',
    prompt: 'Tentukan huruf berikutnya pada pola: A, C, F, J, O, ...',
    options: [
      { key: 'A', text: 'S' },
      { key: 'B', text: 'T' },
      { key: 'C', text: 'U' },
      { key: 'D', text: 'V' },
      { key: 'E', text: 'W' },
    ],
    correctOption: 'C',
    explanation:
      'Konversikan ke urutan abjad: A(1) → C(3) [+2] → F(6) [+3] → J(10) [+4] → O(15) [+5]. Maka loncatan selanjutnya adalah +6: 15 + 6 = 21, yaitu huruf U.',
  },
  {
    id: 'tiu-21',
    category: 'TIU',
    subtopic: 'Numerik · Deret Fibonacci',
    prompt: 'Angka yang tepat untuk melengkapi deret: 3, 5, 8, 13, 21, 34, ...',
    options: [
      { key: 'A', text: '47' },
      { key: 'B', text: '52' },
      { key: 'C', text: '55' },
      { key: 'D', text: '58' },
      { key: 'E', text: '63' },
    ],
    correctOption: 'C',
    explanation:
      'Ini adalah barisan Fibonacci di mana setiap suku adalah jumlah dari dua suku sebelumnya: 3+5=8, 5+8=13, 8+13=21, 13+21=34. Suku berikutnya adalah 21 + 34 = 55.',
  },
  {
    id: 'tiu-22',
    category: 'TIU',
    subtopic: 'Numerik · Deret Pembagian Bertingkat',
    prompt: 'Tentukan angka terakhir untuk melengkapi deret: 720, 720, 360, 120, 30, ...',
    options: [
      { key: 'A', text: '5' },
      { key: 'B', text: '6' },
      { key: 'C', text: '10' },
      { key: 'D', text: '12' },
      { key: 'E', text: '15' },
    ],
    correctOption: 'B',
    explanation:
      'Pola operasi adalah pembagian berurutan: 720 ÷ 1 = 720, 720 ÷ 2 = 360, 360 ÷ 3 = 120, 120 ÷ 4 = 30. Maka langkah selanjutnya adalah 30 ÷ 5 = 6.',
  },
  {
    id: 'tiu-23',
    category: 'TIU',
    subtopic: 'Numerik · Bunga Tunggal Perbankan',
    prompt:
      'Seseorang menabung sebesar Rp2.000.000,00 di bank yang memberikan bunga tunggal 6% per tahun. Berapakah jumlah seluruh tabungannya setelah 8 bulan?',
    options: [
      { key: 'A', text: 'Rp2.060.000,00' },
      { key: 'B', text: 'Rp2.080.000,00' },
      { key: 'C', text: 'Rp2.096.000,00' },
      { key: 'D', text: 'Rp2.120.000,00' },
      { key: 'E', text: 'Rp2.160.000,00' },
    ],
    correctOption: 'B',
    explanation:
      'Bunga 8 bulan = (8/12) × 6% × Rp2.000.000 = (2/3) × Rp120.000 = Rp80.000. Total tabungan = Rp2.000.000 + Rp80.000 = Rp2.080.000,00.',
  },
  {
    id: 'tiu-24',
    category: 'TIU',
    subtopic: 'Numerik · Diskon Bertingkat',
    prompt:
      'Sebuah perangkat komputer kerja berharga Rp8.000.000,00 mendapat diskon toko 20%, lalu memperoleh tambahan potongan 10% dari harga setelah diskon pertama. Berapa harga bersih yang harus dibayar?',
    options: [
      { key: 'A', text: 'Rp5.600.000,00' },
      { key: 'B', text: 'Rp5.760.000,00' },
      { key: 'C', text: 'Rp5.840.000,00' },
      { key: 'D', text: 'Rp6.000.000,00' },
      { key: 'E', text: 'Rp6.400.000,00' },
    ],
    correctOption: 'B',
    explanation:
      'Harga setelah diskon 20% = 80% × Rp8.000.000 = Rp6.400.000. Tambahan diskon 10% dihitung dari harga baru: 90% × Rp6.400.000 = Rp5.760.000,00 (bukan langsung diskon 30%).',
  },
  {
    id: 'tiu-25',
    category: 'TIU',
    subtopic: 'Numerik · Statistika Rata-Rata Gabungan',
    prompt:
      'Nilai rata-rata ujian 15 peserta pria adalah 76, sedangkan rata-rata ujian 10 peserta wanita adalah 81. Berapakah nilai rata-rata gabungan seluruh 25 peserta tersebut?',
    options: [
      { key: 'A', text: '77,5' },
      { key: 'B', text: '78,0' },
      { key: 'C', text: '78,5' },
      { key: 'D', text: '79,0' },
      { key: 'E', text: '79,5' },
    ],
    correctOption: 'B',
    explanation:
      'Jumlah nilai total = (15 × 76) + (10 × 81) = 1.140 + 810 = 1.950. Rata-rata gabungan = 1.950 ÷ 25 = 78,0.',
  },
  {
    id: 'tiu-26',
    category: 'TIU',
    subtopic: 'Numerik · Perbandingan Senilai',
    prompt:
      'Sebuah mesin cetak berkecepatan konstan mampu mencetak 180 halaman dokumen dalam waktu 6 menit. Berapa banyak halaman yang dapat dicetak oleh mesin tersebut dalam waktu 15 menit?',
    options: [
      { key: 'A', text: '360 halaman' },
      { key: 'B', text: '420 halaman' },
      { key: 'C', text: '450 halaman' },
      { key: 'D', text: '480 halaman' },
      { key: 'E', text: '540 halaman' },
    ],
    correctOption: 'C',
    explanation:
      'Kecepatan cetak = 180 ÷ 6 = 30 halaman per menit. Dalam 15 menit, hasil cetak = 30 × 15 = 450 halaman.',
  },
  {
    id: 'tiu-27',
    category: 'TIU',
    subtopic: 'Numerik · Kecepatan & Waktu Menyusul',
    prompt:
      'Ali berangkat dari kantor pukul 08.00 WIB mengendarai motor dengan kecepatan 50 km/jam. Pukul 08.30 WIB, Budi menyusul dari tempat dan rute yang sama dengan kecepatan 70 km/jam. Pada pukul berapakah Budi tepat menyusul Ali?',
    options: [
      { key: 'A', text: '09.15 WIB' },
      { key: 'B', text: '09.30 WIB' },
      { key: 'C', text: '09.45 WIB' },
      { key: 'D', text: '10.00 WIB' },
      { key: 'E', text: '10.15 WIB' },
    ],
    correctOption: 'C',
    explanation:
      'Selama 30 menit (0,5 jam) lebih awal, Ali sudah menempuh jarak 50 × 0,5 = 25 km. Waktu susul Budi = Selisih Jarak ÷ (v_Budi - v_Ali) = 25 ÷ (70 - 50) = 25 ÷ 20 = 1,25 jam = 1 jam 15 menit. Maka Budi menyusul pukul 08.30 + 01.15 = 09.45 WIB.',
  },
  {
    id: 'tiu-28',
    category: 'TIU',
    subtopic: 'Numerik · Perbandingan Umur',
    prompt:
      'Perbandingan umur Raka dan Sinta saat ini adalah 3 : 5. Jika selisih umur mereka sekarang adalah 12 tahun, berapakah jumlah umur mereka 4 tahun yang akan datang?',
    options: [
      { key: 'A', text: '48 tahun' },
      { key: 'B', text: '52 tahun' },
      { key: 'C', text: '56 tahun' },
      { key: 'D', text: '60 tahun' },
      { key: 'E', text: '64 tahun' },
    ],
    correctOption: 'C',
    explanation:
      'Selisih perbandingan = 5 - 3 = 2 bagian = 12 tahun → 1 bagian = 6 tahun. Umur saat ini: Raka = 3×6 = 18 tahun, Sinta = 5×6 = 30 tahun. Empat tahun mendatang: Raka = 22 tahun dan Sinta = 34 tahun. Jumlah = 22 + 34 = 56 tahun.',
  },
  {
    id: 'tiu-29',
    category: 'TIU',
    subtopic: 'Numerik · Trik Aljabar Selisih Kuadrat',
    prompt: 'Nilai dari (125² - 75²) ÷ 200 adalah...',
    options: [
      { key: 'A', text: '25' },
      { key: 'B', text: '40' },
      { key: 'C', text: '50' },
      { key: 'D', text: '75' },
      { key: 'E', text: '100' },
    ],
    correctOption: 'C',
    explanation:
      'Gunakan identitas aljabar a² - b² = (a - b)(a + b). Maka (125 - 75)(125 + 75) ÷ 200 = (50 × 200) ÷ 200 = 50.',
  },
  {
    id: 'tiu-30',
    category: 'TIU',
    subtopic: 'Numerik · Perbandingan Kuantitatif',
    prompt: 'Jika P = 3/5 dari 150 dan Q = 35% dari 240, maka pernyataan yang benar adalah...',
    options: [
      { key: 'A', text: 'P > Q' },
      { key: 'B', text: 'P < Q' },
      { key: 'C', text: 'P = Q' },
      { key: 'D', text: 'P + Q = 160' },
      { key: 'E', text: 'Hubungan P dan Q tidak dapat ditentukan' },
    ],
    correctOption: 'A',
    explanation:
      'Hitung masing-masing nilai: P = (3/5) × 150 = 3 × 30 = 90. Q = (35/100) × 240 = 0,35 × 240 = 84. Karena 90 > 84, maka P > Q.',
  },
  {
    id: 'tiu-31',
    category: 'TIU',
    subtopic: 'Numerik · Kombinatorik',
    prompt:
      'Dalam suatu rapat koordinasi yang dihadiri 10 kepala bidang, setiap peserta saling berjabat tangan tepat satu kali satu sama lain. Berapa total jabat tangan yang terjadi?',
    options: [
      { key: 'A', text: '20' },
      { key: 'B', text: '45' },
      { key: 'C', text: '50' },
      { key: 'D', text: '90' },
      { key: 'E', text: '100' },
    ],
    correctOption: 'B',
    explanation:
      'Jabat tangan tidak memperhatikan urutan sehingga menggunakan kombinasi C(10, 2) = (10 × 9) ÷ 2 = 45 jabat tangan.',
  },
  {
    id: 'tiu-32',
    category: 'TIU',
    subtopic: 'Numerik · Permutasi Jabatan',
    prompt:
      'Dari 6 orang calon pengurus korps pegawai akan dipilih 1 Ketua, 1 Sekretaris, dan 1 Bendahara (tidak boleh merangkap jabatan). Berapa banyak susunan pengurus berbeda yang mungkin dibentuk?',
    options: [
      { key: 'A', text: '20 susunan' },
      { key: 'B', text: '60 susunan' },
      { key: 'C', text: '120 susunan' },
      { key: 'D', text: '180 susunan' },
      { key: 'E', text: '216 susunan' },
    ],
    correctOption: 'C',
    explanation:
      'Karena jabatan berbeda memperhatikan urutan (permutasi P(6,3)), maka banyak susunan = 6 pilihan Ketua × 5 pilihan Sekretaris × 4 pilihan Bendahara = 120 susunan.',
  },
  {
    id: 'tiu-33',
    category: 'TIU',
    subtopic: 'Numerik · Geometri Bangun Datar',
    prompt:
      'Keliling sebuah papan pengumuman berbentuk persegi panjang adalah 56 cm. Jika panjangnya 4 cm lebih panjang daripada lebarnya, berapakah luas papan tersebut?',
    options: [
      { key: 'A', text: '160 cm²' },
      { key: 'B', text: '180 cm²' },
      { key: 'C', text: '192 cm²' },
      { key: 'D', text: '204 cm²' },
      { key: 'E', text: '224 cm²' },
    ],
    correctOption: 'C',
    explanation:
      'Keliling = 2(p + l) = 56 → p + l = 28. Diketahui p = l + 4, maka (l + 4) + l = 28 → 2l = 24 → l = 12 cm dan p = 16 cm. Luas = p × l = 16 × 12 = 192 cm².',
  },
  {
    id: 'tiu-34',
    category: 'TIU',
    subtopic: 'Verbal · Penalaran Posisi',
    prompt:
      'Empat pegawai (Fajar, Gita, Hadi, dan Indah) duduk di bangku panjang bernomor 1 sampai 4 dari kiri ke kanan. Gita duduk di kursi paling kanan (4). Hadi dan Indah sama-sama tidak duduk di kursi ujung. Fajar duduk tepat di sebelah kiri Hadi. Siapakah yang duduk di kursi nomor 1?',
    options: [
      { key: 'A', text: 'Fajar' },
      { key: 'B', text: 'Gita' },
      { key: 'C', text: 'Hadi' },
      { key: 'D', text: 'Indah' },
      { key: 'E', text: 'Tidak dapat ditentukan' },
    ],
    correctOption: 'A',
    explanation:
      'Kursi 4 = Gita. Kursi tengah (2 dan 3) pasti ditempati Hadi dan Indah karena keduanya tidak duduk di ujung. Tersisa kursi 1 yang harus ditempati Fajar. Karena Fajar tepat di kiri Hadi, maka urutan lengkapnya: 1. Fajar, 2. Hadi, 3. Indah, 4. Gita.',
  },
  {
    id: 'tiu-35',
    category: 'TIU',
    subtopic: 'Numerik · Skala Peta',
    prompt:
      'Jarak antara kantor kecamatan dan kantor bupati pada peta berskala 1 : 250.000 adalah 6 cm. Berapakah jarak sebenarnya kedua kantor tersebut?',
    options: [
      { key: 'A', text: '1,5 km' },
      { key: 'B', text: '12 km' },
      { key: 'C', text: '15 km' },
      { key: 'D', text: '25 km' },
      { key: 'E', text: '150 km' },
    ],
    correctOption: 'C',
    explanation:
      'Jarak sebenarnya = Jarak peta × Penyebut skala = 6 cm × 250.000 = 1.500.000 cm. Ubah ke kilometer (÷ 100.000): 1.500.000 ÷ 100.000 = 15 km.',
  },
];
