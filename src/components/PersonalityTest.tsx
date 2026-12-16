import { CheckCircle2, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { useMemo, useState } from 'react';
import { EPPS_CONSISTENCY_PAIR_MAP, PERSONALITY_PAIRS } from '../data/psikotesData';
import { ExamTrack, PersonalityDimension, PersonalityResult } from '../types/exam';
import { savePersonalityResult } from '../utils/storage';

interface PersonalityTestProps {
  track?: ExamTrack;
}

const DIMENSION_DESCRIPTIONS: Record<PersonalityDimension, string> = {
  Ketelitian:
    'Unggul dalam akurasi administrasi, audit dokumen, kepatuhan terhadap SOP, dan meminimalkan kesalahan detail.',
  Kepemimpinan:
    'Siap mengambil peran koordinasi, membagi tanggung jawab tim, dan mengambil keputusan tegas saat situasi mendesak.',
  Kolaborasi:
    'Menonjol dalam membangun jejaring lintas unit, komunikasi empatik, serta menyelaraskan kepentingan beragam pihak.',
  Ketahanan:
    'Stabil menghadapi tekanan target mendadak, keluhan layanan publik, dan pekerjaan berulang jangka panjang.',
};

const PAIRS_PER_PAGE = 25;

export function PersonalityTest({ track = 'cpns' }: PersonalityTestProps) {
  const trackLabel =
    track === 'tni' ? 'Kepribadian Prajurit TNI' : track === 'polri' ? 'Kepribadian Polri' : 'Karakter Kerja ASN';

  const [mode, setMode] = useState<'standard_225' | 'quick_24'>('standard_225');
  const [page, setPage] = useState(0);
  const [choices, setChoices] = useState<Record<string, 'A' | 'B'>>({});
  const [result, setResult] = useState<PersonalityResult | null>(null);
  const [consistencyScore, setConsistencyScore] = useState<number | null>(null);

  const activePairs = useMemo(
    () => (mode === 'standard_225' ? PERSONALITY_PAIRS : PERSONALITY_PAIRS.slice(0, 24)),
    [mode]
  );

  const totalPages = Math.ceil(activePairs.length / PAIRS_PER_PAGE);
  const pagePairs = activePairs.slice(page * PAIRS_PER_PAGE, (page + 1) * PAIRS_PER_PAGE);

  const answeredCount = activePairs.filter((p) => Boolean(choices[p.id])).length;
  const allAnswered = answeredCount === activePairs.length;

  const dimensionMaxCounts = useMemo(() => {
    const maxes: Record<PersonalityDimension, number> = {
      Ketelitian: 0,
      Kepemimpinan: 0,
      Kolaborasi: 0,
      Ketahanan: 0,
    };
    activePairs.forEach((p) => {
      maxes[p.optionA.dimension] += 1;
      maxes[p.optionB.dimension] += 1;
    });
    return maxes;
  }, [activePairs]);

  const handleModeChange = (nextMode: 'standard_225' | 'quick_24') => {
    setMode(nextMode);
    setPage(0);
    setChoices({});
    setResult(null);
    setConsistencyScore(null);
  };

  const handleSubmit = () => {
    const scores: Record<PersonalityDimension, number> = {
      Ketelitian: 0,
      Kepemimpinan: 0,
      Kolaborasi: 0,
      Ketahanan: 0,
    };

    activePairs.forEach((pair) => {
      const picked = choices[pair.id];
      if (picked === 'A') scores[pair.optionA.dimension] += 1;
      if (picked === 'B') scores[pair.optionB.dimension] += 1;
    });

    if (mode === 'standard_225') {
      let consistentCount = 0;
      EPPS_CONSISTENCY_PAIR_MAP.forEach(({ checkIndex, baseIndex }) => {
        const basePair = PERSONALITY_PAIRS[baseIndex];
        const checkPair = PERSONALITY_PAIRS[checkIndex];
        const basePick = choices[basePair.id];
        const checkPick = choices[checkPair.id];
        if (basePick && checkPick) {
          const baseDim = basePick === 'A' ? basePair.optionA.dimension : basePair.optionB.dimension;
          const checkDim = checkPick === 'A' ? checkPair.optionA.dimension : checkPair.optionB.dimension;
          if (baseDim === checkDim) {
            consistentCount += 1;
          }
        }
      });
      setConsistencyScore(consistentCount);
    } else {
      setConsistencyScore(null);
    }

    const sorted = (Object.entries(scores) as [PersonalityDimension, number][]).sort((a, b) => b[1] - a[1]);
    const computed: PersonalityResult = {
      id: `epps-${Date.now()}`,
      track,
      completedAt: new Date().toISOString(),
      scores,
      dominantTrait: sorted[0][0],
    };

    savePersonalityResult(computed);
    setResult(computed);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setChoices({});
    setResult(null);
    setConsistencyScore(null);
    setPage(0);
  };

  if (result) {
    return (
      <div className="bg-white border border-[#DDD5C7] rounded-2xl p-5 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[#EAE3D5]">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="w-4 h-4" />
              <span>Pemetaan Selesai ({activePairs.length} Pasang Pernyataan)</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#241811]">
              Profil Dominan: {result.dominantTrait}
            </h2>
            <p className="text-sm text-[#55463B]">{DIMENSION_DESCRIPTIONS[result.dominantTrait]}</p>
            {consistencyScore !== null && (
              <p className="pt-1 text-xs font-mono font-semibold text-[#9A6408] tabular-nums">
                Indeks Konsistensi Jawaban (9 Pasangan Verifikasi EPPS): {consistencyScore} / 9 (
                {Math.round((consistencyScore / 9) * 100)}%)
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#3A261B] hover:bg-[#4E3425] rounded-xl"
          >
            <RotateCcw className="w-4 h-4 text-[#F2C363]" />
            <span>Isi Ulang Pemetaan</span>
          </button>
        </div>

        <div className="space-y-4">
          {(Object.entries(result.scores) as [PersonalityDimension, number][]).map(([dim, val]) => {
            const maxDim = Math.max(1, dimensionMaxCounts[dim]);
            const pct = Math.round((val / maxDim) * 100);
            return (
              <div key={dim} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-[#241811]">{dim}</span>
                  <span className="font-mono text-[#55463B] tabular-nums">
                    {val} / {maxDim} pilihan ({pct}%)
                  </span>
                </div>
                <div className="h-3 bg-[#EFEAE0] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#3A261B] rounded-full transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <p className="text-xs text-[#6B5A4D]">{DIMENSION_DESCRIPTIONS[dim]}</p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="bg-white border border-[#DDD5C7] rounded-2xl p-4 sm:p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="max-w-3xl">
            <h2 className="text-lg sm:text-xl font-bold text-[#241811]">
              Tes {trackLabel} (Model EPPS Berpasangan)
            </h2>
            <p className="mt-1 text-sm text-[#55463B]">
              Pilih <strong>salah satu</strong> pernyataan yang paling menggambarkan kebiasaan kerja Anda. Versi standar
              penuh berisi <strong>225 pasang pernyataan</strong> lengkap dengan pasangan uji konsistensi seperti lembar
              ujian psikotes asli.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div className="inline-flex p-1 bg-[#EFEAE0] border border-[#DDD5C7] rounded-xl text-xs">
              <button
                type="button"
                onClick={() => handleModeChange('standard_225')}
                className={`min-h-[38px] px-3 py-1.5 rounded-lg font-semibold transition-colors whitespace-nowrap ${
                  mode === 'standard_225' ? 'bg-[#3A261B] text-[#F2C363]' : 'text-[#55463B] hover:text-[#241811]'
                }`}
              >
                Standar Asli (225 Pasang)
              </button>
              <button
                type="button"
                onClick={() => handleModeChange('quick_24')}
                className={`min-h-[38px] px-3 py-1.5 rounded-lg font-semibold transition-colors whitespace-nowrap ${
                  mode === 'quick_24' ? 'bg-[#3A261B] text-[#F2C363]' : 'text-[#55463B] hover:text-[#241811]'
                }`}
              >
                Ringkas (24 Pasang)
              </button>
            </div>

            <span className="text-sm font-mono font-semibold text-[#3A261B] bg-[#EFEAE0] px-3 py-2 rounded-lg tabular-nums">
              {answeredCount} / {activePairs.length}
            </span>
          </div>
        </div>

        {/* Page Jump Navigator */}
        {totalPages > 1 && (
          <div className="pt-3 border-t border-[#EAE3D5] flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {Array.from({ length: totalPages }, (_, pIdx) => {
                const slice = activePairs.slice(pIdx * PAIRS_PER_PAGE, (pIdx + 1) * PAIRS_PER_PAGE);
                const sliceDone = slice.filter((p) => Boolean(choices[p.id])).length;
                const isDoneAll = sliceDone === slice.length;
                const isCurrent = pIdx === page;
                return (
                  <button
                    key={pIdx}
                    type="button"
                    onClick={() => setPage(pIdx)}
                    className={`min-h-[34px] px-2.5 py-1 rounded-lg border text-xs font-mono font-semibold tabular-nums transition-colors ${
                      isCurrent
                        ? 'bg-[#3A261B] border-[#3A261B] text-[#F2C363]'
                        : isDoneAll
                        ? 'bg-emerald-50 border-emerald-400 text-emerald-800'
                        : 'bg-[#FAF8F4] border-[#DDD5C7] text-[#3A261B] hover:bg-[#EFEAE0]'
                    }`}
                  >
                    Hal {pIdx + 1} ({sliceDone}/{slice.length})
                  </button>
                );
              })}
            </div>
            <span className="text-xs text-[#6B5A4D] font-mono tabular-nums">
              Nomor {page * PAIRS_PER_PAGE + 1}–{Math.min((page + 1) * PAIRS_PER_PAGE, activePairs.length)}
            </span>
          </div>
        )}
      </div>

      <div className="space-y-3.5">
        {pagePairs.map((pair, localIdx) => {
          const idx = page * PAIRS_PER_PAGE + localIdx;
          const picked = choices[pair.id];
          return (
            <div key={pair.id} className="bg-white border border-[#DDD5C7] rounded-2xl p-4 sm:p-5 space-y-3">
              <div className="text-xs font-mono font-semibold text-[#6B5A4D] tabular-nums">
                Pasangan Pernyataan {idx + 1} dari {activePairs.length}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {(['A', 'B'] as const).map((optKey) => {
                  const opt = optKey === 'A' ? pair.optionA : pair.optionB;
                  const active = picked === optKey;
                  return (
                    <button
                      key={optKey}
                      type="button"
                      onClick={() => setChoices((prev) => ({ ...prev, [pair.id]: optKey }))}
                      className={`min-h-[56px] text-left p-4 rounded-xl border transition-colors flex items-start gap-3 ${
                        active
                          ? 'bg-[#FAF4E8] border-[#B87D14] text-[#241811]'
                          : 'bg-[#FAF8F4] border-[#DDD5C7] hover:bg-[#EFEAE0] text-[#3A261B]'
                      }`}
                    >
                      <span
                        className={`w-6 h-6 rounded flex items-center justify-center text-xs font-mono font-bold shrink-0 ${
                          active
                            ? 'bg-[#3A261B] text-[#F2C363]'
                            : 'bg-white border border-[#D8CEBC] text-[#3A261B]'
                        }`}
                      >
                        {optKey}
                      </span>
                      <span className="text-sm leading-relaxed">{opt.text}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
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

        <div className="flex items-center gap-3">
          {page < totalPages - 1 && (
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
          )}

          <button
            type="button"
            disabled={!allAnswered}
            onClick={handleSubmit}
            className="min-h-[46px] px-6 py-3 text-sm font-bold text-[#241811] bg-[#E0A73A] hover:bg-[#EBB64E] rounded-xl disabled:opacity-45 disabled:cursor-not-allowed transition-colors tabular-nums"
          >
            Lihat Profil Karakter Kerja ({answeredCount}/{activePairs.length})
          </button>
        </div>
      </div>
    </div>
  );
}
