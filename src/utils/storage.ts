import {
  EnrolledPlan,
  ExamAttempt,
  KecermatanSessionResult,
  KraepelinSessionResult,
  PersonalityResult,
} from '../types/exam';

const SKD_HISTORY_KEY = 'simulasi_asn_skd_history_v1';
const KRAEPELIN_HISTORY_KEY = 'simulasi_asn_kraepelin_history_v1';
const KECERMATAN_HISTORY_KEY = 'simulasi_asn_kecermatan_history_v1';
const PERSONALITY_HISTORY_KEY = 'simulasi_asn_personality_history_v1';
const MEMBER_PLAN_KEY = 'abdi_negara_member_plan_v1';

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function loadEnrolledPlan(): EnrolledPlan | null {
  return safeParse<EnrolledPlan | null>(localStorage.getItem(MEMBER_PLAN_KEY), null);
}

export function saveEnrolledPlan(plan: EnrolledPlan): void {
  try {
    localStorage.setItem(MEMBER_PLAN_KEY, JSON.stringify(plan));
  } catch {
    // Ignore storage quota errors
  }
}

export function clearEnrolledPlan(): void {
  localStorage.removeItem(MEMBER_PLAN_KEY);
}

export function loadSKDHistory(): ExamAttempt[] {
  return safeParse<ExamAttempt[]>(localStorage.getItem(SKD_HISTORY_KEY), []);
}

export function saveSKDAttempt(attempt: ExamAttempt): void {
  const existing = loadSKDHistory();
  const updated = [attempt, ...existing].slice(0, 40);
  localStorage.setItem(SKD_HISTORY_KEY, JSON.stringify(updated));
}

export function loadKraepelinHistory(): KraepelinSessionResult[] {
  return safeParse<KraepelinSessionResult[]>(localStorage.getItem(KRAEPELIN_HISTORY_KEY), []);
}

export function saveKraepelinResult(result: KraepelinSessionResult): void {
  const existing = loadKraepelinHistory();
  const updated = [result, ...existing].slice(0, 20);
  localStorage.setItem(KRAEPELIN_HISTORY_KEY, JSON.stringify(updated));
}

export function loadKecermatanHistory(): KecermatanSessionResult[] {
  return safeParse<KecermatanSessionResult[]>(localStorage.getItem(KECERMATAN_HISTORY_KEY), []);
}

export function saveKecermatanResult(result: KecermatanSessionResult): void {
  const existing = loadKecermatanHistory();
  const updated = [result, ...existing].slice(0, 20);
  localStorage.setItem(KECERMATAN_HISTORY_KEY, JSON.stringify(updated));
}

export function loadPersonalityHistory(): PersonalityResult[] {
  return safeParse<PersonalityResult[]>(localStorage.getItem(PERSONALITY_HISTORY_KEY), []);
}

export function savePersonalityResult(result: PersonalityResult): void {
  const existing = loadPersonalityHistory();
  const updated = [result, ...existing].slice(0, 15);
  localStorage.setItem(PERSONALITY_HISTORY_KEY, JSON.stringify(updated));
}

export function clearAllHistory(): void {
  localStorage.removeItem(SKD_HISTORY_KEY);
  localStorage.removeItem(KRAEPELIN_HISTORY_KEY);
  localStorage.removeItem(KECERMATAN_HISTORY_KEY);
  localStorage.removeItem(PERSONALITY_HISTORY_KEY);
}
