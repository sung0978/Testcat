import { CheckCircle2, Clock, Play, RotateCcw, TrendingUp } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { generateKraepelinColumns } from '../data/psikotesData';
import { ExamTrack, KraepelinSessionResult } from '../types/exam';
import { saveKraepelinResult } from '../utils/storage';
import { FullscreenButton } from './FullscreenButton';

interface KraepelinTestProps {
  track?: ExamTrack;
  onBack?: () => void;
}

type KraepelinPresetId = 'standard_40_10m' | 'pauli_40_20m' | 'endurance_20_5m' | 'warmup_4_1m';

const KRAEPELIN_PRESETS: {
  id: KraepelinPresetId;
  totalColumns: number;
  secondsPerColumn: number;
  durationMinutes: number;
  label: string;
}[] = [
  {
    id: 'standard_40_10m',
    totalColumns: 40,
    secondsPerColumn: 15,
    durationMinutes: 10,
    label: '40 Kolom · 10 Menit (Standar Lembar Asli)',
  },
  {
    id: 'pauli_40_20m',
    totalColumns: 40,
    secondsPerColumn: 30,
    durationMinutes: 20,
    label: '40 Kolom · 20 Menit (Pauli Penuh)',
  },
  {
    id: 'endurance_20_5m',
    totalColumns: 20,
    secondsPerColumn: 15,
    durationMinutes: 5,
    label: '20 Kolom · 5 Menit (Daya Tahan)',
  },
  {
    id: 'warmup_4_1m',
    totalColumns: 4,
    secondsPerColumn: 15,
    durationMinutes: 1,
    label: '4 Kolom · 1 Menit (Pemanasan)',
  },
];

export function KraepelinTest({ track = 'cpns', onBack }: KraepelinTestProps) {
  const trackTag = track === 'tni' ? 'Seleksi TNI' : track === 'polri' ? 'Seleksi Polri' : 'SKB CPNS';
  const [presetId, setPresetId] = useState<KraepelinPresetId>('standard_40_10m');
  const activePreset = KRAEPELIN_PRESETS.find((p) => p.id === presetId) ?? KRAEPELIN_PRESETS[0];
  const totalColumns = activePreset.totalColumns;
  const secondsPerColumn = activePreset.secondsPerColumn;
  const durationMinutes = activePreset.durationMinutes;

  const [phase, setPhase] = useState<'intro' | 'running' | 'result'>('intro');
  const [columns, setColumns] = useState<number[][]>([]);
  const [currentColIndex, setCurrentColIndex] = useState<number>(0);
  const [currentPairIndex, setCurrentPairIndex] = useState<number>(0);
  const [colSecondsLeft, setColSecondsLeft] = useState<number>(secondsPerColumn);
  const [columnStats, setColumnStats] = useState<{ columnIndex: number; attempted: number; correct: number }[]>([]);
  const [lastFeedback, setLastFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [result, setResult] = useState<KraepelinSessionResult | null>(null);

  const startTest = () => {
    const generated = generateKraepelinColumns(totalColumns, 30);
    setColumns(generated);
    setCurrentColIndex(0);
    setCurrentPairIndex(0);
    setColSecondsLeft(secondsPerColumn);
    setColumnStats(
      Array.from({ length: totalColumns }, (_, i) => ({
        columnIndex: i,
        attempted: 0,
        correct: 0,
      }))
    );
    setLastFeedback(null);
    setResult(null);
    setPhase('running');
  };

  const finishTest = useCallback(
    (finalStats: { columnIndex: number; attempted: number; correct: number }[]) => {
      const totalAttempted = finalStats.reduce((sum, s) => sum + s.attempted, 0);
      const totalCorrect = finalStats.reduce((sum, s) => sum + s.correct, 0);
      const accuracyPercent = totalAttempted > 0 ? Math.round((totalCorrect / totalAttempted) * 100) : 0;
      const speedPerMinute = durationMinutes > 0 ? Math.round(totalAttempted / durationMinutes) : 0;

      const mid = Math.floor(finalStats.length / 2);
      const firstHalfAvg =
        mid > 0 ? finalStats.slice(0, mid).reduce((a, b) => a + b.attempted, 0) / mid : 0;
      const secondHalfAvg =
        finalStats.length - mid > 0
          ? finalStats.slice(mid).reduce((a, b) => a + b.attempted, 0) / (finalStats.length - mid)
          : 0;

      let consistencyNote = 'Ritme kerja cenderung stabil dari awal hingga akhir sesi.';
      if (secondHalfAvg > firstHalfAvg + 1.2) {
        consistencyNote = 'Grafik menanjak: adaptasi cepat dan daya tahan konsentrasi membaik di paruh akhir.';
      } else if (firstHalfAvg > secondHalfAvg + 1.5) {
        consistencyNote = 'Grafik sedikit menurun di paruh akhir: latih menjaga fokus dan ritme napas pada menit terakhir.';
      }

      const sessionResult: KraepelinSessionResult = {
        id: `kraepelin-${Date.now()}`,
        track,
        completedAt: new Date().toISOString(),
        durationMinutes,
        secondsPerColumn,
        columnStats: finalStats,
        totalAttempted,
        totalCorrect,
        accuracyPercent,
        speedPerMinute,
        consistencyNote,
      };

      saveKraepelinResult(sessionResult);
      setResult(sessionResult);
      setPhase('result');
    },
    [durationMinutes, secondsPerColumn, track]
  );

  useEffect(() => {
    if (phase !== 'running') return;
    const timer = window.setInterval(() => {
      setColSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'running' || colSecondsLeft > 0) return;

    if (currentColIndex + 1 < totalColumns) {
      setCurrentColIndex((c) => c + 1);
      setCurrentPairIndex(0);
      setColSecondsLeft(secondsPerColumn);
      setLastFeedback(null);
    } else {
      finishTest(columnStats);
    }
  }, [colSecondsLeft, columnStats, currentColIndex, finishTest, phase, secondsPerColumn, totalColumns]);

  const handleDigitInput = useCallback(
    (digit: number) => {
      if (phase !== 'running') return;
      const activeCol = columns[currentColIndex];
      if (!activeCol || currentPairIndex >= activeCol.length - 1) return;

      const a = activeCol[currentPairIndex];
      const b = activeCol[currentPairIndex + 1];
      const expected = (a + b) % 10;
      const isCorrect = digit === expected;

      setLastFeedback(isCorrect ? 'correct' : 'wrong');

      setColumnStats((prev) =>
        prev.map((stat, idx) =>
          idx === currentColIndex
            ? {
                ...stat,
                attempted: stat.attempted + 1,
                correct: stat.correct + (isCorrect ? 1 : 0),
              }
            : stat
        )
      );

      if (currentPairIndex + 2 < activeCol.length) {
        setCurrentPairIndex((p) => p + 1);
      } else {
        if (currentColIndex + 1 < totalColumns) {
          setCurrentColIndex((c) => c + 1);
          setCurrentPairIndex(0);
          setColSecondsLeft(secondsPerColumn);
        } else {
          const updated = columnStats.map((stat, idx) =>
            idx === currentColIndex
              ? {
                  ...stat,
                  attempted: stat.attempted + 1,
                  correct: stat.correct + (isCorrect ? 1 : 0),
                }
              : stat
          );
          finishTest(updated);
        }
      }
    },
    [columnStats, columns, currentColIndex, currentPairIndex, finishTest, phase, secondsPerColumn, totalColumns]
  );

  useEffect(() => {
    if (phase !== 'running') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key >= '0' && e.key <= '9') {
        e.preventDefault();
        handleDigitInput(Number(e.key));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleDigitInput, phase]);

  const activeColumn = columns[currentColIndex] ?? [];

  const maxChartVal = useMemo(() => {
    if (!result) return 15;
    return Math.max(10, ...result.columnStats.map((s) => s.attempted));
  }, [result]);

  if (phase === 'intro') {
    return (
      <div className="bg-white border border-[#DDD5C7] rounded-2xl p-5 sm:p-8 space-y-6">
        <div className="space-y-2 max-w-3xl">
          <p className="text-xs font-medium text-[#6B5A4D]">Psikotes Kecepatan &amp; Ketahanan Kerja · {trackTag}</p>
          <h2 className="text-xl sm:text-2xl font-bold text-[#241811]">
            Simulasi Tes {track === 'tni' ? 'Pauli / Kraepelin TNI' : 'Kraepelin / Pauli (Tes Koran)'}
          </h2>
          <p className="text-sm text-[#55463B] leading-relaxed">
            Jumlahkan dua angka berurutan dari atas ke bawah, lalu ketikkan <strong>angka satuan</strong> hasil
            penjumlahannya (contoh: <span className="font-mono text-[#241811]">7 + 8 = 15</span>, tekan{' '}
            <span className="font-mono text-[#241811]">5</span>). Setiap{' '}
            <strong className="font-mono">{secondsPerColumn} detik</strong> sistem otomatis berpindah ke lajur kolom
            berikutnya hingga selesai {totalColumns} kolom.
          </p>
        </div>

        <div className="space-y-3">
          <label className="block text-sm font-semibold text-[#241811]">Pilih Standar Jumlah Kolom &amp; Durasi</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {KRAEPELIN_PRESETS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setPresetId(opt.id)}
                className={`min-h-[46px] px-4 py-2.5 text-left text-xs sm:text-sm font-semibold rounded-xl border transition-colors ${
                  presetId === opt.id
                    ? 'bg-[#3A261B] border-[#3A261B] text-[#F2C363]'
                    : 'bg-[#FAF8F4] border-[#DDD5C7] text-[#3A261B] hover:bg-[#EFEAE0]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-[#EAE3D5] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="min-h-[44px] text-sm font-semibold text-[#55463B] hover:text-[#241811]"
            >
              ← Kembali ke Daftar Psikotes
            </button>
          )}
          <button
            type="button"
            onClick={startTest}
            className="min-h-[46px] w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#3A261B] hover:bg-[#4E3425] rounded-xl transition-colors"
          >
            <Play className="w-4 h-4 text-[#F2C363]" />
            <span>Mulai Tes Kraepelin</span>
          </button>
        </div>
      </div>
    );
  }

  if (phase === 'running') {
    const firstDigit = activeColumn[currentPairIndex];
    const secondDigit = activeColumn[currentPairIndex + 1];

    return (
      <div className="bg-white border border-[#DDD5C7] rounded-2xl p-4 sm:p-8 space-y-5 sm:space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#EAE3D5]">
          <div>
            <p className="text-xs text-[#6B5A4D]">Lajur Aktif</p>
            <p className="text-sm sm:text-base font-bold text-[#241811] font-mono tabular-nums">
              Kolom {currentColIndex + 1} / {totalColumns}
            </p>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#EFEAE0] border border-[#DDD5C7] font-mono text-xs sm:text-sm font-semibold text-[#241811] tabular-nums">
              <Clock className="w-4 h-4 text-[#9A6408]" />
              <span>{colSecondsLeft} dtk</span>
            </div>

            <FullscreenButton />

            <button
              type="button"
              onClick={() => finishTest(columnStats)}
              className="min-h-[40px] px-3 py-2 text-xs font-semibold text-[#55463B] hover:text-[#241811] border border-[#DDD5C7] hover:bg-[#EFEAE0] rounded-lg"
            >
              Selesaikan
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
          {/* Left: Vertical Column Preview */}
          <div className="md:col-span-5 flex flex-col items-center">
            <div className="w-full max-w-xs bg-[#FAF4E8] border border-[#DFC79A] rounded-2xl p-4 sm:p-5 flex flex-col items-center space-y-3">
              <span className="text-xs text-[#55463B] font-medium">Pasangan Angka Saat Ini</span>

              <div className="flex items-center justify-center gap-3 sm:gap-4 py-1 sm:py-2">
                <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-white border-2 border-[#B87D14] flex items-center justify-center text-2xl sm:text-3xl font-mono font-bold text-[#241811] tabular-nums">
                  {firstDigit}
                </span>
                <span className="text-2xl font-mono text-[#6B5A4D]">+</span>
                <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-white border-2 border-[#B87D14] flex items-center justify-center text-2xl sm:text-3xl font-mono font-bold text-[#241811] tabular-nums">
                  {secondDigit}
                </span>
              </div>

              <div className="text-xs text-[#55463B] h-5">
                {lastFeedback === 'correct' && <span className="text-emerald-700 font-semibold">Input tercatat</span>}
                {lastFeedback === 'wrong' && (
                  <span className="text-amber-800 font-semibold">Terhitung selisih — lanjutkan fokus</span>
                )}
              </div>

              <div className="w-full pt-3 border-t border-[#E4D7BE] flex items-center justify-center gap-2 text-xs font-mono text-[#6B5A4D] tabular-nums">
                <span>Berikutnya:</span>
                {activeColumn.slice(currentPairIndex + 2, currentPairIndex + 6).map((d, idx) => (
                  <span key={idx} className="px-2 py-0.5 bg-white border border-[#DDD5C7] rounded text-[#241811]">
                    {d}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Touch / Click Numpad + Keyboard Hint */}
          <div className="md:col-span-7 space-y-3.5">
            <p className="text-sm text-[#55463B]">
              Ketik angka satuan (<span className="font-mono font-semibold text-[#241811]">0–9</span>) di keyboard atau
              ketuk tombol di bawah ini:
            </p>
            <div className="grid grid-cols-5 gap-2 sm:gap-2.5 max-w-md">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => handleDigitInput(num)}
                  className="min-h-[54px] sm:min-h-[58px] rounded-xl bg-[#F6F3EC] hover:bg-[#3A261B] hover:text-[#F2C363] border border-[#DDD5C7] hover:border-[#3A261B] text-xl font-mono font-bold text-[#241811] transition-colors active:scale-95"
                >
                  {num}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!result) return null;

  return (
    <div className="bg-white border border-[#DDD5C7] rounded-2xl p-5 sm:p-8 space-y-6 sm:space-y-7">
      <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[#EAE3D5]">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
            <CheckCircle2 className="w-4 h-4" />
            <span>Sesi Tes Kraepelin Selesai</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#241811]">Analisis Kecepatan &amp; Ketahanan Kerja</h2>
        </div>

        <button
          type="button"
          onClick={startTest}
          className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#3A261B] hover:bg-[#4E3425] rounded-xl"
        >
          <RotateCcw className="w-4 h-4 text-[#F2C363]" />
          <span>Ulangi Tes</span>
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="p-4 bg-[#F6F3EC] border border-[#DDD5C7] rounded-xl">
          <p className="text-xs text-[#6B5A4D]">Total Dijawab</p>
          <p className="mt-1 text-2xl font-bold font-mono text-[#241811] tabular-nums">{result.totalAttempted}</p>
        </div>
        <div className="p-4 bg-[#F6F3EC] border border-[#DDD5C7] rounded-xl">
          <p className="text-xs text-[#6B5A4D]">Jawaban Benar</p>
          <p className="mt-1 text-2xl font-bold font-mono text-emerald-700 tabular-nums">{result.totalCorrect}</p>
        </div>
        <div className="p-4 bg-[#FAF4E8] border border-[#DFC79A] rounded-xl">
          <p className="text-xs text-[#6B5A4D]">Akurasi Ketelitian</p>
          <p className="mt-1 text-2xl font-bold font-mono text-[#9A6408] tabular-nums">{result.accuracyPercent}%</p>
        </div>
        <div className="p-4 bg-[#F6F3EC] border border-[#DDD5C7] rounded-xl">
          <p className="text-xs text-[#6B5A4D]">Kecepatan Rata-rata</p>
          <p className="mt-1 text-2xl font-bold font-mono text-[#241811] tabular-nums">
            {result.speedPerMinute} <span className="text-xs font-sans font-normal text-[#6B5A4D]">/ mnt</span>
          </p>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-[#241811] flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-[#9A6408]" />
            <span>Grafik Performa Per Lajur (Kolom 1 – {result.columnStats.length})</span>
          </h3>
          <span className="text-xs text-[#6B5A4D]">Garis cokelat: Dijawab · Garis hijau: Benar</span>
        </div>

        <div className="border border-[#DDD5C7] rounded-xl p-3 sm:p-4 bg-[#FAF8F4] overflow-x-auto">
          <svg viewBox="0 0 720 205" className="w-full min-w-[580px] h-52">
            {[0, 0.25, 0.5, 0.75, 1].map((ratio, idx) => {
              const y = 170 - ratio * 140;
              return (
                <g key={idx}>
                  <line x1="36" y1={y} x2="700" y2={y} stroke="#E4DDD0" strokeWidth="1" />
                  <text x="28" y={y + 4} textAnchor="end" fontSize="10" fill="#6B5A4D" className="font-mono">
                    {Math.round(ratio * maxChartVal)}
                  </text>
                </g>
              );
            })}

            {result.columnStats.length > 1 && (
              <>
                <polyline
                  fill="none"
                  stroke="#3A261B"
                  strokeWidth="2.5"
                  points={result.columnStats
                    .map((s, i) => {
                      const x = 48 + i * (640 / Math.max(1, result.columnStats.length - 1));
                      const y = 170 - (s.attempted / maxChartVal) * 140;
                      return `${x},${y}`;
                    })
                    .join(' ')}
                />
                <polyline
                  fill="none"
                  stroke="#047857"
                  strokeWidth="2"
                  strokeDasharray="4 3"
                  points={result.columnStats
                    .map((s, i) => {
                      const x = 48 + i * (640 / Math.max(1, result.columnStats.length - 1));
                      const y = 170 - (s.correct / maxChartVal) * 140;
                      return `${x},${y}`;
                    })
                    .join(' ')}
                />
              </>
            )}

            {result.columnStats.map((s, i) => {
              const len = result.columnStats.length;
              const x = len === 1 ? 360 : 48 + i * (640 / Math.max(1, len - 1));
              const y = 170 - (s.attempted / maxChartVal) * 140;
              const showLabel = len <= 16 || i === 0 || i === len - 1 || (i + 1) % 5 === 0;
              return (
                <g key={s.columnIndex}>
                  <circle
                    cx={x}
                    cy={y}
                    r={len > 24 ? '3' : '4.5'}
                    fill="#B87D14"
                    stroke="#3A261B"
                    strokeWidth="1.2"
                  />
                  {showLabel && (
                    <text x={x} y="188" textAnchor="middle" fontSize="10" fill="#55463B" className="font-mono">
                      K{i + 1}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        <p className="text-sm text-[#3A261B] bg-[#F6F3EC] border border-[#DDD5C7] rounded-xl p-4">
          <strong>Evaluasi Ritme Kerja:</strong> {result.consistencyNote}
        </p>
      </div>
    </div>
  );
}
