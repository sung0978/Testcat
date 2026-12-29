export type SKDCategory =
  | 'TWK'
  | 'TIU'
  | 'TKP'
  | 'PU_POLRI'
  | 'WK_POLRI'
  | 'NUM_POLRI'
  | 'ING_POLRI'
  | 'PSI_POLRI'
  | 'WK_TNI'
  | 'MTK_TNI'
  | 'IND_TNI'
  | 'ING_TNI'
  | 'PSI_TNI';

export type OptionKey = 'A' | 'B' | 'C' | 'D' | 'E';

export type ExamMode = 'cat' | 'study';

export type ExamTrack = 'cpns' | 'polri' | 'tni';

export type ScoringSystem = 'bkn_skd' | 'polri_scale100' | 'tni_scale100';

export type ExamPackageId =
  | 'free_trial_cpns'
  | 'free_trial_polri'
  | 'free_trial_tni'
  | 'skd_terpadu'
  | 'drill_twk'
  | 'drill_tiu'
  | 'drill_tkp'
  | 'polri_akademik_penuh'
  | 'polri_pu'
  | 'polri_wk'
  | 'polri_numerik'
  | 'polri_inggris'
  | 'polri_psikologi_kecerdasan'
  | 'tni_akademik_penuh'
  | 'tni_wk'
  | 'tni_mtk'
  | 'tni_ind'
  | 'tni_ing'
  | 'tni_psikologi_kecerdasan';

export interface SKDOption {
  key: OptionKey;
  text: string;
}

export interface SKDQuestion {
  id: string;
  category: SKDCategory;
  subtopic: string;
  prompt: string;
  options: SKDOption[];
  /** For objective multiple choice (TWK, TIU, Polri Academic & Intelligence) */
  correctOption?: OptionKey;
  /** For TKP: score 1-5 per option */
  tkpScores?: Record<OptionKey, number>;
  explanation: string;
  referenceNote?: string;
}

export interface ExamPackage {
  id: ExamPackageId;
  track: ExamTrack;
  scoringSystem: ScoringSystem;
  title: string;
  subtitle: string;
  durationMinutes: number;
  categories: SKDCategory[];
  questionCount: number;
  passingGrades: Partial<Record<SKDCategory, number>>;
  isFreeTrial?: boolean;
  perCategoryLimit?: number;
  perCategoryLimits?: Partial<Record<SKDCategory, number>>;
}

export interface CategoryBreakdown {
  category: SKDCategory;
  score: number;
  maxScore: number;
  passingGrade: number;
  passed: boolean;
  answeredCount: number;
  totalQuestions: number;
  correctOrMaxCount: number;
}

export interface ExamAttempt {
  id: string;
  packageId: ExamPackageId;
  track: ExamTrack;
  scoringSystem: ScoringSystem;
  packageTitle: string;
  mode: ExamMode;
  isFreeTrial?: boolean;
  completedAt: string;
  durationSecondsUsed: number;
  totalDurationSeconds: number;
  questionIds: string[];
  answers: Record<string, OptionKey>;
  flaggedIds: string[];
  totalScore: number;
  maxTotalScore: number;
  passedAllThresholds: boolean;
  breakdowns: CategoryBreakdown[];
}

export interface EnrolledPlan {
  fullName: string;
  whatsapp: string;
  targetTrack: ExamTrack;
  paymentMethod: 'QRIS' | 'Virtual Account' | 'E-Wallet';
  registeredAt: string;
}

export type LicenseTier = 'free' | 'paid';
export type LicenseStatus = 'active' | 'revoked';
export type LicenseRequestStatus = 'pending' | 'approved' | 'rejected';

export interface UserAccountRecord {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string;
  whatsapp: string;
  targetTrack: ExamTrack;
  licenseTier: LicenseTier;
  licenseStatus: LicenseStatus;
  licenseDurationDays: number;
  licenseExpiresAt: Date | null;
  licenseNote: string;
  updatedBy: string;
  createdAt: Date | null;
  updatedAt: Date | null;
}

export type PaymentMethod = 'Scalev' | 'QRIS' | 'Virtual Account' | 'E-Wallet';

export interface LicenseRequestRecord {
  id: string;
  userId: string;
  userEmail: string;
  fullName: string;
  whatsapp: string;
  targetTrack: ExamTrack;
  paymentMethod: PaymentMethod;
  scalevOrderId: string;
  amountIdr: number;
  status: LicenseRequestStatus;
  adminNote: string;
  createdAt: Date | null;
  updatedAt: Date | null;
}

export interface ScalevSettingsRecord {
  id: string;
  checkoutUrl: string;
  productName: string;
  adminWhatsapp: string;
  adminTelegram: string;
  checkoutNote: string;
  updatedBy: string;
  updatedAt: Date | null;
}

export interface LicenseGrantRecord {
  id: string;
  email: string;
  tier: LicenseTier;
  status: LicenseStatus;
  durationDays: number;
  expiresAt: Date | null;
  note: string;
  grantedBy: string;
  createdAt: Date | null;
  updatedAt: Date | null;
}

export interface AdminRoleRecord {
  uid: string;
  email: string;
  grantedBy: string;
  createdAt: Date | null;
}

export interface SpatialCellSpec {
  shape: 'triangle' | 'square' | 'pentagon' | 'hexagon' | 'circle' | 'diamond' | 'arrow';
  rotation: number;
  fill: 'solid' | 'outline' | 'striped';
  innerDot?: boolean;
  dotPosition?: 'top' | 'right' | 'bottom' | 'left' | 'center';
  count?: number;
  isQuestionMark?: boolean;
}

export interface SpatialQuestion {
  id: string;
  subtopic: string;
  prompt: string;
  visualCells: SpatialCellSpec[];
  options: {
    key: OptionKey;
    cell: SpatialCellSpec;
  }[];
  correctOption: OptionKey;
  explanation: string;
}

export interface KraepelinSessionResult {
  id: string;
  track?: ExamTrack;
  completedAt: string;
  durationMinutes: number;
  secondsPerColumn: number;
  columnStats: {
    columnIndex: number;
    attempted: number;
    correct: number;
  }[];
  totalAttempted: number;
  totalCorrect: number;
  accuracyPercent: number;
  speedPerMinute: number;
  consistencyNote: string;
}

export interface KecermatanSessionResult {
  id: string;
  track?: ExamTrack;
  completedAt: string;
  stimulusType: 'huruf' | 'angka' | 'simbol' | 'campuran';
  columnCount: number;
  itemsPerColumn: number;
  secondsPerColumn: number;
  columnStats: {
    columnIndex: number;
    attempted: number;
    correct: number;
  }[];
  totalAttempted: number;
  totalCorrect: number;
  accuracyPercent: number;
  polriScoreEstimate: number;
  consistencyNote: string;
}

export type PersonalityDimension = 'Ketelitian' | 'Kepemimpinan' | 'Kolaborasi' | 'Ketahanan';

export interface PersonalityPair {
  id: string;
  optionA: {
    text: string;
    dimension: PersonalityDimension;
  };
  optionB: {
    text: string;
    dimension: PersonalityDimension;
  };
}

export interface PersonalityResult {
  id: string;
  track?: ExamTrack;
  completedAt: string;
  scores: Record<PersonalityDimension, number>;
  dominantTrait: PersonalityDimension;
}

export const CATEGORY_LABELS: Record<SKDCategory, string> = {
  TWK: 'TWK',
  TIU: 'TIU',
  TKP: 'TKP',
  PU_POLRI: 'Pengetahuan Umum',
  WK_POLRI: 'Wawasan Kebangsaan',
  NUM_POLRI: 'Penalaran Numerik',
  ING_POLRI: 'Bahasa Inggris',
  PSI_POLRI: 'Kecerdasan Polri',
  WK_TNI: 'Wawasan Kebangsaan & Doktrin TNI',
  MTK_TNI: 'Matematika TNI',
  IND_TNI: 'Bahasa Indonesia TNI',
  ING_TNI: 'Bahasa Inggris TNI',
  PSI_TNI: 'Kecerdasan TNI',
};
