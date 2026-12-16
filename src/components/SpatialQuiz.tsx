import { CheckCircle2, ChevronLeft, ChevronRight, Clock, RotateCcw, XCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { SPATIAL_QUESTIONS } from '../data/psikotesData';
import { ExamTrack, OptionKey } from '../types/exam';
import { SpatialSvgCell } from './SpatialSvgCell';

const SPATIAL_DURATION_SEC = 25 * 60;
const ITEMS_PER_PAGE = 5;

interface SpatialQuizProps {
  track?: ExamTrack;
}

export function SpatialQuiz({ track = 'cpns' }: SpatialQuizProps) {
  const trackLabel =
    track === 'tni' ? 'Seleksi TNI' : track === 'polri' ? 'Seleksi Polri' : 'Pengayaan TIU & SKB CPNS';
  const [answers, setAnswers] = useState<Record<string, OptionKey>>({});
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(SPATIAL_DURATION_SEC);
  const [page, setPage] = useState(0);

  const totalPages = Math.ceil(SPATIAL_QUESTIONS.length / ITEMS_PER_PAGE);
  const pageQuestions = SPATIAL_QUESTIONS.slice(page * ITEMS_PER_PAGE, (page + 1) * ITEMS_PER_PAGE);

  useEffect(() => {
    if (submitted) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setSubmitted(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [submitted]);

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
    setSecondsLeft(SPATIAL_DURATION_SEC);
    setPage(0);
  };

  const answeredCount = Object.keys(answers).length;
  const correctCount = SPATIAL_QUESTIONS.filter((q) => answers[q.id] === q.correctOption).length;
  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* Header Bar */}
      <div className="bg-white border border-[#DDD5C7] rounded-2xl p-4 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#6B5A4D]">{trackLabel}</p>
            <h2 className="text-lg sm:text-xl font-bold text-[#241811]">
              Tes Penalaran Spasial &amp; Figural ({SPATIAL_QUESTIONS.length} Soal · 25 Menit)
            </h2>
            <p className="text-sm text-[#55463B]">
              Standar jumlah penuh subtes figural: analisis rotasi, pencerminan, perubahan sisi, dan ketidaksamaan gambar.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            {!submitted ? (
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#EFEAE0] border border-[#DDD5C7] font-mono text-sm font-semibold tabular-nums text-[#241811]">
                <Clock className="w-4 h-4 text-[#9A6408]" />
                <span>
                  {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
                </span>
              </div>
            ) : (
              <div className="text-sm font-semibold text-[#241811] font-mono tabular-nums">
                Skor: {correctCount}/{SPATIAL_QUESTIONS.length} Benar ({Math.round((correctCount / SPATIAL_QUESTIONS.length) * 100)}%)
              </div>
            )}

            {submitted ? (
              <button
                type="button"
                onClick={handleReset}
                className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-[#3A261B] hover:bg-[#4E3425] rounded-xl"
              >
                <RotateCcw className="w-4 h-4 text-[#F2C363]" />
                <span>Ulangi Tes</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setSubmitted(true)}
                className="min-h-[44px] px-4 py-2 text-sm font-semibold text-[#241811] bg-[#E0A73A] hover:bg-[#EBB64E] rounded-xl transition-colors"
              >
                Periksa Semua Jawaban ({answeredCount}/{SPATIAL_QUESTIONS.length})
              </button>
            )}
          </div>
        </div>

        {/* Compact Number Navigator across 25 questions */}
        <div className="pt-3 border-t border-[#EAE3D5] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {SPATIAL_QUESTIONS.map((q, idx) => {
              const targetPage = Math.floor(idx / ITEMS_PER_PAGE);
              const isCurrentPage = targetPage === page;
              const isAnswered = Boolean(answers[q.id]);
              const isCorrect = submitted && answers[q.id] === q.correctOption;

              let btnStyle = 'bg-[#FAF8F4] border-[#DDD5C7] text-[#3A261B] hover:bg-[#EFEAE0]';
              if (submitted) {
                btnStyle = isCorrect
                  ? 'bg-emerald-700 border-emerald-700 text-white'
                  : 'bg-rose-600 border-rose-600 text-white';
              } else if (isAnswered) {
                btnStyle = 'bg-[#3A261B] border-[#3A261B] text-[#F2C363]';
              }

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setPage(targetPage)}
                  className={`w-8 h-8 rounded-lg border text-xs font-mono font-semibold tabular-nums transition-colors ${btnStyle} ${
                    isCurrentPage ? 'ring-2 ring-[#E0A73A] ring-offset-1' : ''
                  }`}
                  aria-label={`Buka halaman soal ${idx + 1}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <span className="text-xs text-[#6B5A4D] font-mono tabular-nums">
            Halaman {page + 1} / {totalPages}
          </span>
        </div>
      </div>

      {/* Question Cards for Current Page */}
      <div className="space-y-4 sm:space-y-5">
        {pageQuestions.map((q, localIdx) => {
          const idx = page * ITEMS_PER_PAGE + localIdx;
          const chosen = answers[q.id];
          const isCorrect = chosen === q.correctOption;

          return (
            <div key={q.id} className="bg-white border border-[#DDD5C7] rounded-2xl p-4 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs font-medium text-[#6B5A4D]">
                  <span className="font-mono font-semibold text-[#241811]">Soal {idx + 1}</span> · {q.subtopic}
                </div>
                {submitted && (
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-semibold ${
                      isCorrect ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {isCorrect ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                    <span>{isCorrect ? 'Benar' : `Salah (Kunci: ${q.correctOption})`}</span>
                  </span>
                )}
              </div>

              <p className="text-sm sm:text-base font-medium text-[#241811]">{q.prompt}</p>

              {/* Sequence Strip if applicable */}
              {q.visualCells.length > 0 && (
                <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 p-3.5 sm:p-4 bg-[#F6F3EC] border border-[#DDD5C7] rounded-xl">
                  {q.visualCells.map((cell, cIdx) => (
                    <div key={cIdx} className="flex items-center gap-2 sm:gap-3">
                      <SpatialSvgCell spec={cell} size={70} />
                      {cIdx < q.visualCells.length - 1 && (
                        <span className="text-[#6B5A4D] font-mono text-sm">→</span>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* 5 Visual Options */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 sm:gap-3">
                {q.options.map((opt) => {
                  const isSelected = chosen === opt.key;
                  const isAnswer = q.correctOption === opt.key;

                  let borderClass = 'border-[#DDD5C7] bg-white hover:border-[#B8A992]';
                  if (submitted) {
                    if (isAnswer) borderClass = 'border-emerald-600 bg-emerald-50/70';
                    else if (isSelected) borderClass = 'border-rose-500 bg-rose-50/70';
                  } else if (isSelected) {
                    borderClass = 'border-[#B87D14] bg-[#FAF4E8] ring-2 ring-[#E0A73A]/30';
                  }

                  return (
                    <button
                      key={opt.key}
                      type="button"
                      disabled={submitted}
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.key }))}
                      className={`min-h-[108px] p-3 rounded-xl border flex flex-col items-center gap-2 transition-colors ${borderClass}`}
                    >
                      <span
                        className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${
                          isSelected ? 'bg-[#3A261B] text-[#F2C363]' : 'bg-[#EFEAE0] text-[#3A261B]'
                        }`}
                      >
                        {opt.key}
                      </span>
                      <SpatialSvgCell spec={opt.cell} size={70} />
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div className="p-4 bg-[#F6F3EC] border border-[#DDD5C7] rounded-xl text-sm text-[#3A261B] leading-relaxed">
                  <strong>Pembahasan:</strong> {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Pagination Bar */}
      <div className="flex items-center justify-between gap-3 pt-2">
        <button
          type="button"
          disabled={page === 0}
          onClick={() => {
            setPage((p) => Math.max(0, p - 1));
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-[#3A261B] bg-white border border-[#DDD5C7] hover:bg-[#EFEAE0] rounded-xl disabled:opacity-40"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Halaman Sebelumnya</span>
        </button>

        {page < totalPages - 1 ? (
          <button
            type="button"
            onClick={() => {
              setPage((p) => Math.min(totalPages - 1, p + 1));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="min-h-[44px] inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-white bg-[#3A261B] hover:bg-[#4E3425] rounded-xl"
          >
            <span>Halaman Berikutnya</span>
            <ChevronRight className="w-4 h-4 text-[#F2C363]" />
          </button>
        ) : !submitted ? (
          <button
            type="button"
            onClick={() => setSubmitted(true)}
            className="min-h-[44px] px-5 py-2.5 text-sm font-bold text-[#241811] bg-[#E0A73A] hover:bg-[#EBB64E] rounded-xl"
          >
            Selesai &amp; Periksa ({answeredCount}/{SPATIAL_QUESTIONS.length})
          </button>
        ) : null}
      </div>
    </div>
  );
}
