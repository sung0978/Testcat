import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  LayoutGrid,
  Send,
  X,
  XCircle,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CATEGORY_LABELS,
  CategoryBreakdown,
  ExamAttempt,
  ExamMode,
  ExamPackage,
  OptionKey,
  SKDCategory,
  SKDQuestion,
} from '../types/exam';
import { FullscreenButton } from './FullscreenButton';

interface CatExamRunnerProps {
  examPackage: ExamPackage;
  questions: SKDQuestion[];
  mode: ExamMode;
  onComplete: (attempt: ExamAttempt) => void;
  onCancel: () => void;
}

function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function shortCatLabel(cat: SKDCategory): string {
  if (cat === 'PU_POLRI') return 'PU';
  if (cat === 'WK_POLRI' || cat === 'WK_TNI') return 'WK';
  if (cat === 'NUM_POLRI') return 'NUM';
  if (cat === 'MTK_TNI') return 'MTK';
  if (cat === 'IND_TNI') return 'IND';
  if (cat === 'ING_POLRI' || cat === 'ING_TNI') return 'ING';
  if (cat === 'PSI_POLRI' || cat === 'PSI_TNI') return 'PSI';
  return cat;
}

export function CatExamRunner({ examPackage, questions, mode, onComplete, onCancel }: CatExamRunnerProps) {
  const totalDurationSeconds = examPackage.durationMinutes * 60;
  const [secondsLeft, setSecondsLeft] = useState<number>(totalDurationSeconds);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, OptionKey>>({});
  const [flaggedIds, setFlaggedIds] = useState<string[]>([]);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [showConfirmModal, setShowConfirmModal] = useState<boolean>(false);
  const [mobileNavOpen, setMobileNavOpen] = useState<boolean>(false);
  const [hasSubmitted, setHasSubmitted] = useState<boolean>(false);

  const currentQuestion = questions[currentIndex];
  const answeredCount = Object.keys(answers).length;
  const unansweredCount = questions.length - answeredCount;

  const finalizeAndSubmit = useCallback(
    (forcedByTimeout = false) => {
      if (hasSubmitted) return;
      setHasSubmitted(true);

      const durationSecondsUsed = forcedByTimeout
        ? totalDurationSeconds
        : Math.max(1, totalDurationSeconds - secondsLeft);

      const isPolriScale = examPackage.scoringSystem === 'polri_scale100';
      const isTniScale = examPackage.scoringSystem === 'tni_scale100';
      const isScale100 = isPolriScale || isTniScale;
      const defaultScaleThreshold = isTniScale ? 60 : 61;

      const breakdowns: CategoryBreakdown[] = examPackage.categories.map((cat: SKDCategory) => {
        const catQuestions = questions.filter((q) => q.category === cat);
        let rawScore = 0;
        let answered = 0;
        let correctOrMaxCount = 0;

        catQuestions.forEach((q) => {
          const chosen = answers[q.id];
          if (chosen) {
            answered += 1;
            if (q.category === 'TKP' && q.tkpScores) {
              const pts = q.tkpScores[chosen] ?? 0;
              rawScore += pts;
              if (pts === 5) correctOrMaxCount += 1;
            } else if (q.correctOption === chosen) {
              rawScore += 5;
              correctOrMaxCount += 1;
            }
          }
        });

        if (isScale100) {
          const scaleScore =
            catQuestions.length > 0 ? Math.round((correctOrMaxCount / catQuestions.length) * 100) : 0;
          const passingGrade = examPackage.passingGrades[cat] ?? defaultScaleThreshold;
          return {
            category: cat,
            score: scaleScore,
            maxScore: 100,
            passingGrade,
            passed: scaleScore >= passingGrade,
            answeredCount: answered,
            totalQuestions: catQuestions.length,
            correctOrMaxCount,
          };
        }

        const maxScore = catQuestions.length * 5;
        const passingGrade = examPackage.passingGrades[cat] ?? Math.ceil(maxScore * 0.5);

        return {
          category: cat,
          score: rawScore,
          maxScore,
          passingGrade,
          passed: rawScore >= passingGrade,
          answeredCount: answered,
          totalQuestions: catQuestions.length,
          correctOrMaxCount,
        };
      });

      const totalScore = isScale100
        ? Math.round(breakdowns.reduce((acc, b) => acc + b.score, 0) / Math.max(1, breakdowns.length))
        : breakdowns.reduce((acc, b) => acc + b.score, 0);

      const maxTotalScore = isScale100 ? 100 : breakdowns.reduce((acc, b) => acc + b.maxScore, 0);
      const passedAllThresholds = isScale100
        ? totalScore >= defaultScaleThreshold && breakdowns.every((b) => b.passed)
        : breakdowns.every((b) => b.passed);

      const attempt: ExamAttempt = {
        id: `attempt-${Date.now()}`,
        packageId: examPackage.id,
        track: examPackage.track,
        scoringSystem: examPackage.scoringSystem,
        packageTitle: examPackage.title,
        mode,
        isFreeTrial: examPackage.isFreeTrial,
        completedAt: new Date().toISOString(),
        durationSecondsUsed,
        totalDurationSeconds,
        questionIds: questions.map((q) => q.id),
        answers,
        flaggedIds,
        totalScore,
        maxTotalScore,
        passedAllThresholds,
        breakdowns,
      };

      onComplete(attempt);
    },
    [answers, examPackage, flaggedIds, hasSubmitted, mode, onComplete, questions, secondsLeft, totalDurationSeconds]
  );

  useEffect(() => {
    if (hasSubmitted || questions.length === 0) return;
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [hasSubmitted, questions.length]);

  useEffect(() => {
    if (secondsLeft === 0 && !hasSubmitted && questions.length > 0) {
      finalizeAndSubmit(true);
    }
  }, [secondsLeft, hasSubmitted, finalizeAndSubmit, questions.length]);

  const handleSelectOption = (questionId: string, optionKey: OptionKey) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionKey,
    }));
  };

  const toggleFlag = (questionId: string) => {
    setFlaggedIds((prev) =>
      prev.includes(questionId) ? prev.filter((id) => id !== questionId) : [...prev, questionId]
    );
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (showConfirmModal || mobileNavOpen) return;
      const target = e.target as HTMLElement;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      const keyMap: Record<string, OptionKey> = {
        a: 'A',
        b: 'B',
        c: 'C',
        d: 'D',
        e: 'E',
        '1': 'A',
        '2': 'B',
        '3': 'C',
        '4': 'D',
        '5': 'E',
      };
      const lower = e.key.toLowerCase();
      if (keyMap[lower] && currentQuestion) {
        handleSelectOption(currentQuestion.id, keyMap[lower]);
      } else if (e.key === 'ArrowRight') {
        setCurrentIndex((idx) => Math.min(questions.length - 1, idx + 1));
      } else if (e.key === 'ArrowLeft') {
        setCurrentIndex((idx) => Math.max(0, idx - 1));
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentQuestion, mobileNavOpen, questions.length, showConfirmModal]);

  const timerUrgency = useMemo(() => {
    if (secondsLeft <= 60) return 'critical';
    if (secondsLeft <= 300) return 'warning';
    return 'normal';
  }, [secondsLeft]);

  if (!currentQuestion) {
    return (
      <div className="w-full max-w-xl mx-auto px-4 py-12">
        <div className="bg-white border border-[#DDD5C7] rounded-2xl p-6 text-center space-y-4">
          <p className="text-sm font-semibold text-[#241811]">Paket soal belum tersedia untuk sesi ini.</p>
          <button
            type="button"
            onClick={onCancel}
            className="min-h-[42px] px-4 py-2 text-xs font-semibold text-white bg-[#3A261B] hover:bg-[#4E3425] rounded-xl"
          >
            Kembali ke Ruang Latihan
          </button>
        </div>
      </div>
    );
  }

  const chosenOption = answers[currentQuestion.id];
  const isFlagged = flaggedIds.includes(currentQuestion.id);
  const allowStudyExplanations = mode === 'study' && !examPackage.isFreeTrial;
  const isRevealed = allowStudyExplanations && Boolean(revealedIds[currentQuestion.id]);

  const renderNavigatorContent = (isMobileDrawer: boolean) => (
    <>
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-sm font-semibold text-[#241811]">Navigasi Nomor Soal</h2>
        <span className="text-xs font-mono text-[#55463B] tabular-nums">
          {answeredCount}/{questions.length} Terjawab
        </span>
      </div>

      {examPackage.categories.length > 1 && (
        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EFEAE0] border border-[#DDD5C7] rounded-lg">
          {examPackage.categories.map((cat) => {
            const firstIdx = questions.findIndex((q) => q.category === cat);
            const catCount = questions.filter((q) => q.category === cat).length;
            const catAnswered = questions.filter((q) => q.category === cat && answers[q.id]).length;
            const isCatActive = currentQuestion.category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  if (firstIdx >= 0) setCurrentIndex(firstIdx);
                }}
                className={`min-h-[36px] flex-1 py-1.5 px-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap tabular-nums ${
                  isCatActive
                    ? 'bg-[#3A261B] text-[#F2C363] shadow-xs'
                    : 'text-[#55463B] hover:text-[#241811]'
                }`}
              >
                {shortCatLabel(cat)} ({catAnswered}/{catCount})
              </button>
            );
          })}
        </div>
      )}

      <div
        className={`grid gap-1.5 overflow-y-auto pr-1 ${
          isMobileDrawer ? 'grid-cols-5 sm:grid-cols-8 max-h-[42dvh]' : 'grid-cols-6 sm:grid-cols-10 lg:grid-cols-6 xl:grid-cols-7 max-h-[360px]'
        }`}
      >
        {questions.map((q, idx) => {
          const isCurrent = idx === currentIndex;
          const isAnswered = Boolean(answers[q.id]);
          const isMarked = flaggedIds.includes(q.id);

          let btnClass = 'bg-[#FAF8F4] border-[#DDD5C7] text-[#3A261B] hover:bg-[#EFEAE0]';
          if (isMarked) {
            btnClass = 'bg-amber-50 border-amber-400 text-amber-900';
          } else if (isAnswered) {
            btnClass = 'bg-emerald-700 border-emerald-700 text-white';
          }

          return (
            <button
              key={q.id}
              type="button"
              onClick={() => {
                setCurrentIndex(idx);
                if (isMobileDrawer) setMobileNavOpen(false);
              }}
              className={`min-h-[40px] rounded-md border text-xs font-mono font-semibold tabular-nums transition-colors ${btnClass} ${
                isCurrent ? 'ring-2 ring-[#B87D14] ring-offset-1' : ''
              }`}
              aria-label={`Soal ${idx + 1}${isAnswered ? ', sudah dijawab' : ', belum dijawab'}${
                isMarked ? ', ragu-ragu' : ''
              }`}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>

      <div className="pt-3 border-t border-[#EAE3D5] grid grid-cols-3 gap-2 text-xs text-[#55463B]">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded bg-emerald-700 shrink-0" />
          <span>Dijawab</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded bg-amber-100 border border-amber-400 shrink-0" />
          <span>Ragu</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded bg-[#FAF8F4] border border-[#DDD5C7] shrink-0" />
          <span>Kosong</span>
        </div>
      </div>

      <button
        type="button"
        onClick={() => {
          setMobileNavOpen(false);
          setShowConfirmModal(true);
        }}
        className="w-full min-h-[46px] py-3 px-4 text-sm font-semibold text-white bg-[#3A261B] hover:bg-[#4E3425] rounded-xl transition-colors flex items-center justify-center gap-2"
      >
        <Send className="w-4 h-4 text-[#F2C363]" />
        <span>Kumpulkan Jawaban Ujian</span>
      </button>
    </>
  );

  return (
    <div className="w-full px-3 sm:px-6 lg:px-10 py-3 sm:py-6 pb-20 lg:pb-8 space-y-4 sm:space-y-6">
      {/* Top Exam Control Strip */}
      <div className="bg-white border border-[#DDD5C7] rounded-xl px-3.5 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-0.5 min-w-0">
          <div className="text-xs text-[#6B5A4D] flex items-center gap-1.5 truncate">
            <span className="truncate">{examPackage.title}</span>
            <span aria-hidden="true">·</span>
            <span className="shrink-0">
              {examPackage.isFreeTrial ? 'Uji Coba Gratis (Tanpa Pembahasan)' : mode === 'cat' ? 'CAT' : 'Belajar'}
            </span>
          </div>
          <p className="text-sm font-semibold text-[#241811] tabular-nums">
            Soal Nomor {currentIndex + 1} dari {questions.length}
          </p>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs sm:text-sm font-mono font-semibold tabular-nums ${
              timerUrgency === 'critical'
                ? 'bg-rose-50 border-rose-300 text-rose-700'
                : timerUrgency === 'warning'
                ? 'bg-amber-50 border-amber-300 text-amber-800'
                : 'bg-[#EFEAE0] border-[#DDD5C7] text-[#241811]'
            }`}
            aria-live="polite"
          >
            <Clock className="w-4 h-4 shrink-0 text-[#9A6408]" />
            <span>{formatClock(secondsLeft)}</span>
            {timerUrgency === 'critical' && <span className="hidden sm:inline text-xs font-sans">Kritis</span>}
            {timerUrgency === 'warning' && <span className="hidden sm:inline text-xs font-sans">&lt; 5 mnt</span>}
          </div>

          <FullscreenButton />

          <button
            type="button"
            onClick={onCancel}
            className="min-h-[40px] px-3 py-2 text-xs font-semibold text-[#55463B] hover:text-[#241811] hover:bg-[#EFEAE0] rounded-lg transition-colors"
          >
            Keluar
          </button>
        </div>
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
        {/* Left Stage: Question & Options (8 cols) */}
        <div className="lg:col-span-8 bg-white border border-[#DDD5C7] rounded-2xl p-4 sm:p-8 space-y-5 sm:space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2.5 pb-3.5 border-b border-[#EAE3D5]">
            <div className="text-xs font-medium text-[#55463B] flex flex-wrap items-center gap-2">
              <span className="font-semibold text-[#9A6408]">{CATEGORY_LABELS[currentQuestion.category]}</span>
              <span aria-hidden="true">·</span>
              <span>{currentQuestion.subtopic}</span>
            </div>

            <button
              type="button"
              onClick={() => toggleFlag(currentQuestion.id)}
              className={`min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors ${
                isFlagged
                  ? 'bg-amber-50 border-amber-300 text-amber-900'
                  : 'bg-[#FAF8F4] border-[#DDD5C7] text-[#55463B] hover:bg-[#EFEAE0]'
              }`}
            >
              <Flag className="w-3.5 h-3.5" />
              <span>{isFlagged ? 'Ditandai Ragu' : 'Tandai Ragu'}</span>
            </button>
          </div>

          {/* Prompt */}
          <div className="text-[15px] sm:text-[17px] text-[#241811] leading-relaxed font-medium">
            {currentQuestion.prompt}
          </div>

          {/* Options A-E */}
          <div className="space-y-2.5 sm:space-y-3" role="radiogroup" aria-label="Pilihan jawaban">
            {currentQuestion.options.map((opt) => {
              const isSelected = chosenOption === opt.key;
              const tkpScore = currentQuestion.tkpScores?.[opt.key];
              const isCorrectOption = currentQuestion.correctOption === opt.key;
              const isBestTkp = tkpScore === 5;

              let cardStyle = 'bg-white border-[#DDD5C7] hover:border-[#B8A992] hover:bg-[#FAF8F4]';
              if (isRevealed) {
                if (isCorrectOption || isBestTkp) {
                  cardStyle = 'bg-emerald-50/80 border-emerald-400 text-[#241811]';
                } else if (isSelected) {
                  cardStyle = 'bg-rose-50/80 border-rose-400 text-[#241811]';
                }
              } else if (isSelected) {
                cardStyle = 'bg-[#FAF4E8] border-[#B87D14] text-[#241811]';
              }

              return (
                <button
                  key={opt.key}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => handleSelectOption(currentQuestion.id, opt.key)}
                  className={`w-full min-h-[52px] text-left p-3.5 sm:p-4 rounded-xl border transition-colors duration-150 flex items-start gap-3 sm:gap-3.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B87D14] ${cardStyle}`}
                >
                  <span
                    className={`w-7 h-7 rounded-md flex items-center justify-center text-xs font-mono font-bold shrink-0 mt-0.5 ${
                      isSelected ? 'bg-[#3A261B] text-[#F2C363]' : 'bg-[#EFEAE0] text-[#3A261B]'
                    }`}
                  >
                    {opt.key}
                  </span>

                  <div className="flex-1 text-sm sm:text-[15px] leading-relaxed text-[#241811]">{opt.text}</div>

                  {isRevealed && currentQuestion.category === 'TKP' && tkpScore !== undefined && (
                    <span className="text-xs font-mono font-semibold text-[#55463B] shrink-0 mt-1 tabular-nums">
                      Skor {tkpScore}
                    </span>
                  )}

                  {isRevealed && currentQuestion.category !== 'TKP' && isCorrectOption && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                  )}

                  {isRevealed && currentQuestion.category !== 'TKP' && isSelected && !isCorrectOption && (
                    <XCircle className="w-5 h-5 text-rose-700 shrink-0 mt-0.5" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Study Mode Instant Explanation (Locked on Free Trial) */}
          {allowStudyExplanations && (
            <div className="pt-2 space-y-4">
              {!isRevealed ? (
                <button
                  type="button"
                  disabled={!chosenOption}
                  onClick={() =>
                    setRevealedIds((prev) => ({
                      ...prev,
                      [currentQuestion.id]: true,
                    }))
                  }
                  className="min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-xl border border-[#D8CEBC] bg-[#EFEAE0] text-[#3A261B] hover:bg-[#E4DDD0] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <BookOpen className="w-4 h-4 text-[#9A6408]" />
                  <span>Periksa Jawaban &amp; Buka Pembahasan</span>
                </button>
              ) : (
                <div className="p-4 sm:p-5 bg-[#F6F3EC] border border-[#DDD5C7] rounded-xl space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#241811]">
                      {currentQuestion.category === 'TKP'
                        ? `Opsi Optimal (Skor 5): ${
                            Object.entries(currentQuestion.tkpScores ?? {}).find(([, v]) => v === 5)?.[0] ?? '-'
                          }`
                        : `Kunci Jawaban: Opsi ${currentQuestion.correctOption}`}
                    </span>
                    {currentQuestion.referenceNote && (
                      <span className="text-xs text-[#6B5A4D]">{currentQuestion.referenceNote}</span>
                    )}
                  </div>
                  <p className="text-sm text-[#3A261B] leading-relaxed">{currentQuestion.explanation}</p>
                </div>
              )}
            </div>
          )}

          {/* Desktop Bottom Question Navigation */}
          <div className="hidden lg:flex pt-5 border-t border-[#EAE3D5] items-center justify-between gap-3">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#3A261B] bg-white border border-[#DDD5C7] hover:bg-[#EFEAE0] rounded-xl disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Sebelumnya</span>
            </button>

            <span className="text-xs text-[#6B5A4D]">
              Pintasan keyboard: A–E memilih opsi, Panah kiri/kanan berpindah soal
            </span>

            {currentIndex < questions.length - 1 ? (
              <button
                type="button"
                onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
                className="min-h-[44px] inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-white bg-[#3A261B] hover:bg-[#4E3425] rounded-xl"
              >
                <span>Simpan &amp; Lanjut</span>
                <ChevronRight className="w-4 h-4 text-[#F2C363]" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowConfirmModal(true)}
                className="min-h-[44px] inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-[#241811] bg-[#E0A73A] hover:bg-[#EBB64E] rounded-xl"
              >
                <Send className="w-4 h-4" />
                <span>Selesai &amp; Kumpulkan</span>
              </button>
            )}
          </div>
        </div>

        {/* Desktop Right Panel: CAT Number Navigator (4 cols) */}
        <aside className="hidden lg:block lg:col-span-4 bg-white border border-[#DDD5C7] rounded-2xl p-5 sm:p-6 space-y-4 lg:sticky lg:top-20">
          {renderNavigatorContent(false)}
        </aside>
      </div>

      {/* Mobile Sticky Bottom Exam Bar (Single Sticky Bottom Bar in CAT Runner) */}
      <div className="fixed bottom-0 left-0 right-0 z-30 lg:hidden bg-[#3A261B] text-white border-t border-[#533829] pb-safe">
        <div className="h-14 px-2.5 flex items-center justify-between gap-2">
          <button
            type="button"
            disabled={currentIndex === 0}
            onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
            className="min-h-[44px] px-3 inline-flex items-center gap-1 text-xs font-semibold text-[#F4EFE6] bg-[#4D3426] hover:bg-[#5E4130] rounded-lg disabled:opacity-40"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Prev</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileNavOpen(true)}
            className="min-h-[44px] flex-1 px-3 inline-flex items-center justify-center gap-2 text-xs font-semibold text-[#F2C363] bg-[#4D3426] hover:bg-[#5E4130] rounded-lg border border-[#6E4D39] tabular-nums"
          >
            <LayoutGrid className="w-4 h-4" />
            <span>
              Nomor {currentIndex + 1}/{questions.length} ({answeredCount} isi)
            </span>
          </button>

          {currentIndex < questions.length - 1 ? (
            <button
              type="button"
              onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
              className="min-h-[44px] px-3.5 inline-flex items-center gap-1 text-xs font-bold text-[#241811] bg-[#E0A73A] hover:bg-[#EBB64E] rounded-lg"
            >
              <span>Lanjut</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setShowConfirmModal(true)}
              className="min-h-[44px] px-3.5 inline-flex items-center gap-1.5 text-xs font-bold text-[#241811] bg-[#E0A73A] hover:bg-[#EBB64E] rounded-lg"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Kumpul</span>
            </button>
          )}
        </div>
      </div>

      {/* Mobile Slide-Up Question Navigator Drawer */}
      {mobileNavOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-[#241811]/60 backdrop-blur-[1px] flex items-end"
          role="dialog"
          aria-modal="true"
          aria-label="Navigasi Nomor Soal"
        >
          <div className="bg-white w-full rounded-t-2xl border-t border-[#DDD5C7] p-4 sm:p-5 space-y-4 max-h-[84dvh] overflow-y-auto pb-safe">
            <div className="flex items-center justify-between border-b border-[#EAE3D5] pb-3">
              <span className="text-sm font-bold text-[#241811]">Daftar Nomor Soal ({questions.length})</span>
              <button
                type="button"
                onClick={() => setMobileNavOpen(false)}
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg text-[#55463B] hover:bg-[#EFEAE0]"
                aria-label="Tutup daftar nomor"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {renderNavigatorContent(true)}
          </div>
        </div>
      )}

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <div
          className="fixed inset-0 z-50 bg-[#241811]/60 backdrop-blur-[1px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-submit-title"
        >
          <div className="bg-white border border-[#DDD5C7] rounded-2xl max-w-md w-full p-6 space-y-5 shadow-lg">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
              <div className="space-y-1.5">
                <h3 id="confirm-submit-title" className="text-base font-bold text-[#241811]">
                  Konfirmasi Pengumpulan Ujian
                </h3>
                <p className="text-sm text-[#55463B] leading-relaxed">
                  Anda telah menjawab <strong className="font-mono text-[#241811]">{answeredCount}</strong> dari{' '}
                  <strong className="font-mono text-[#241811]">{questions.length}</strong> soal.
                  {unansweredCount > 0 && (
                    <span>
                      {' '}
                      Masih terdapat <strong className="text-amber-800 font-mono">{unansweredCount}</strong> soal belum
                      terjawab
                      {flaggedIds.length > 0 ? ` dan ${flaggedIds.length} soal ditandai ragu-ragu.` : '.'}
                    </span>
                  )}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowConfirmModal(false)}
                className="min-h-[44px] px-4 py-2 text-sm font-semibold text-[#3A261B] bg-[#EFEAE0] hover:bg-[#E4DDD0] rounded-xl"
              >
                Periksa Kembali
              </button>
              <button
                type="button"
                onClick={() => finalizeAndSubmit(false)}
                className="min-h-[44px] px-4 py-2 text-sm font-semibold text-white bg-[#3A261B] hover:bg-[#4E3425] rounded-xl"
              >
                Ya, Kumpulkan Sekarang
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
