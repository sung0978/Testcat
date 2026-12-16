import { AlertCircle, ArrowLeft, ArrowRight, CheckCircle2, Clock, Lock, RotateCcw, XCircle } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CPNS_QUESTIONS } from '../data/cpnsQuestions';
import { CATEGORY_LABELS, ExamAttempt, OptionKey, SKDCategory, SKDQuestion } from '../types/exam';
import { FullscreenButton } from './FullscreenButton';

interface ExamReviewProps {
  attempt: ExamAttempt;
  isMember?: boolean;
  onOpenUpgradeModal?: () => void;
  onRetake: () => void;
  onBackHome: () => void;
}

type ReviewFilter = 'all' | 'needs_review' | SKDCategory;

function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m} menit ${s} detik`;
}

export function ExamReview({
  attempt,
  isMember = false,
  onOpenUpgradeModal,
  onRetake,
  onBackHome,
}: ExamReviewProps) {
  const [filter, setFilter] = useState<ReviewFilter>('all');
  const isPolriScale = attempt.scoringSystem === 'polri_scale100';
  const isTniScale = attempt.scoringSystem === 'tni_scale100';
  const isScale100 = isPolriScale || isTniScale;
  const explanationsLocked = Boolean(attempt.isFreeTrial) || !isMember;

  const questionMap = useMemo(() => {
    const map = new Map<string, SKDQuestion>();
    CPNS_QUESTIONS.forEach((q) => map.set(q.id, q));
    return map;
  }, []);

  const attemptQuestions = useMemo(() => {
    return attempt.questionIds
      .map((id) => questionMap.get(id))
      .filter((q): q is SKDQuestion => Boolean(q));
  }, [attempt.questionIds, questionMap]);

  const filteredQuestions = useMemo(() => {
    return attemptQuestions.filter((q) => {
      const chosen = attempt.answers[q.id];
      if (filter === 'needs_review') {
        if (q.category === 'TKP' && q.tkpScores) {
          return !chosen || (q.tkpScores[chosen] ?? 0) < 5;
        }
        return chosen !== q.correctOption;
      }
      if (filter !== 'all') {
        return q.category === filter;
      }
      return true;
    });
  }, [attempt.answers, attemptQuestions, filter]);

  const availableCategories = attempt.breakdowns.map((b) => b.category);

  return (
    <main className="w-full px-3 sm:px-6 lg:px-10 py-5 sm:py-8 space-y-6 sm:space-y-8">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackHome}
          className="min-h-[44px] inline-flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-[#55463B] hover:text-[#241811] hover:bg-[#EFEAE0] rounded-xl transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Beranda</span>
        </button>

        <div className="flex items-center gap-2.5">
          <FullscreenButton />
          <button
            type="button"
            onClick={onRetake}
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#3A261B] hover:bg-[#4E3425] rounded-xl transition-colors"
          >
            <RotateCcw className="w-4 h-4 text-[#F2C363]" />
            <span>Ulangi Paket Ini</span>
          </button>
        </div>
      </div>

      {/* Result Summary Card */}
      <section className="bg-white border border-[#DDD5C7] rounded-2xl p-5 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-6 border-b border-[#EAE3D5]">
          <div className="space-y-2">
            <div className="text-xs text-[#6B5A4D] flex flex-wrap items-center gap-2">
              <span>{attempt.packageTitle}</span>
              <span aria-hidden="true">·</span>
              <span>{attempt.mode === 'cat' ? 'Mode Ujian CAT' : 'Mode Belajar'}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#9A6408]" />
                {formatDuration(attempt.durationSecondsUsed)}
              </span>
            </div>

            <div className="flex items-start sm:items-center gap-2.5">
              {attempt.passedAllThresholds ? (
                <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5 sm:mt-0" />
              ) : (
                <AlertCircle className="w-6 h-6 text-amber-700 shrink-0 mt-0.5 sm:mt-0" />
              )}
              <h1 className="text-xl sm:text-2xl font-bold text-[#241811]">
                {isPolriScale
                  ? attempt.passedAllThresholds
                    ? 'Memenuhi Syarat Standar Nilai Polri (≥ 61)'
                    : 'Belum Memenuhi Syarat Nilai Polri (< 61)'
                  : isTniScale
                  ? attempt.passedAllThresholds
                    ? 'Memenuhi Syarat Standar Nilai TNI (≥ 60)'
                    : 'Belum Memenuhi Syarat Nilai TNI (< 60)'
                  : attempt.passedAllThresholds
                  ? 'Memenuhi Seluruh Ambang Batas Resmi BKN'
                  : 'Belum Memenuhi Sebagian Ambang Batas'}
              </h1>
            </div>
          </div>

          <div className="flex items-baseline gap-2 bg-[#FAF4E8] border border-[#DFC79A] rounded-xl px-5 py-3.5 shrink-0 self-start lg:self-auto">
            <span className="text-xs font-medium text-[#6B5A4D]">
              {isScale100 ? 'Nilai Akhir' : 'Total Skor'}
            </span>
            <span className="text-3xl font-bold font-mono text-[#241811] tabular-nums">
              {attempt.totalScore}
            </span>
            <span className="text-sm font-mono text-[#6B5A4D] tabular-nums">/ {attempt.maxTotalScore}</span>
          </div>
        </div>

        {/* Category Threshold Breakdown */}
        <div
          className={`grid grid-cols-1 ${
            attempt.breakdowns.length >= 4 ? 'md:grid-cols-2 xl:grid-cols-4' : 'md:grid-cols-3'
          } gap-4`}
        >
          {attempt.breakdowns.map((b) => {
            const pct = Math.min(100, Math.round((b.score / Math.max(1, b.maxScore)) * 100));
            const thresholdPct = Math.min(100, Math.round((b.passingGrade / Math.max(1, b.maxScore)) * 100));

            return (
              <div key={b.category} className="p-4 sm:p-5 bg-[#F6F3EC] border border-[#DDD5C7] rounded-xl space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-[#241811]">{CATEGORY_LABELS[b.category]}</span>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-semibold shrink-0 ${
                      b.passed ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {b.passed ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                    <span>{b.passed ? (isScale100 ? 'MS' : 'Lulus') : isScale100 ? 'TMS' : 'Belum'}</span>
                  </span>
                </div>

                <div className="flex items-baseline justify-between font-mono tabular-nums">
                  <div>
                    <span className="text-2xl font-bold text-[#241811]">{b.score}</span>
                    <span className="text-xs text-[#6B5A4D]"> / {b.maxScore}</span>
                  </div>
                  <span className="text-xs text-[#55463B]">
                    {isScale100 ? `Standar: ≥ ${b.passingGrade}` : `Ambang: ≥ ${b.passingGrade}`}
                  </span>
                </div>

                <div className="relative h-2.5 bg-[#E2DACB] rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${b.passed ? 'bg-emerald-700' : 'bg-rose-600'}`}
                    style={{ width: `${pct}%` }}
                  />
                  <div
                    className="absolute top-0 bottom-0 w-0.5 bg-[#241811]"
                    style={{ left: `${thresholdPct}%` }}
                    title={`Batas lulus: ${b.passingGrade}`}
                  />
                </div>

                <div className="text-xs text-[#55463B] font-mono tabular-nums">
                  {b.category === 'TKP'
                    ? `${b.correctOrMaxCount} dari ${b.totalQuestions} soal meraih poin penuh (5)`
                    : `${b.correctOrMaxCount} benar dari ${b.totalQuestions} soal`}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Detailed Pembahasan Section (Locked on Free Trial / Non-Member) */}
      {explanationsLocked ? (
        <section className="bg-[#3A261B] text-white border border-[#533829] rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#F2C363]">
              <Lock className="w-4 h-4" />
              <span>Fitur Paket Uji Coba Gratis · Tanpa Pembahasan Soal</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug">
              Pembahasan Soal &amp; Kunci Jawaban Tidak Tersedia di Paket Gratis
            </h2>
            <p className="text-sm text-[#E7DEC9] leading-relaxed">
              Pada paket uji coba gratis, Anda dapat melihat hasil skor dan pemetaan passing grade tiap subtes.
              Aktifkan satu lisensi <strong>Paket 1 Tahun</strong> untuk membuka pembahasan detail, trik hitung cepat,
              paket soal penuh 110/200 butir, dan seluruh modul Psikotes.
            </p>
          </div>
          {onOpenUpgradeModal && (
            <button
              type="button"
              onClick={onOpenUpgradeModal}
              className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-[#241811] bg-[#E0A73A] hover:bg-[#EBB64E] rounded-xl transition-colors whitespace-nowrap shrink-0"
            >
              <Lock className="w-4 h-4" />
              <span>Aktifkan Lisensi 1 Tahun</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </section>
      ) : (
        <section className="space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-[#241811]">Pembahasan Lengkap Tiap Soal</h2>
              <p className="text-sm text-[#55463B]">
                Evaluasi jawaban Anda beserta dasar hukum, kaidah bahasa, rumus hitungan, dan penjelasan lengkap.
              </p>
            </div>

          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EFEAE0] border border-[#DDD5C7] rounded-xl self-start">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`min-h-[38px] px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                filter === 'all' ? 'bg-[#3A261B] text-[#F2C363]' : 'text-[#55463B] hover:text-[#241811]'
              }`}
            >
              Semua ({attemptQuestions.length})
            </button>
            <button
              type="button"
              onClick={() => setFilter('needs_review')}
              className={`min-h-[38px] px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                filter === 'needs_review' ? 'bg-[#3A261B] text-[#F2C363]' : 'text-[#55463B] hover:text-[#241811]'
              }`}
            >
              Salah / Perlu Evaluasi
            </button>
            {availableCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`min-h-[38px] px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                  filter === cat ? 'bg-[#3A261B] text-[#F2C363]' : 'text-[#55463B] hover:text-[#241811]'
                }`}
              >
                {CATEGORY_LABELS[cat]}
              </button>
            ))}
          </div>
        </div>

        {filteredQuestions.length === 0 ? (
          <div className="bg-white border border-[#DDD5C7] rounded-2xl p-8 text-center text-sm text-[#55463B]">
            Tidak ada soal pada filter ini — seluruh soal sudah meraih nilai maksimal.
          </div>
        ) : (
          <div className="space-y-4">
            {filteredQuestions.map((q) => {
              const originalNumber = attempt.questionIds.indexOf(q.id) + 1;
              const chosen = attempt.answers[q.id];
              const isTkp = q.category === 'TKP';
              const isCorrectChoice = !isTkp && chosen === q.correctOption;
              const earnedScore = isTkp
                ? chosen && q.tkpScores
                  ? q.tkpScores[chosen]
                  : 0
                : isCorrectChoice
                ? 5
                : 0;

              const bestOptionKey: OptionKey | undefined = isTkp
                ? (Object.entries(q.tkpScores ?? {}).find(([, val]) => val === 5)?.[0] as OptionKey | undefined)
                : q.correctOption;

              const isOptimal = isTkp ? earnedScore === 5 : isCorrectChoice;

              return (
                <article key={q.id} className="bg-white border border-[#DDD5C7] rounded-2xl p-4 sm:p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#EAE3D5]">
                    <div className="text-xs font-medium text-[#6B5A4D] flex flex-wrap items-center gap-2">
                      <span className="font-mono font-semibold text-[#241811]">Soal #{originalNumber}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-[#9A6408]">{CATEGORY_LABELS[q.category]}</span>
                      <span aria-hidden="true">·</span>
                      <span>{q.subtopic}</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs font-mono font-semibold tabular-nums">
                      <span className={isOptimal ? 'text-emerald-700' : 'text-rose-700'}>
                        {isTkp ? `+${earnedScore} Poin` : isOptimal ? 'Benar' : 'Salah'}
                      </span>
                      <span className="text-[#BDB29E]">|</span>
                      <span className="text-[#3A261B]">
                        Jawaban Anda: {chosen ?? 'Kosong'} · Kunci: {bestOptionKey ?? '-'}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base font-medium text-[#241811] leading-relaxed">{q.prompt}</p>

                  <div className="grid grid-cols-1 gap-2">
                    {q.options.map((opt) => {
                      const isUserChoice = chosen === opt.key;
                      const isBest = bestOptionKey === opt.key;
                      const tkpWeight = q.tkpScores?.[opt.key];

                      let style = 'bg-white border-[#DDD5C7] text-[#3A261B]';
                      if (isBest) {
                        style = 'bg-emerald-50/75 border-emerald-400 text-[#241811]';
                      } else if (isUserChoice) {
                        style = 'bg-rose-50/75 border-rose-400 text-[#241811]';
                      }

                      return (
                        <div
                          key={opt.key}
                          className={`px-3.5 py-2.5 rounded-xl border text-sm flex flex-col sm:flex-row sm:items-start justify-between gap-1.5 sm:gap-3 ${style}`}
                        >
                          <div className="flex items-start gap-2.5">
                            <span className="font-mono font-semibold text-xs mt-0.5">{opt.key}.</span>
                            <span>{opt.text}</span>
                          </div>

                          <div className="text-xs font-mono shrink-0 text-[#55463B] tabular-nums pl-5 sm:pl-0">
                            {isTkp && tkpWeight !== undefined ? `Bobot ${tkpWeight}` : isBest ? 'Benar' : ''}
                            {isUserChoice ? ' · Pilihan Anda' : ''}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="p-4 bg-[#F6F3EC] border border-[#DDD5C7] rounded-xl space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#241811]">Pembahasan</span>
                      {q.referenceNote && <span className="text-xs text-[#6B5A4D]">{q.referenceNote}</span>}
                    </div>
                    <p className="text-sm text-[#3A261B] leading-relaxed">{q.explanation}</p>
                  </div>
                </article>
              );
            })}
          </div>
        )}
        </section>
      )}
    </main>
  );
}
