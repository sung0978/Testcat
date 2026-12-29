import { ExamPackage } from '../types/exam';

export const OFFICIAL_BKN_BENCHMARK = {
  TWK: { totalQuestions: 30, maxScore: 150, passingGrade: 65 },
  TIU: { totalQuestions: 35, maxScore: 175, passingGrade: 80 },
  TKP: { totalQuestions: 45, maxScore: 225, passingGrade: 166 },
  totalDurationMinutes: 100,
  totalQuestions: 110,
  maxScore: 550,
};

export const OFFICIAL_POLRI_BENCHMARK = {
  academicPerSubjectQuestions: 50,
  academicPerSubjectMinutes: 60,
  kecerdasanQuestions: 50,
  kecerdasanMinutes: 45,
  kecermatanColumns: 10,
  kecermatanItemsPerColumn: 50,
  kecermatanSecondsPerColumn: 60,
  passingGradeScale100: 61,
};

export const OFFICIAL_TNI_BENCHMARK = {
  academicPerSubjectQuestions: 50,
  academicPerSubjectMinutes: 60,
  kecerdasanQuestions: 50,
  kecerdasanMinutes: 45,
  passingGradeScale100: 60,
};

export const EXAM_PACKAGES: ExamPackage[] = [
  // ==================== FREE TRIAL PACKAGES (NO PEMBAHASAN & NO PSIKOTES) ====================
  {
    id: 'free_trial_cpns',
    track: 'cpns',
    scoringSystem: 'bkn_skd',
    isFreeTrial: true,
    perCategoryLimit: 10,
    title: 'Uji Coba Gratis SKD CPNS',
    subtitle:
      'Simulasi Mode CAT 30 soal pilihan (10 TWK, 10 TIU, 10 TKP) dengan skor akhir otomatis. Tidak tersedia pembahasan soal & akses Psikotes.',
    durationMinutes: 27,
    categories: ['TWK', 'TIU', 'TKP'],
    questionCount: 30,
    passingGrades: {
      TWK: 22,
      TIU: 23,
      TKP: 37,
    },
  },
  {
    id: 'free_trial_polri',
    track: 'polri',
    scoringSystem: 'polri_scale100',
    isFreeTrial: true,
    perCategoryLimits: {
      PU_POLRI: 8,
      WK_POLRI: 8,
      NUM_POLRI: 7,
      ING_POLRI: 7,
    },
    title: 'Uji Coba Gratis CAT Akademik Polri',
    subtitle:
      'Simulasi Mode CAT 30 soal pilihan (8 PU, 8 WK, 7 Numerik, 7 Inggris) skala 0–100. Tidak tersedia pembahasan soal & akses Psikotes.',
    durationMinutes: 36,
    categories: ['PU_POLRI', 'WK_POLRI', 'NUM_POLRI', 'ING_POLRI'],
    questionCount: 30,
    passingGrades: {
      PU_POLRI: 61,
      WK_POLRI: 61,
      NUM_POLRI: 61,
      ING_POLRI: 61,
    },
  },
  {
    id: 'free_trial_tni',
    track: 'tni',
    scoringSystem: 'tni_scale100',
    isFreeTrial: true,
    perCategoryLimits: {
      WK_TNI: 8,
      MTK_TNI: 8,
      IND_TNI: 7,
      ING_TNI: 7,
    },
    title: 'Uji Coba Gratis CAT Akademik TNI',
    subtitle:
      'Simulasi Mode CAT 30 soal pilihan (8 Doktrin TNI, 8 MTK, 7 B. Ind, 7 B. Ing) skala 0–100. Tidak tersedia pembahasan soal & akses Psikotes.',
    durationMinutes: 36,
    categories: ['WK_TNI', 'MTK_TNI', 'IND_TNI', 'ING_TNI'],
    questionCount: 30,
    passingGrades: {
      WK_TNI: 60,
      MTK_TNI: 60,
      IND_TNI: 60,
      ING_TNI: 60,
    },
  },

  // ==================== CPNS BKN PACKAGES ====================
  {
    id: 'skd_terpadu',
    track: 'cpns',
    scoringSystem: 'bkn_skd',
    title: 'Simulasi CAT SKD Standar BKN',
    subtitle:
      'Paket penuh 110 soal (30 TWK, 35 TIU, 45 TKP) dalam 100 menit sesuai aturan resmi ambang batas nasional BKN.',
    durationMinutes: 100,
    categories: ['TWK', 'TIU', 'TKP'],
    questionCount: 110,
    passingGrades: {
      TWK: OFFICIAL_BKN_BENCHMARK.TWK.passingGrade,
      TIU: OFFICIAL_BKN_BENCHMARK.TIU.passingGrade,
      TKP: OFFICIAL_BKN_BENCHMARK.TKP.passingGrade,
    },
  },
  {
    id: 'drill_twk',
    track: 'cpns',
    scoringSystem: 'bkn_skd',
    title: 'Latihan Terfokus TWK (Standar BKN)',
    subtitle: '30 soal Pilar Negara, Nasionalisme, Integritas, Bela Negara, dan Bahasa Indonesia baku.',
    durationMinutes: 27,
    categories: ['TWK'],
    questionCount: 30,
    passingGrades: {
      TWK: OFFICIAL_BKN_BENCHMARK.TWK.passingGrade,
    },
  },
  {
    id: 'drill_tiu',
    track: 'cpns',
    scoringSystem: 'bkn_skd',
    title: 'Latihan Terfokus TIU (Standar BKN)',
    subtitle: '35 soal penalaran verbal, silogisme, deret, aritmatika sosial, dan analisis kuantitatif.',
    durationMinutes: 32,
    categories: ['TIU'],
    questionCount: 35,
    passingGrades: {
      TIU: OFFICIAL_BKN_BENCHMARK.TIU.passingGrade,
    },
  },
  {
    id: 'drill_tkp',
    track: 'cpns',
    scoringSystem: 'bkn_skd',
    title: 'Latihan Terfokus TKP (Standar BKN)',
    subtitle: '45 soal skala 1–5 berbasis nilai ASN BerAKHLAK dengan target ambang batas resmi 166.',
    durationMinutes: 41,
    categories: ['TKP'],
    questionCount: 45,
    passingGrades: {
      TKP: OFFICIAL_BKN_BENCHMARK.TKP.passingGrade,
    },
  },

  // ==================== POLRI NATIONAL STANDARD PACKAGES ====================
  {
    id: 'polri_akademik_penuh',
    track: 'polri',
    scoringSystem: 'polri_scale100',
    title: 'Simulasi CAT Akademik Polri Penuh',
    subtitle:
      'Paket maraton 4 mata uji nasional: Pengetahuan Umum, Wawasan Kebangsaan, Numerik, dan Bahasa Inggris (200 Soal · 240 Menit).',
    durationMinutes: 240,
    categories: ['PU_POLRI', 'WK_POLRI', 'NUM_POLRI', 'ING_POLRI'],
    questionCount: 200,
    passingGrades: {
      PU_POLRI: 61,
      WK_POLRI: 61,
      NUM_POLRI: 61,
      ING_POLRI: 61,
    },
  },
  {
    id: 'polri_pu',
    track: 'polri',
    scoringSystem: 'polri_scale100',
    title: 'Akademik Polri: Pengetahuan Umum & UU Polri',
    subtitle: '50 soal UU No. 2/2002, Tribrata, Catur Prasetya, KUHAP, Kejahatan Siber, dan Pengetahuan Umum.',
    durationMinutes: 60,
    categories: ['PU_POLRI'],
    questionCount: 50,
    passingGrades: {
      PU_POLRI: 61,
    },
  },
  {
    id: 'polri_wk',
    track: 'polri',
    scoringSystem: 'polri_scale100',
    title: 'Akademik Polri: Wawasan Kebangsaan',
    subtitle: '50 soal Pancasila, UUD 1945, NKRI, Wawasan Nusantara, Sejarah Perjuangan, dan Integritas.',
    durationMinutes: 60,
    categories: ['WK_POLRI'],
    questionCount: 50,
    passingGrades: {
      WK_POLRI: 61,
    },
  },
  {
    id: 'polri_numerik',
    track: 'polri',
    scoringSystem: 'polri_scale100',
    title: 'Akademik Polri: Penalaran Numerik & Matematika',
    subtitle: '50 soal aritmatika, aljabar, eksponen, persamaan kuadrat, trigonometri dasar, dan logika hitungan.',
    durationMinutes: 60,
    categories: ['NUM_POLRI'],
    questionCount: 50,
    passingGrades: {
      NUM_POLRI: 61,
    },
  },
  {
    id: 'polri_inggris',
    track: 'polri',
    scoringSystem: 'polri_scale100',
    title: 'Akademik Polri: Bahasa Inggris',
    subtitle: '50 soal Grammar, Error Recognition, Vocabulary, dan Reading Comprehension lengkap dengan pembahasan.',
    durationMinutes: 60,
    categories: ['ING_POLRI'],
    questionCount: 50,
    passingGrades: {
      ING_POLRI: 61,
    },
  },
  {
    id: 'polri_psikologi_kecerdasan',
    track: 'polri',
    scoringSystem: 'polri_scale100',
    title: 'CAT Psikologi Polri: Kecerdasan & Ketelitian',
    subtitle: '50 soal verbal, deret, sandi kode, penalaran ruang, serta stabilitas emosi standar nilai MS ≥ 61.',
    durationMinutes: 45,
    categories: ['PSI_POLRI'],
    questionCount: 50,
    passingGrades: {
      PSI_POLRI: 61,
    },
  },

  // ==================== TNI NATIONAL STANDARD PACKAGES ====================
  {
    id: 'tni_akademik_penuh',
    track: 'tni',
    scoringSystem: 'tni_scale100',
    title: 'Simulasi Akademik TNI Penuh (Akmil / Bintara / Pa PK)',
    subtitle:
      'Paket maraton 4 mata uji nasional TNI: Wawasan Kebangsaan & Doktrin TNI, Matematika, Bahasa Indonesia, dan Bahasa Inggris (200 Soal · 240 Menit).',
    durationMinutes: 240,
    categories: ['WK_TNI', 'MTK_TNI', 'IND_TNI', 'ING_TNI'],
    questionCount: 200,
    passingGrades: {
      WK_TNI: 60,
      MTK_TNI: 60,
      IND_TNI: 60,
      ING_TNI: 60,
    },
  },
  {
    id: 'tni_wk',
    track: 'tni',
    scoringSystem: 'tni_scale100',
    title: 'Akademik TNI: Wawasan Kebangsaan & Doktrin TNI',
    subtitle:
      '50 soal UU TNI No. 34/2004, Sapta Marga, Sumpah Prajurit, 8 Wajib TNI, Sishankamrata, Sejarah TNI, dan Pilar Negara.',
    durationMinutes: 60,
    categories: ['WK_TNI'],
    questionCount: 50,
    passingGrades: {
      WK_TNI: 60,
    },
  },
  {
    id: 'tni_mtk',
    track: 'tni',
    scoringSystem: 'tni_scale100',
    title: 'Akademik TNI: Matematika & Penalaran Kuantitatif',
    subtitle: '50 soal aritmatika, aljabar, eksponen, persamaan kuadrat, geometri, trigonometri, dan logika hitungan.',
    durationMinutes: 60,
    categories: ['MTK_TNI'],
    questionCount: 50,
    passingGrades: {
      MTK_TNI: 60,
    },
  },
  {
    id: 'tni_ind',
    track: 'tni',
    scoringSystem: 'tni_scale100',
    title: 'Akademik TNI: Bahasa Indonesia (EYD V & Wacana)',
    subtitle: '50 soal EYD Edisi V, kata baku, kalimat efektif, makna imbuhan, sinonim/antonim, dan penalaran bacaan.',
    durationMinutes: 60,
    categories: ['IND_TNI'],
    questionCount: 50,
    passingGrades: {
      IND_TNI: 60,
    },
  },
  {
    id: 'tni_ing',
    track: 'tni',
    scoringSystem: 'tni_scale100',
    title: 'Akademik TNI: Bahasa Inggris',
    subtitle: '50 soal Grammar, Error Recognition, Vocabulary, dan Reading Comprehension lengkap dengan pembahasan.',
    durationMinutes: 60,
    categories: ['ING_TNI'],
    questionCount: 50,
    passingGrades: {
      ING_TNI: 60,
    },
  },
  {
    id: 'tni_psikologi_kecerdasan',
    track: 'tni',
    scoringSystem: 'tni_scale100',
    title: 'Psikologi TNI: Kecerdasan & Kesiapan Mental',
    subtitle: '50 soal verbal, deret, sandi kode, penalaran ruang, serta disiplin keprajuritan standar MS ≥ 60.',
    durationMinutes: 45,
    categories: ['PSI_TNI'],
    questionCount: 50,
    passingGrades: {
      PSI_TNI: 60,
    },
  },
];
