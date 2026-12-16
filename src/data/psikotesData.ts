import { PersonalityDimension, PersonalityPair, SpatialQuestion } from '../types/exam';

export const SPATIAL_QUESTIONS: SpatialQuestion[] = [
  {
    id: 'spa-01',
    subtopic: 'Serial Gambar · Rotasi & Isi',
    prompt: 'Amati perubahan arah dan pola isi gambar berikut, lalu pilih gambar yang tepat untuk mengisi tanda tanya.',
    visualCells: [
      { shape: 'arrow', rotation: 0, fill: 'solid' },
      { shape: 'arrow', rotation: 90, fill: 'outline' },
      { shape: 'arrow', rotation: 180, fill: 'solid' },
      { shape: 'arrow', rotation: 270, fill: 'outline' },
      { shape: 'arrow', rotation: 0, fill: 'outline', isQuestionMark: true },
    ],
    options: [
      { key: 'A', cell: { shape: 'arrow', rotation: 0, fill: 'solid' } },
      { key: 'B', cell: { shape: 'arrow', rotation: 90, fill: 'solid' } },
      { key: 'C', cell: { shape: 'arrow', rotation: 0, fill: 'outline' } },
      { key: 'D', cell: { shape: 'arrow', rotation: 180, fill: 'solid' } },
      { key: 'E', cell: { shape: 'arrow', rotation: 270, fill: 'solid' } },
    ],
    correctOption: 'A',
    explanation:
      'Panah berputar 90° searah jarum jam pada setiap langkah (Atas → Kanan → Bawah → Kiri → kembali ke Atas 0°). Pola isiannya juga bergantian: Penuh → Garis luar → Penuh → Garis luar → Penuh. Maka jawabannya panah menghadap atas berisi penuh (A).',
  },
  {
    id: 'spa-02',
    subtopic: 'Serial Gambar · Progresi Sisi Poligon',
    prompt: 'Tentukan bangun datar selanjutnya yang konsisten mengikuti pertambahan jumlah sisi dan pola isiannya.',
    visualCells: [
      { shape: 'triangle', rotation: 0, fill: 'solid' },
      { shape: 'square', rotation: 0, fill: 'outline' },
      { shape: 'pentagon', rotation: 0, fill: 'solid' },
      { shape: 'hexagon', rotation: 0, fill: 'outline', isQuestionMark: true },
    ],
    options: [
      { key: 'A', cell: { shape: 'circle', rotation: 0, fill: 'outline' } },
      { key: 'B', cell: { shape: 'hexagon', rotation: 0, fill: 'outline' } },
      { key: 'C', cell: { shape: 'hexagon', rotation: 0, fill: 'solid' } },
      { key: 'D', cell: { shape: 'pentagon', rotation: 0, fill: 'outline' } },
      { key: 'E', cell: { shape: 'diamond', rotation: 0, fill: 'outline' } },
    ],
    correctOption: 'B',
    explanation:
      'Jumlah sisi bertambah 1 setiap langkah: Segitiga (3 sisi) → Persegi (4 sisi) → Segilima (5 sisi) → Segienam (6 sisi). Pola isi bergantian: Penuh → Kosong → Penuh → Kosong. Sehingga jawabannya Segienam kosong (B).',
  },
  {
    id: 'spa-03',
    subtopic: 'Serial Gambar · Pergeseran Titik & Arsiran',
    prompt: 'Perhatikan pergerakan titik hitam dan perubahan tekstur bidang pada urutan gambar di bawah ini.',
    visualCells: [
      { shape: 'square', rotation: 0, fill: 'outline', innerDot: true, dotPosition: 'top' },
      { shape: 'square', rotation: 0, fill: 'striped', innerDot: true, dotPosition: 'right' },
      { shape: 'square', rotation: 0, fill: 'outline', innerDot: true, dotPosition: 'bottom' },
      { shape: 'square', rotation: 0, fill: 'striped', isQuestionMark: true },
    ],
    options: [
      { key: 'A', cell: { shape: 'square', rotation: 0, fill: 'outline', innerDot: true, dotPosition: 'left' } },
      { key: 'B', cell: { shape: 'square', rotation: 0, fill: 'striped', innerDot: true, dotPosition: 'top' } },
      { key: 'C', cell: { shape: 'square', rotation: 0, fill: 'striped', innerDot: true, dotPosition: 'left' } },
      { key: 'D', cell: { shape: 'square', rotation: 0, fill: 'solid', innerDot: true, dotPosition: 'left' } },
      { key: 'E', cell: { shape: 'square', rotation: 0, fill: 'striped', innerDot: true, dotPosition: 'center' } },
    ],
    correctOption: 'C',
    explanation:
      'Titik berpindah searah jarum jam mengelilingi sisi persegi: Atas → Kanan → Bawah → Kiri. Pola tekstur bergantian: Kosong → Bergaris → Kosong → Bergaris. Maka posisi keempat adalah persegi bergaris dengan titik di sisi kiri (C).',
  },
  {
    id: 'spa-04',
    subtopic: 'Ketidaksamaan Figural',
    prompt: 'Manakah satu gambar di antara lima pilihan berikut yang TIDAK sekelompok dengan empat gambar lainnya?',
    visualCells: [],
    options: [
      { key: 'A', cell: { shape: 'pentagon', rotation: 0, fill: 'outline', innerDot: true, dotPosition: 'center' } },
      { key: 'B', cell: { shape: 'pentagon', rotation: 72, fill: 'outline', innerDot: true, dotPosition: 'center' } },
      { key: 'C', cell: { shape: 'pentagon', rotation: 144, fill: 'outline', innerDot: true, dotPosition: 'center' } },
      { key: 'D', cell: { shape: 'hexagon', rotation: 0, fill: 'outline', innerDot: true, dotPosition: 'center' } },
      { key: 'E', cell: { shape: 'pentagon', rotation: 216, fill: 'outline', innerDot: true, dotPosition: 'center' } },
    ],
    correctOption: 'D',
    explanation:
      'Pilihan A, B, C, dan E merupakan bangun segilima (5 sisi) yang hanya dirotasikan sudutnya, sedangkan pilihan D adalah bangun segienam (6 sisi). Oleh karena itu D berbeda kelompok.',
  },
  {
    id: 'spa-05',
    subtopic: 'Serial Gambar · Rotasi 45 Derajat',
    prompt: 'Tentukan arah panah pada langkah kelima berdasarkan pola perputaran tetap di bawah ini.',
    visualCells: [
      { shape: 'arrow', rotation: 0, fill: 'solid' },
      { shape: 'arrow', rotation: 45, fill: 'solid' },
      { shape: 'arrow', rotation: 90, fill: 'solid' },
      { shape: 'arrow', rotation: 135, fill: 'solid' },
      { shape: 'arrow', rotation: 180, fill: 'solid', isQuestionMark: true },
    ],
    options: [
      { key: 'A', cell: { shape: 'arrow', rotation: 180, fill: 'solid' } },
      { key: 'B', cell: { shape: 'arrow', rotation: 225, fill: 'solid' } },
      { key: 'C', cell: { shape: 'arrow', rotation: 180, fill: 'outline' } },
      { key: 'D', cell: { shape: 'arrow', rotation: 90, fill: 'solid' } },
      { key: 'E', cell: { shape: 'arrow', rotation: 270, fill: 'solid' } },
    ],
    correctOption: 'A',
    explanation:
      'Setiap langkah panah berputar +45° searah jarum jam: 0° (Atas) → 45° (Timur Laut) → 90° (Kanan) → 135° (Tenggara) → 180° (menghadap lurus ke Bawah), dengan isi tetap penuh (A).',
  },
  {
    id: 'spa-06',
    subtopic: 'Serial Gambar · Kuantitas & Warna',
    prompt: 'Lengkapi deret gambar berikut berdasarkan perubahan jumlah elemen dan jenis isiannya.',
    visualCells: [
      { shape: 'triangle', rotation: 0, fill: 'outline', count: 1 },
      { shape: 'triangle', rotation: 0, fill: 'solid', count: 2 },
      { shape: 'triangle', rotation: 0, fill: 'outline', count: 3 },
      { shape: 'triangle', rotation: 0, fill: 'solid', isQuestionMark: true },
    ],
    options: [
      { key: 'A', cell: { shape: 'triangle', rotation: 0, fill: 'outline', count: 4 } },
      { key: 'B', cell: { shape: 'triangle', rotation: 0, fill: 'solid', count: 3 } },
      { key: 'C', cell: { shape: 'triangle', rotation: 0, fill: 'solid', count: 4 } },
      { key: 'D', cell: { shape: 'square', rotation: 0, fill: 'solid', count: 4 } },
      { key: 'E', cell: { shape: 'triangle', rotation: 0, fill: 'striped', count: 4 } },
    ],
    correctOption: 'C',
    explanation:
      'Jumlah segitiga bertambah 1 pada tiap kotak (1 → 2 → 3 → 4) dan jenis isiannya bergantian (Garis luar → Penuh → Garis luar → Penuh). Maka kotak keempat berisi 4 segitiga penuh (C).',
  },
  {
    id: 'spa-07',
    subtopic: 'Serial Gambar · Sinkronisasi Arah',
    prompt: 'Amati orientasi segitiga sekaligus posisi titik di luar/tepi bingkai untuk menentukan gambar keempat.',
    visualCells: [
      { shape: 'triangle', rotation: 0, fill: 'outline', innerDot: true, dotPosition: 'top' },
      { shape: 'triangle', rotation: 90, fill: 'outline', innerDot: true, dotPosition: 'right' },
      { shape: 'triangle', rotation: 180, fill: 'outline', innerDot: true, dotPosition: 'bottom' },
      { shape: 'triangle', rotation: 270, fill: 'outline', isQuestionMark: true },
    ],
    options: [
      { key: 'A', cell: { shape: 'triangle', rotation: 270, fill: 'outline', innerDot: true, dotPosition: 'right' } },
      { key: 'B', cell: { shape: 'triangle', rotation: 270, fill: 'outline', innerDot: true, dotPosition: 'left' } },
      { key: 'C', cell: { shape: 'triangle', rotation: 90, fill: 'outline', innerDot: true, dotPosition: 'left' } },
      { key: 'D', cell: { shape: 'triangle', rotation: 270, fill: 'solid', innerDot: true, dotPosition: 'left' } },
      { key: 'E', cell: { shape: 'triangle', rotation: 0, fill: 'outline', innerDot: true, dotPosition: 'left' } },
    ],
    correctOption: 'B',
    explanation:
      'Baik puncak segitiga maupun titik selalu menghadap arah yang sama dan berputar 90° searah jarum jam: Atas → Kanan → Bawah → Kiri (270° dengan titik di kiri, B).',
  },
  {
    id: 'spa-08',
    subtopic: 'Ketidaksamaan Pola Tekstur',
    prompt: 'Temukan satu gambar yang menyimpang dari kesamaan aturan empat gambar lainnya.',
    visualCells: [],
    options: [
      { key: 'A', cell: { shape: 'square', rotation: 0, fill: 'striped', innerDot: true, dotPosition: 'top' } },
      { key: 'B', cell: { shape: 'square', rotation: 0, fill: 'striped', innerDot: true, dotPosition: 'right' } },
      { key: 'C', cell: { shape: 'square', rotation: 0, fill: 'striped', innerDot: true, dotPosition: 'bottom' } },
      { key: 'D', cell: { shape: 'square', rotation: 0, fill: 'outline', innerDot: true, dotPosition: 'top' } },
      { key: 'E', cell: { shape: 'square', rotation: 0, fill: 'striped', innerDot: true, dotPosition: 'left' } },
    ],
    correctOption: 'D',
    explanation:
      'Empat gambar lainnya (A, B, C, E) memiliki persegi berpola arsiran garis diagonal dengan titik berada pada salah satu sisi bingkai. Hanya opsi D yang tidak berarsir (kosong/outline).',
  },
  {
    id: 'spa-09',
    subtopic: 'Serial Gambar · Rotasi Berlawanan Jarum Jam',
    prompt: 'Perhatikan arah putar panah berlawanan jarum jam dan siklus isiannya untuk mengisi kotak kelima.',
    visualCells: [
      { shape: 'arrow', rotation: 270, fill: 'outline' },
      { shape: 'arrow', rotation: 180, fill: 'striped' },
      { shape: 'arrow', rotation: 90, fill: 'solid' },
      { shape: 'arrow', rotation: 0, fill: 'outline' },
      { shape: 'arrow', rotation: 270, fill: 'striped', isQuestionMark: true },
    ],
    options: [
      { key: 'A', cell: { shape: 'arrow', rotation: 270, fill: 'outline' } },
      { key: 'B', cell: { shape: 'arrow', rotation: 270, fill: 'striped' } },
      { key: 'C', cell: { shape: 'arrow', rotation: 90, fill: 'striped' } },
      { key: 'D', cell: { shape: 'arrow', rotation: 0, fill: 'striped' } },
      { key: 'E', cell: { shape: 'arrow', rotation: 270, fill: 'solid' } },
    ],
    correctOption: 'B',
    explanation:
      'Panah berputar 90° berlawanan jarum jam (Kiri 270° → Bawah 180° → Kanan 90° → Atas 0° → Kiri 270°). Pola isi berulang 3 tahap: Garis luar → Bergaris → Penuh → Garis luar → Bergaris (B).',
  },
  {
    id: 'spa-10',
    subtopic: 'Serial Gambar · Pengurangan Kuantitas',
    prompt: 'Tentukan gambar keempat berdasarkan pengurangan jumlah lingkaran dan pergantian coraknya.',
    visualCells: [
      { shape: 'circle', rotation: 0, fill: 'solid', count: 4 },
      { shape: 'circle', rotation: 0, fill: 'striped', count: 3 },
      { shape: 'circle', rotation: 0, fill: 'outline', count: 2 },
      { shape: 'circle', rotation: 0, fill: 'solid', isQuestionMark: true },
    ],
    options: [
      { key: 'A', cell: { shape: 'circle', rotation: 0, fill: 'outline', count: 1 } },
      { key: 'B', cell: { shape: 'circle', rotation: 0, fill: 'solid', count: 2 } },
      { key: 'C', cell: { shape: 'circle', rotation: 0, fill: 'solid', count: 1 } },
      { key: 'D', cell: { shape: 'diamond', rotation: 0, fill: 'solid', count: 1 } },
      { key: 'E', cell: { shape: 'circle', rotation: 0, fill: 'striped', count: 1 } },
    ],
    correctOption: 'C',
    explanation:
      'Jumlah lingkaran berkurang 1 setiap langkah (4 → 3 → 2 → 1) sementara pola isi berputar: Penuh → Bergaris → Garis luar → Penuh. Maka jawaban tepat adalah 1 lingkaran penuh (C).',
  },
  {
    id: 'spa-11',
    subtopic: 'Serial Gambar · Pergerakan Titik Berlawanan Jarum Jam',
    prompt: 'Amati perpindahan titik di sisi belah ketupat untuk menentukan posisi berikutnya.',
    visualCells: [
      { shape: 'diamond', rotation: 0, fill: 'outline', innerDot: true, dotPosition: 'top' },
      { shape: 'diamond', rotation: 0, fill: 'outline', innerDot: true, dotPosition: 'left' },
      { shape: 'diamond', rotation: 0, fill: 'outline', innerDot: true, dotPosition: 'bottom' },
      { shape: 'diamond', rotation: 0, fill: 'outline', isQuestionMark: true },
    ],
    options: [
      { key: 'A', cell: { shape: 'diamond', rotation: 0, fill: 'outline', innerDot: true, dotPosition: 'top' } },
      { key: 'B', cell: { shape: 'diamond', rotation: 0, fill: 'solid', innerDot: true, dotPosition: 'right' } },
      { key: 'C', cell: { shape: 'diamond', rotation: 0, fill: 'outline', innerDot: true, dotPosition: 'center' } },
      { key: 'D', cell: { shape: 'diamond', rotation: 0, fill: 'outline', innerDot: true, dotPosition: 'right' } },
      { key: 'E', cell: { shape: 'square', rotation: 0, fill: 'outline', innerDot: true, dotPosition: 'right' } },
    ],
    correctOption: 'D',
    explanation:
      'Titik berpindah 90° berlawanan arah jarum jam: Atas → Kiri → Bawah → Kanan, sedangkan bentuk belah ketupat garis luar tetap konstan (D).',
  },
  {
    id: 'spa-12',
    subtopic: 'Ketidaksamaan Figural · Kelompok Bentuk',
    prompt: 'Pilih satu gambar yang TIDAK termasuk kelompok bangun yang sama meskipun dirotasikan.',
    visualCells: [],
    options: [
      { key: 'A', cell: { shape: 'diamond', rotation: 0, fill: 'striped' } },
      { key: 'B', cell: { shape: 'diamond', rotation: 45, fill: 'striped' } },
      { key: 'C', cell: { shape: 'diamond', rotation: 90, fill: 'striped' } },
      { key: 'D', cell: { shape: 'diamond', rotation: 135, fill: 'striped' } },
      { key: 'E', cell: { shape: 'triangle', rotation: 0, fill: 'striped' } },
    ],
    correctOption: 'E',
    explanation:
      'Opsi A, B, C, dan D adalah bangun belah ketupat (4 sisi) berarsir yang hanya berbeda sudut putarnya. Opsi E adalah segitiga (3 sisi).',
  },
  {
    id: 'spa-13',
    subtopic: 'Serial Gambar · Poligon & Titik Searah Jarum Jam',
    prompt: 'Gabungkan aturan pertambahan sisi poligon dengan pergerakan titik searah jarum jam.',
    visualCells: [
      { shape: 'triangle', rotation: 0, fill: 'outline', innerDot: true, dotPosition: 'top' },
      { shape: 'square', rotation: 0, fill: 'outline', innerDot: true, dotPosition: 'right' },
      { shape: 'pentagon', rotation: 0, fill: 'outline', innerDot: true, dotPosition: 'bottom' },
      { shape: 'hexagon', rotation: 0, fill: 'outline', isQuestionMark: true },
    ],
    options: [
      { key: 'A', cell: { shape: 'hexagon', rotation: 0, fill: 'outline', innerDot: true, dotPosition: 'left' } },
      { key: 'B', cell: { shape: 'hexagon', rotation: 0, fill: 'outline', innerDot: true, dotPosition: 'right' } },
      { key: 'C', cell: { shape: 'hexagon', rotation: 0, fill: 'solid', innerDot: true, dotPosition: 'left' } },
      { key: 'D', cell: { shape: 'pentagon', rotation: 0, fill: 'outline', innerDot: true, dotPosition: 'left' } },
      { key: 'E', cell: { shape: 'circle', rotation: 0, fill: 'outline', innerDot: true, dotPosition: 'left' } },
    ],
    correctOption: 'A',
    explanation:
      'Jumlah sisi bertambah (3 → 4 → 5 → 6 segienam), sedangkan posisi titik bergerak searah jarum jam: Atas → Kanan → Bawah → Kiri (A).',
  },
  {
    id: 'spa-14',
    subtopic: 'Serial Gambar · Rotasi & Kuantitas Segitiga',
    prompt: 'Tentukan kotak keempat dengan memperhatikan arah rotasi, jumlah segitiga, dan warna isiannya.',
    visualCells: [
      { shape: 'triangle', rotation: 0, fill: 'solid', count: 1 },
      { shape: 'triangle', rotation: 90, fill: 'outline', count: 2 },
      { shape: 'triangle', rotation: 180, fill: 'solid', count: 3 },
      { shape: 'triangle', rotation: 270, fill: 'outline', isQuestionMark: true },
    ],
    options: [
      { key: 'A', cell: { shape: 'triangle', rotation: 270, fill: 'solid', count: 4 } },
      { key: 'B', cell: { shape: 'triangle', rotation: 90, fill: 'outline', count: 4 } },
      { key: 'C', cell: { shape: 'triangle', rotation: 270, fill: 'outline', count: 4 } },
      { key: 'D', cell: { shape: 'triangle', rotation: 180, fill: 'outline', count: 4 } },
      { key: 'E', cell: { shape: 'triangle', rotation: 270, fill: 'outline', count: 3 } },
    ],
    correctOption: 'C',
    explanation:
      'Segitiga berputar +90° searah jarum jam (0° → 90° → 180° → 270°), jumlahnya naik 1..4, dan isinya bergantian Penuh → Garis luar → Penuh → Garis luar (C).',
  },
  {
    id: 'spa-15',
    subtopic: 'Ketidaksamaan Figural · Posisi Titik',
    prompt: 'Empat gambar meletakkan titik di tepi sisi bingkai; manakah satu gambar yang menyimpang?',
    visualCells: [],
    options: [
      { key: 'A', cell: { shape: 'circle', rotation: 0, fill: 'outline', innerDot: true, dotPosition: 'top' } },
      { key: 'B', cell: { shape: 'circle', rotation: 0, fill: 'outline', innerDot: true, dotPosition: 'right' } },
      { key: 'C', cell: { shape: 'circle', rotation: 0, fill: 'outline', innerDot: true, dotPosition: 'center' } },
      { key: 'D', cell: { shape: 'circle', rotation: 0, fill: 'outline', innerDot: true, dotPosition: 'bottom' } },
      { key: 'E', cell: { shape: 'circle', rotation: 0, fill: 'outline', innerDot: true, dotPosition: 'left' } },
    ],
    correctOption: 'C',
    explanation:
      'Pada opsi A, B, D, dan E titik berada di tepi bingkai (atas, kanan, bawah, kiri). Hanya opsi C yang menempatkan titik tepat di tengah lingkaran.',
  },
  {
    id: 'spa-16',
    subtopic: 'Serial Gambar · Pembalikan 180° & Siklus Corak',
    prompt: 'Amati pembalikan arah panah diagonal sekaligus perubahan coraknya pada lima langkah berikut.',
    visualCells: [
      { shape: 'arrow', rotation: 45, fill: 'solid' },
      { shape: 'arrow', rotation: 225, fill: 'outline' },
      { shape: 'arrow', rotation: 45, fill: 'striped' },
      { shape: 'arrow', rotation: 225, fill: 'solid' },
      { shape: 'arrow', rotation: 45, fill: 'outline', isQuestionMark: true },
    ],
    options: [
      { key: 'A', cell: { shape: 'arrow', rotation: 45, fill: 'solid' } },
      { key: 'B', cell: { shape: 'arrow', rotation: 225, fill: 'outline' } },
      { key: 'C', cell: { shape: 'arrow', rotation: 45, fill: 'striped' } },
      { key: 'D', cell: { shape: 'arrow', rotation: 45, fill: 'outline' } },
      { key: 'E', cell: { shape: 'arrow', rotation: 135, fill: 'outline' } },
    ],
    correctOption: 'D',
    explanation:
      'Arah panah berbolak-balik 180° (45° → 225° → 45° → 225° → 45°). Corak isiannya berputar 3 langkah: Penuh → Garis luar → Bergaris → Penuh → Garis luar (D).',
  },
  {
    id: 'spa-17',
    subtopic: 'Serial Gambar · Rotasi Persegi & Arsiran',
    prompt: 'Tentukan gambar keempat mengikuti perubahan sudut persegi dan corak isiannya.',
    visualCells: [
      { shape: 'square', rotation: 0, fill: 'outline', innerDot: true, dotPosition: 'center' },
      { shape: 'square', rotation: 45, fill: 'striped', innerDot: true, dotPosition: 'center' },
      { shape: 'square', rotation: 0, fill: 'outline', innerDot: true, dotPosition: 'center' },
      { shape: 'square', rotation: 45, fill: 'striped', isQuestionMark: true },
    ],
    options: [
      { key: 'A', cell: { shape: 'square', rotation: 45, fill: 'outline', innerDot: true, dotPosition: 'center' } },
      { key: 'B', cell: { shape: 'square', rotation: 0, fill: 'striped', innerDot: true, dotPosition: 'center' } },
      { key: 'C', cell: { shape: 'square', rotation: 45, fill: 'striped', innerDot: false } },
      { key: 'D', cell: { shape: 'square', rotation: 45, fill: 'solid', innerDot: true, dotPosition: 'center' } },
      { key: 'E', cell: { shape: 'square', rotation: 45, fill: 'striped', innerDot: true, dotPosition: 'center' } },
    ],
    correctOption: 'E',
    explanation:
      'Sudut persegi bergantian 0° dan 45°, corak bergantian Garis luar dan Bergaris, serta selalu memiliki titik pusat di tengah (E).',
  },
  {
    id: 'spa-18',
    subtopic: 'Ketidaksamaan Figural · Jumlah Elemen',
    prompt: 'Temukan satu kotak yang memiliki jumlah elemen berbeda dari empat kotak lainnya.',
    visualCells: [],
    options: [
      { key: 'A', cell: { shape: 'triangle', rotation: 0, fill: 'solid', count: 3 } },
      { key: 'B', cell: { shape: 'square', rotation: 0, fill: 'solid', count: 3 } },
      { key: 'C', cell: { shape: 'circle', rotation: 0, fill: 'solid', count: 3 } },
      { key: 'D', cell: { shape: 'diamond', rotation: 0, fill: 'solid', count: 2 } },
      { key: 'E', cell: { shape: 'pentagon', rotation: 0, fill: 'solid', count: 3 } },
    ],
    correctOption: 'D',
    explanation:
      'Pilihan A, B, C, dan E semuanya memuat 3 buah bangun berwarna penuh, sedangkan pilihan D hanya memuat 2 buah bangun.',
  },
  {
    id: 'spa-19',
    subtopic: 'Serial Gambar · Penambahan Persegi & Titik',
    prompt: 'Amati pertambahan jumlah persegi serta pergeseran posisi titik untuk menentukan langkah keempat.',
    visualCells: [
      { shape: 'square', rotation: 0, fill: 'outline', count: 1, innerDot: true, dotPosition: 'left' },
      { shape: 'square', rotation: 0, fill: 'outline', count: 2, innerDot: true, dotPosition: 'top' },
      { shape: 'square', rotation: 0, fill: 'outline', count: 3, innerDot: true, dotPosition: 'right' },
      { shape: 'square', rotation: 0, fill: 'outline', isQuestionMark: true },
    ],
    options: [
      { key: 'A', cell: { shape: 'square', rotation: 0, fill: 'outline', count: 4, innerDot: true, dotPosition: 'bottom' } },
      { key: 'B', cell: { shape: 'square', rotation: 0, fill: 'outline', count: 4, innerDot: true, dotPosition: 'top' } },
      { key: 'C', cell: { shape: 'square', rotation: 0, fill: 'solid', count: 4, innerDot: true, dotPosition: 'bottom' } },
      { key: 'D', cell: { shape: 'square', rotation: 0, fill: 'outline', count: 3, innerDot: true, dotPosition: 'bottom' } },
      { key: 'E', cell: { shape: 'diamond', rotation: 0, fill: 'outline', count: 4, innerDot: true, dotPosition: 'bottom' } },
    ],
    correctOption: 'A',
    explanation:
      'Jumlah persegi bertambah satu per langkah (1 → 2 → 3 → 4) dan titik berpindah searah jarum jam: Kiri → Atas → Kanan → Bawah (A).',
  },
  {
    id: 'spa-20',
    subtopic: 'Serial Gambar · Rotasi Segilima 36 Derajat',
    prompt: 'Hitung pertambahan sudut rotasi segilima dan siklus corak isiannya.',
    visualCells: [
      { shape: 'pentagon', rotation: 0, fill: 'outline' },
      { shape: 'pentagon', rotation: 36, fill: 'striped' },
      { shape: 'pentagon', rotation: 72, fill: 'solid' },
      { shape: 'pentagon', rotation: 108, fill: 'outline' },
      { shape: 'pentagon', rotation: 144, fill: 'striped', isQuestionMark: true },
    ],
    options: [
      { key: 'A', cell: { shape: 'pentagon', rotation: 144, fill: 'solid' } },
      { key: 'B', cell: { shape: 'pentagon', rotation: 144, fill: 'striped' } },
      { key: 'C', cell: { shape: 'pentagon', rotation: 180, fill: 'striped' } },
      { key: 'D', cell: { shape: 'pentagon', rotation: 144, fill: 'outline' } },
      { key: 'E', cell: { shape: 'hexagon', rotation: 144, fill: 'striped' } },
    ],
    correctOption: 'B',
    explanation:
      'Sudut segilima bertambah +36° setiap langkah (0° → 36° → 72° → 108° → 144°) dengan siklus isi: Garis luar → Bergaris → Penuh → Garis luar → Bergaris (B).',
  },
  {
    id: 'spa-21',
    subtopic: 'Ketidaksamaan Figural · Arah Sumbu Utama',
    prompt: 'Empat panah mengarah ke empat penjuru mata angin utama; manakah satu yang berbeda?',
    visualCells: [],
    options: [
      { key: 'A', cell: { shape: 'arrow', rotation: 0, fill: 'outline' } },
      { key: 'B', cell: { shape: 'arrow', rotation: 90, fill: 'outline' } },
      { key: 'C', cell: { shape: 'arrow', rotation: 180, fill: 'outline' } },
      { key: 'D', cell: { shape: 'arrow', rotation: 270, fill: 'outline' } },
      { key: 'E', cell: { shape: 'arrow', rotation: 45, fill: 'solid' } },
    ],
    correctOption: 'E',
    explanation:
      'Opsi A, B, C, dan D merupakan panah garis luar pada sudut siku (0°, 90°, 180°, 270°). Hanya opsi E yang mengarah diagonal (45°) serta berisi penuh.',
  },
  {
    id: 'spa-22',
    subtopic: 'Serial Gambar · Siklus Tiga Bangun & Kuantitas',
    prompt: 'Amati siklus bentuk (Lingkaran → Belah Ketupat → Segienam) dan perubahan jumlah elemennya.',
    visualCells: [
      { shape: 'circle', rotation: 0, fill: 'striped', count: 1 },
      { shape: 'diamond', rotation: 0, fill: 'striped', count: 2 },
      { shape: 'hexagon', rotation: 0, fill: 'striped', count: 3 },
      { shape: 'circle', rotation: 0, fill: 'striped', count: 4 },
      { shape: 'diamond', rotation: 0, fill: 'striped', isQuestionMark: true },
    ],
    options: [
      { key: 'A', cell: { shape: 'hexagon', rotation: 0, fill: 'striped', count: 1 } },
      { key: 'B', cell: { shape: 'diamond', rotation: 0, fill: 'striped', count: 2 } },
      { key: 'C', cell: { shape: 'diamond', rotation: 0, fill: 'striped', count: 1 } },
      { key: 'D', cell: { shape: 'diamond', rotation: 0, fill: 'outline', count: 1 } },
      { key: 'E', cell: { shape: 'circle', rotation: 0, fill: 'striped', count: 1 } },
    ],
    correctOption: 'C',
    explanation:
      'Bentuk berulang dalam siklus 3 (Lingkaran → Belah Ketupat → Segienam → Lingkaran → Belah Ketupat). Jumlah elemen berputar 1 → 2 → 3 → 4 → kembali ke 1 dengan corak bergaris (C).',
  },
  {
    id: 'spa-23',
    subtopic: 'Serial Gambar · Pencerminan Vertikal Segitiga',
    prompt: 'Perhatikan orientasi segitiga atas-bawah, posisi titik, serta perubahan tekstur pada tiap langkah.',
    visualCells: [
      { shape: 'triangle', rotation: 0, fill: 'outline', innerDot: true, dotPosition: 'top' },
      { shape: 'triangle', rotation: 180, fill: 'striped', innerDot: true, dotPosition: 'bottom' },
      { shape: 'triangle', rotation: 0, fill: 'solid', innerDot: true, dotPosition: 'top' },
      { shape: 'triangle', rotation: 180, fill: 'outline', isQuestionMark: true },
    ],
    options: [
      { key: 'A', cell: { shape: 'triangle', rotation: 180, fill: 'outline', innerDot: true, dotPosition: 'bottom' } },
      { key: 'B', cell: { shape: 'triangle', rotation: 0, fill: 'outline', innerDot: true, dotPosition: 'bottom' } },
      { key: 'C', cell: { shape: 'triangle', rotation: 180, fill: 'solid', innerDot: true, dotPosition: 'bottom' } },
      { key: 'D', cell: { shape: 'triangle', rotation: 180, fill: 'outline', innerDot: true, dotPosition: 'top' } },
      { key: 'E', cell: { shape: 'triangle', rotation: 90, fill: 'outline', innerDot: true, dotPosition: 'bottom' } },
    ],
    correctOption: 'A',
    explanation:
      'Segitiga dan titiknya selalu membalik 180° (Atas → Bawah → Atas → Bawah), dan pola isiannya mengikuti urutan Garis luar → Bergaris → Penuh → Garis luar (A).',
  },
  {
    id: 'spa-24',
    subtopic: 'Ketidaksamaan Figural · Kelengkapan Titik Pusat',
    prompt: 'Temukan satu gambar yang tidak memenuhi syarat kelengkapan elemen seperti empat gambar lainnya.',
    visualCells: [],
    options: [
      { key: 'A', cell: { shape: 'hexagon', rotation: 0, fill: 'outline', innerDot: true, dotPosition: 'center' } },
      { key: 'B', cell: { shape: 'pentagon', rotation: 0, fill: 'outline', innerDot: true, dotPosition: 'center' } },
      { key: 'C', cell: { shape: 'square', rotation: 0, fill: 'outline', innerDot: true, dotPosition: 'center' } },
      { key: 'D', cell: { shape: 'triangle', rotation: 0, fill: 'outline', innerDot: false } },
      { key: 'E', cell: { shape: 'diamond', rotation: 0, fill: 'outline', innerDot: true, dotPosition: 'center' } },
    ],
    correctOption: 'D',
    explanation:
      'Empat bangun datar lainnya (A, B, C, E) memiliki titik di bagian tengah bangun, sedangkan opsi D (segitiga) kosong tanpa titik tengah.',
  },
  {
    id: 'spa-25',
    subtopic: 'Serial Gambar · Kombinasi Rotasi, Jumlah & Corak',
    prompt: 'Tentukan gambar keempat dengan menggabungkan rotasi +90°, pertambahan jumlah panah, dan perubahan corak.',
    visualCells: [
      { shape: 'arrow', rotation: 0, fill: 'outline', count: 1 },
      { shape: 'arrow', rotation: 90, fill: 'striped', count: 2 },
      { shape: 'arrow', rotation: 180, fill: 'solid', count: 3 },
      { shape: 'arrow', rotation: 270, fill: 'outline', isQuestionMark: true },
    ],
    options: [
      { key: 'A', cell: { shape: 'arrow', rotation: 270, fill: 'solid', count: 4 } },
      { key: 'B', cell: { shape: 'arrow', rotation: 270, fill: 'outline', count: 4 } },
      { key: 'C', cell: { shape: 'arrow', rotation: 0, fill: 'outline', count: 4 } },
      { key: 'D', cell: { shape: 'arrow', rotation: 270, fill: 'outline', count: 3 } },
      { key: 'E', cell: { shape: 'arrow', rotation: 90, fill: 'outline', count: 4 } },
    ],
    correctOption: 'B',
    explanation:
      'Panah berputar +90° (0° → 90° → 180° → 270°), jumlahnya naik 1..4, dan isinya mengikuti siklus Garis luar → Bergaris → Penuh → Garis luar (B).',
  },
];

// ==================== EPPS 225-PAIR STANDARD INVENTORY ====================
const EPPS_STATEMENTS_BY_DIMENSION: Record<PersonalityDimension, string[]> = {
  Ketelitian: [
    'Saya memeriksa ulang setiap rincian angka sebelum menyerahkan laporan.',
    'Saya lebih puas jika pekerjaan selesai rapi sesuai SOP tanpa kekeliruan kecil.',
    'Saya segera mencatat poin koreksi secara sistematis agar kesalahan tidak terulang.',
    'Saya meneliti kelengkapan dokumen pendukung satu per satu secara cermat.',
    'Saya memastikan format, ejaan, dan data valid sebelum dokumen dipublikasikan.',
    'Saya telaten mengaudit data mentah hingga menemukan kejanggalan terkecil.',
    'Saya menyusun daftar periksa tertulis sebelum memulai tugas administratif penting.',
    'Saya selalu mencocokkan instruksi atasan dengan prosedur resmi sebelum eksekusi.',
    'Saya menata berkas dan arsip kerja berdasarkan kode kronologis yang jelas.',
    'Saya tidak ragu meninjau kembali hitungan meski hasil awal tampak sudah tepat.',
    'Saya menjaga konsistensi pencatatan log harian secara tertib dan tepat waktu.',
    'Saya memverifikasi ulang identitas dan lampiran pemohon sebelum menyetujui berkas.',
    'Saya lebih memilih bekerja sedikit lebih hati-hati daripada terburu-buru lalu salah.',
    'Saya memisahkan data primer dan catatan tambahan agar mudah ditelusuri kembali.',
    'Saya memperhatikan detail kecil pada jadwal dan angka agar tidak menimbulkan selisih.',
  ],
  Kepemimpinan: [
    'Saya mengambil inisiatif membagi tugas saat kelompok tampak ragu bergerak.',
    'Saya berani bertanggung jawab penuh ketika tim menghadapi evaluasi pimpinan.',
    'Saya cenderung mengarahkan jalannya diskusi agar langsung fokus pada solusi.',
    'Saya terbiasa menyusun prioritas tim dan memantau progres setiap anggota.',
    'Saya siap menjadi pengambil keputusan saat situasi membutuhkan ketegasan cepat.',
    'Saya menyukai peran mengoordinasi proyek strategis lintas bagian.',
    'Saya aktif memotivasi rekan kerja yang mulai kehilangan fokus di tengah tugas berat.',
    'Saya menetapkan target waktu yang jelas agar seluruh anggota memahami perannya.',
    'Saya berani menyampaikan sikap tegas ketika terjadi pelanggaran aturan tim.',
    'Saya merancang pembagian jadwal piket dan tanggung jawab lapangan secara adil.',
    'Saya bersedia memimpin paparan rencana kegiatan di hadapan atasan maupun tim.',
    'Saya segera mengambil alih koordinasi apabila terjadi kebuntuan komunikasi di lapangan.',
    'Saya menilai kinerja tim secara objektif berdasarkan kontribusi dan disiplin.',
    'Saya mendorong rekan satu regu untuk melampaui standar target minimum.',
    'Saya siap berdiri di garis depan untuk menjelaskan keputusan tim kepada pihak luar.',
  ],
  Kolaborasi: [
    'Saya nyaman mendengarkan masukan rekan kerja sebelum mengambil keputusan.',
    'Saya suka menjaga suasana kerja tetap harmonis dan saling membantu.',
    'Saya terdorong menyelaraskan berbagai kepentingan unit agar target bersama tercapai.',
    'Saya mudah beradaptasi dalam tim lintas bidang dengan karakter rekan yang beragam.',
    'Saya senang berbagi pengetahuan teknis agar seluruh anggota tim berkembang bersama.',
    'Saya mengutamakan konsultasi tim agar keputusan mendapat dukungan luas.',
    'Saya proaktif menawarkan bantuan saat melihat rekan satu tim kewalahan dengan bebannya.',
    'Saya menjaga komunikasi terbuka antarbagian agar tidak terjadi tumpang tindih tugas.',
    'Saya menghargai pendapat anggota baru selama argumennya relevan dengan tujuan bersama.',
    'Saya bersedia menyesuaikan cara kerja pribadi demi kelancaran ritme kelompok.',
    'Saya aktif membangun kepercayaan antarunit agar koordinasi berjalan tanpa hambatan.',
    'Saya memilih berdiskusi secara kekeluargaan terlebih dahulu saat muncul perbedaan teknis.',
    'Saya merasa hasil kerja tim jauh lebih kuat ketika semua pihak dilibatkan sejak awal.',
    'Saya senang memfasilitasi kerja sama antara petugas lapangan dan bagian administrasi.',
    'Saya menjaga kesantunan komunikasi kepada rekan sejawat maupun masyarakat umum.',
  ],
  Ketahanan: [
    'Saya tetap tenang dan terstruktur meski tenggat waktu dimajukan mendadak.',
    'Saya tidak mudah panik ketika menerima banyak komplain atau tekanan sekaligus.',
    'Saya konsisten menjaga fokus meskipun menghadapi pekerjaan berulang yang panjang.',
    'Saya mampu memulihkan semangat kerja dengan cepat setelah menghadapi kendala berat.',
    'Saya mampu bekerja stabil di bawah target ketat tanpa menurunkan kualitas.',
    'Saya tetap objektif dan kepala dingin saat menghadapi perbedaan pendapat tajam.',
    'Saya menjaga ketahanan fisik dan mental saat bertugas dalam shift panjang di lapangan.',
    'Saya tidak mudah terpecah konsentrasinya walau suasana ruangan cukup ramai.',
    'Saya menganggap kritik keras dari atasan sebagai bahan perbaikan kinerja, bukan beban.',
    'Saya tetap menyelesaikan antrean layanan dengan ramah meski jam kerja hampir usai.',
    'Saya mampu menjaga kecepatan kerja yang konsisten dari awal hingga akhir sesi ujian.',
    'Saya cepat menyesuaikan rencana cadangan ketika kondisi lapangan berubah tiba-tiba.',
    'Saya tetap disiplin menjalankan prosedur walaupun tidak ada pengawasan langsung.',
    'Saya mampu mengendalikan emosi saat berhadapan dengan situasi darurat atau mendesak.',
    'Saya sanggup bertahan pada tugas rutin berintensitas tinggi tanpa mudah merasa bosan.',
  ],
};

const DIMENSION_PAIR_COMBOS: [PersonalityDimension, PersonalityDimension][] = [
  ['Ketelitian', 'Kepemimpinan'],
  ['Kolaborasi', 'Ketahanan'],
  ['Ketelitian', 'Kolaborasi'],
  ['Kepemimpinan', 'Ketahanan'],
  ['Kolaborasi', 'Kepemimpinan'],
  ['Ketahanan', 'Ketelitian'],
];

/**
 * Generates standard 225-pair EPPS forced-choice inventory:
 * - 216 balanced cross-dimension pairs (each of the 4 dimensions appears 108 times, evenly split A/B)
 * - 9 consistency verification pairs (indices 216..224 matching 9 spread base pairs with swapped A/B)
 */
export const EPPS_CONSISTENCY_PAIR_MAP: { checkIndex: number; baseIndex: number }[] = [
  { checkIndex: 216, baseIndex: 0 },
  { checkIndex: 217, baseIndex: 24 },
  { checkIndex: 218, baseIndex: 52 },
  { checkIndex: 219, baseIndex: 78 },
  { checkIndex: 220, baseIndex: 105 },
  { checkIndex: 221, baseIndex: 132 },
  { checkIndex: 222, baseIndex: 158 },
  { checkIndex: 223, baseIndex: 184 },
  { checkIndex: 224, baseIndex: 208 },
];

function buildStandardEpps225Pairs(): PersonalityPair[] {
  const crossPairs: PersonalityPair[] = [];

  // Build 36 rounds × 6 combos = 216 balanced forced-choice pairs
  for (let round = 0; round < 36; round++) {
    for (let cIdx = 0; cIdx < DIMENSION_PAIR_COMBOS.length; cIdx++) {
      const [dim1, dim2] = DIMENSION_PAIR_COMBOS[cIdx];
      const idx1 = (round + cIdx) % 15;
      const idx2 = (round * 2 + Math.floor(round / 15) + cIdx) % 15;
      const flip = (round + cIdx) % 2 === 1;

      const opt1 = { text: EPPS_STATEMENTS_BY_DIMENSION[dim1][idx1], dimension: dim1 };
      const opt2 = { text: EPPS_STATEMENTS_BY_DIMENSION[dim2][idx2], dimension: dim2 };

      crossPairs.push({
        id: `epps-${String(crossPairs.length + 1).padStart(3, '0')}`,
        optionA: flip ? opt2 : opt1,
        optionB: flip ? opt1 : opt2,
      });
    }
  }

  // Append 9 consistency check pairs (swapping A and B from base indices) to reach exact 225 pairs
  EPPS_CONSISTENCY_PAIR_MAP.forEach(({ baseIndex }, idx) => {
    const base = crossPairs[baseIndex];
    crossPairs.push({
      id: `epps-${String(217 + idx).padStart(3, '0')}`,
      optionA: base.optionB,
      optionB: base.optionA,
    });
  });

  return crossPairs;
}

export const PERSONALITY_PAIRS: PersonalityPair[] = buildStandardEpps225Pairs();

export function generateKraepelinColumns(columnCount: number, digitsPerColumn = 30): number[][] {
  const columns: number[][] = [];
  for (let c = 0; c < columnCount; c++) {
    const col: number[] = [];
    for (let r = 0; r < digitsPerColumn; r++) {
      // Digits 1-9 for authentic Kraepelin rapid addition
      col.push(Math.floor(Math.random() * 9) + 1);
    }
    columns.push(col);
  }
  return columns;
}
