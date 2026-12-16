import { CheckCircle2, Clock, Play, RotateCcw, TrendingUp } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { ExamTrack, KecermatanSessionResult, OptionKey } from '../types/exam';
import { saveKecermatanResult } from '../utils/storage';
import { FullscreenButton } from './FullscreenButton';

interface PolriKecermatanTestProps {
  track?: ExamTrack;
}

type StimulusType = 'huruf' | 'angka' | 'simbol' | 'campuran';

interface KecermatanItem {
  displayed: string[];
  missingKey: OptionKey;
  missingChar: string;
}

interface KecermatanColumn {
  keyMap: Record<OptionKey, string>;
  items: KecermatanItem[];
}

const OPTION_KEYS: OptionKey[] = ['A', 'B', 'C', 'D', 'E'];

const LETTER_POOL = 'ABCDEFGHJKLMNPQRSTUVWXYZ'.split('');
const DIGIT_POOL = '1234567890'.split('');
const SYMBOL_POOL = ['▲', '●', '■', '◆', '★', '✦', '✚', '✖', '▼', '⬟'];
const MIXED_POOL = ['A', 'B', 'K', 'M', 'R', '2', '4', '7', '9', '▲', '●', '■', '★'];

function pickFiveDistinct(pool: string[]): string[] {
  const copy = [...pool];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, 5);
}

function generateKecermatanColumns(
  stimulus: StimulusType,
  columnCount: number,
  itemsPerColumn: number
): KecermatanColumn[] {
  const pool =
    stimulus === 'huruf'
      ? LETTER_POOL
      : stimulus === 'angka'
      ? DIGIT_POOL
      : stimulus === 'simbol'
      ? SYMBOL_POOL
      : MIXED_POOL;

  const columns: KecermatanColumn[] = [];
  for (let c = 0; c < columnCount; c++) {
    const fiveChars = pickFiveDistinct(pool);
    const keyMap: Record<OptionKey, string> = {
      A: fiveChars[0],
      B: fiveChars[1],
      C: fiveChars[2],
      D: fiveChars[3],
      E: fiveChars[4],
    };

    const items: KecermatanItem[] = [];
    for (let i = 0; i < itemsPerColumn; i++) {
      const missingIdx = Math.floor(Math.random() * 5);
      const missingKey = OPTION_KEYS[missingIdx];
      const missingChar = fiveChars[missingIdx];
      const remaining = fiveChars.filter((_, idx) => idx !== missingIdx);
      for (let k = remaining.length - 1; k > 0; k--) {
        const r = Math.floor(Math.random() * (k + 1));
        [remaining[k], remaining[r]] = [remaining[r], remaining[k]];
      }
      items.push({
        displayed: remaining,
        missingKey,
        missingChar,
      });
    }

    columns.push({ keyMap, items });
  }
  return columns;
}

export function PolriKecermatanTest({ track = 'polri' }: PolriKecermatanTestProps) {
  const trackLabel = track === 'tni' ? 'TNI' : track === 'cpns' ? 'CPNS' : 'Polri';
  const targetScore = track === 'tni' ? 60 : 61;
  const [stimulusType, setStimulusType] = useState<StimulusType>('huruf');
  const [presetMode, setPresetMode] = useState<'national' | 'warmup'>('national');
  const [phase, setPhase] = useState<'intro' | 'running' | 'result'>('intro');

  const columnCount = presetMode === 'national' ? 10 : 3;
  const itemsPerColumn = presetMode === 'national' ? 50 : 30;
  const secondsPerColumn = 60;

  const [columns, setColumns] = useState<KecermatanColumn[]>([]);
  const [currentColIndex, setCurrentColIndex] = useState<number>(0);
  const [currentItemIndex, setCurrentItemIndex] = useState<number>(0);
  const [colSecondsLeft, setColSecondsLeft] = useState<number>(secondsPerColumn);
  const [columnStats, setColumnStats] = useState<{ columnIndex: number; attempted: number; correct: number }[]>([]);
  const [result, setResult] = useState<KecermatanSessionResult | null>(null);

  const startTest = () => {
    const generated = generateKecermatanColumns(stimulusType, columnCount, itemsPerColumn);
    setColumns(generated);
    setCurrentColIndex(0);
    setCurrentItemIndex(0);
    setColSecondsLeft(secondsPerColumn);
    setColumnStats(
      Array.from({ length: columnCount }, (_, idx) => ({
        columnIndex: idx,
        attempted: 0,
        correct: 0,
      }))
    );
    setResult(null);
    setPhase('running');
  };

  const finishTest = useCallback(
    (finalStats: { columnIndex: number; attempted: number; correct: number }[]) => {
      const totalAttempted = finalStats.reduce((sum, s) => sum + s.attempted, 0);
      const totalCorrect = finalStats.reduce((sum, s) => sum + s.correct, 0);
      const maxTotal = columnCount * itemsPerColumn;
      const accuracyPercent = totalAttempted > 0 ? Math.round((totalCorrect / totalAttempted) * 100) : 0;
      const completionRatio = maxTotal > 0 ? totalCorrect / maxTotal : 0;
      const polriScoreEstimate = Math.min(
        100,
        Math.round(completionRatio * 65 + (accuracyPercent / 100) * 35)
      );

      const mid = Math.floor(finalStats.length / 2);
      const firstAvg = mid > 0 ? finalStats.slice(0, mid).reduce((a, b) => a + b.correct, 0) / mid : 0;
      const secondAvg =
        finalStats.length - mid > 0
          ? finalStats.slice(mid).reduce((a, b) => a + b.correct, 0) / (finalStats.length - mid)
          : 0;

      let consistencyNote = 'Grafik kestabilan terjaga konsisten dari Kolom 1 hingga kolom terakhir.';
      if (secondAvg > firstAvg + 2) {
        consistencyNote = 'Grafik meningkat: kecepatan adaptasi visual membaik pada paruh akhir tes.';
      } else if (firstAvg > secondAvg + 3) {
        consistencyNote =
          'Terjadi sedikit penurunan di kolom akhir: latih ketahanan fokus mata saat menghadapi 10 kolom beruntun.';
      }

      const sessionResult: KecermatanSessionResult = {
        id: `kecermatan-${Date.now()}`,
        track,
        completedAt: new Date().toISOString(),
        stimulusType,
        columnCount,
        itemsPerColumn,
        secondsPerColumn,
        columnStats: finalStats,
        totalAttempted,
        totalCorrect,
        accuracyPercent,
        polriScoreEstimate,
        consistencyNote,
      };

      saveKecermatanResult(sessionResult);
      setResult(sessionResult);
      setPhase('result');
    },
    [columnCount, itemsPerColumn, secondsPerColumn, stimulusType, track]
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
    if (currentColIndex + 1 < columnCount) {
      setCurrentColIndex((c) => c + 1);
      setCurrentItemIndex(0);
      setColSecondsLeft(secondsPerColumn);
    } else {
      finishTest(columnStats);
    }
  }, [colSecondsLeft, columnCount, columnStats, currentColIndex, finishTest, phase, secondsPerColumn]);

  const handleAnswer = useCallback(
    (chosenKey: OptionKey) => {
      if (phase !== 'running') return;
      const activeColumn = columns[currentColIndex];
      const activeItem = activeColumn?.items[currentItemIndex];
      if (!activeColumn || !activeItem) return;

      const isCorrect = chosenKey === activeItem.missingKey;

      const updatedStats = columnStats.map((stat, idx) =>
        idx === currentColIndex
          ? {
              ...stat,
              attempted: stat.attempted + 1,
              correct: stat.correct + (isCorrect ? 1 : 0),
            }
          : stat
      );
      setColumnStats(updatedStats);

      if (currentItemIndex + 1 < activeColumn.items.length) {
        setCurrentItemIndex((i) => i + 1);
      } else if (currentColIndex + 1 < columnCount) {
        setCurrentColIndex((c) => c + 1);
        setCurrentItemIndex(0);
        setColSecondsLeft(secondsPerColumn);
      } else {
        finishTest(updatedStats);
      }
    },
    [columnCount, columnStats, columns, currentColIndex, currentItemIndex, finishTest, phase, secondsPerColumn]
  );

  useEffect(() => {
    if (phase !== 'running') return;
    const onKeyDown = (e: KeyboardEvent) => {
      const map: Record<string, OptionKey> = {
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
      const mapped = map[e.key.toLowerCase()];
      if (mapped) {
        e.preventDefault();
        handleAnswer(mapped);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleAnswer, phase]);

  const activeCol = columns[currentColIndex];
  const activeItem = activeCol?.items[currentItemIndex];

  const maxChartY = useMemo(() => {
    if (!result) return 50;
    return result.itemsPerColumn;
  }, [result]);

  if (phase === 'intro') {
    return (
      <div className="bg-white border border-[#DDD5C7] rounded-2xl p-5 sm:p-8 space-y-6">
        <div className="space-y-2 max-w-3xl">
          <p className="text-xs font-medium text-[#6B5A4D]">
            CAT Psikologi Seleksi {trackLabel} · Standar 10 Kolom × 50 Soal
          </p>
          <h2 className="text-xl sm:text-2xl font-bold text-[#241811]">
            Tes Kecermatan {trackLabel} (Karakter Hilang)
          </h2>
          <p className="text-sm text-[#55463B] leading-relaxed">
            Setiap kolom menampilkan 5 karakter kunci (<span className="font-mono font-semibold text-[#241811]">A–E</span>). Pada
            setiap soal, terdapat 4 karakter tampil dan <strong>1 karakter hilang</strong>. Pilih huruf posisi kunci
            yang hilang secepat mungkin sebelum waktu <strong>60 detik per kolom</strong> bergeser otomatis.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          <div className="space-y-2.5">
            <label className="block text-sm font-semibold text-[#241811]">Format Jumlah Kolom</label>
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => setPresetMode('national')}
                className={`min-h-[48px] text-left px-4 py-3 rounded-xl border text-sm font-semibold transition-colors ${
                  presetMode === 'national'
                    ? 'bg-[#3A261B] border-[#3A261B] text-[#F2C363]'
                    : 'bg-[#FAF8F4] border-[#DDD5C7] text-[#3A261B] hover:bg-[#EFEAE0]'
                }`}
              >
                Standar Nasional {trackLabel} — 10 Kolom × 50 Soal (10 Menit)
              </button>
              <button
                type="button"
                onClick={() => setPresetMode('warmup')}
                className={`min-h-[48px] text-left px-4 py-3 rounded-xl border text-sm font-semibold transition-colors ${
                  presetMode === 'warmup'
                    ? 'bg-[#3A261B] border-[#3A261B] text-[#F2C363]'
                    : 'bg-[#FAF8F4] border-[#DDD5C7] text-[#3A261B] hover:bg-[#EFEAE0]'
                }`}
              >
                Pemanasan Singkat — 3 Kolom × 30 Soal (3 Menit)
              </button>
            </div>
          </div>

          <div className="space-y-2.5">
            <label className="block text-sm font-semibold text-[#241811]">Jenis Stimulus Karakter</label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'huruf' as const, label: 'Huruf Hilang' },
                { id: 'angka' as const, label: 'Angka Hilang' },
                { id: 'simbol' as const, label: 'Simbol Hilang' },
                { id: 'campuran' as const, label: 'Kombinasi Acak' },
              ].map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setStimulusType(st.id)}
                  className={`min-h-[46px] px-3.5 py-2.5 rounded-xl border text-sm font-semibold transition-colors ${
                    stimulusType === st.id
                      ? 'bg-[#E0A73A] border-[#B87D14] text-[#241811]'
                      : 'bg-[#FAF8F4] border-[#DDD5C7] text-[#3A261B] hover:bg-[#EFEAE0]'
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-[#EAE3D5] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <span className="text-xs text-[#6B5A4D]">
            Pintasan keyboard selama tes: tombol <span className="font-mono font-semibold text-[#241811]">A–E</span>{' '}
            atau <span className="font-mono font-semibold text-[#241811]">1–5</span>
          </span>
          <button
            type="button"
            onClick={startTest}
            className="min-h-[46px] w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#3A261B] hover:bg-[#4E3425] rounded-xl shrink-0 transition-colors"
          >
            <Play className="w-4 h-4 text-[#F2C363]" />
            <span>Mulai Tes Kecermatan</span>
          </button>
        </div>
      </div>
    );
  }

  if (phase === 'running' && activeCol && activeItem) {
    return (
      <div className="bg-white border border-[#DDD5C7] rounded-2xl p-4 sm:p-8 space-y-5 sm:space-y-6">
        {/* Top Column Status */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#EAE3D5]">
          <div className="space-y-0.5">
            <p className="text-xs text-[#6B5A4D]">CAT Kecermatan {trackLabel} · Stimulus {stimulusType}</p>
            <p className="text-sm sm:text-base font-bold text-[#241811] font-mono tabular-nums">
              Kolom {currentColIndex + 1} / {columnCount} · Soal {currentItemIndex + 1} / {itemsPerColumn}
            </p>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <div
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg border font-mono text-xs sm:text-sm font-semibold tabular-nums ${
                colSecondsLeft <= 10
                  ? 'bg-rose-50 border-rose-300 text-rose-700'
                  : 'bg-[#EFEAE0] border-[#DDD5C7] text-[#241811]'
              }`}
            >
              <Clock className="w-4 h-4 text-[#9A6408]" />
              <span>{colSecondsLeft} dtk</span>
            </div>

            <FullscreenButton />

            <button
              type="button"
              onClick={() => finishTest(columnStats)}
              className="min-h-[40px] px-3 py-2 text-xs font-semibold text-[#55463B] hover:text-[#241811] border border-[#DDD5C7] hover:bg-[#EFEAE0] rounded-lg"
            >
              Akhiri
            </button>
          </div>
        </div>

        {/* Reference Key Table (A B C D E) */}
        <div className="max-w-xl mx-auto space-y-5 sm:space-y-6 py-1 sm:py-2">
          <div className="space-y-2">
            <p className="text-xs font-medium text-center text-[#6B5A4D]">Kunci Acuan Kolom {currentColIndex + 1}</p>
            <div className="grid grid-cols-5 gap-1.5 sm:gap-2.5">
              {OPTION_KEYS.map((key) => (
                <div
                  key={key}
                  className="border border-[#DDD5C7] bg-[#FAF8F4] rounded-xl overflow-hidden text-center"
                >
                  <div className="py-1.5 bg-[#3A261B] text-[#F2C363] text-xs font-mono font-bold">{key}</div>
                  <div className="py-2.5 sm:py-3 text-xl sm:text-2xl font-mono font-bold text-[#241811]">
                    {activeCol.keyMap[key]}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4 Visible Characters */}
          <div className="bg-[#FAF4E8] border border-[#DFC79A] rounded-2xl p-4 sm:p-6 text-center space-y-3">
            <p className="text-xs font-medium text-[#55463B]">Pilih posisi kunci yang HILANG dari barisan berikut:</p>
            <div className="flex items-center justify-center gap-2.5 sm:gap-4">
              {activeItem.displayed.map((ch, idx) => (
                <span
                  key={idx}
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-white border border-[#D8CEBC] flex items-center justify-center text-xl sm:text-2xl font-mono font-bold text-[#241811] shadow-xs"
                >
                  {ch}
                </span>
              ))}
            </div>
          </div>

          {/* Answer Buttons A-E */}
          <div className="grid grid-cols-5 gap-2 sm:gap-2.5">
            {OPTION_KEYS.map((key, idx) => (
              <button
                key={key}
                type="button"
                onClick={() => handleAnswer(key)}
                className="min-h-[56px] sm:min-h-[64px] rounded-xl bg-white hover:bg-[#3A261B] hover:text-[#F2C363] border-2 border-[#DDD5C7] hover:border-[#3A261B] text-lg font-mono font-bold text-[#241811] transition-colors active:scale-95 flex flex-col items-center justify-center"
              >
                <span>{key}</span>
                <span className="text-[10px] font-normal opacity-60 hidden sm:inline">[{idx + 1}]</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!result) return null;

  const passedEstimate = result.polriScoreEstimate >= targetScore;

  return (
    <div className="bg-white border border-[#DDD5C7] rounded-2xl p-5 sm:p-8 space-y-6 sm:space-y-7">
      <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[#EAE3D5]">
        <div className="space-y-1">
          <div
            className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
              passedEstimate ? 'text-emerald-700' : 'text-amber-800'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>
              {passedEstimate
                ? `Memenuhi Target Standar Psikologi ${trackLabel} (≥ ${targetScore})`
                : `Perlu Latihan Kecepatan Tambahan (Target ≥ ${targetScore})`}
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#241811]">Hasil Tes Kecermatan {trackLabel}</h2>
        </div>

        <button
          type="button"
          onClick={startTest}
          className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#3A261B] hover:bg-[#4E3425] rounded-xl"
        >
          <RotateCcw className="w-4 h-4 text-[#F2C363]" />
          <span>Ulangi Tes Kecermatan</span>
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="p-4 bg-[#FAF4E8] border border-[#DFC79A] rounded-xl">
          <p className="text-xs text-[#6B5A4D]">Estimasi Skor {trackLabel}</p>
          <p className="mt-1 text-2xl font-bold font-mono text-[#9A6408] tabular-nums">
            {result.polriScoreEstimate} <span className="text-xs font-normal text-[#6B5A4D]">/ 100</span>
          </p>
        </div>
        <div className="p-4 bg-[#F6F3EC] border border-[#DDD5C7] rounded-xl">
          <p className="text-xs text-[#6B5A4D]">Total Terjawab</p>
          <p className="mt-1 text-2xl font-bold font-mono text-[#241811] tabular-nums">
            {result.totalAttempted}{' '}
            <span className="text-xs font-normal text-[#6B5A4D]">/ {result.columnCount * result.itemsPerColumn}</span>
          </p>
        </div>
        <div className="p-4 bg-[#F6F3EC] border border-[#DDD5C7] rounded-xl">
          <p className="text-xs text-[#6B5A4D]">Jawaban Benar</p>
          <p className="mt-1 text-2xl font-bold font-mono text-emerald-700 tabular-nums">{result.totalCorrect}</p>
        </div>
        <div className="p-4 bg-[#F6F3EC] border border-[#DDD5C7] rounded-xl">
          <p className="text-xs text-[#6B5A4D]">Akurasi Ketelitian</p>
          <p className="mt-1 text-2xl font-bold font-mono text-[#241811] tabular-nums">{result.accuracyPercent}%</p>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-[#241811] flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-[#9A6408]" />
            <span>Grafik Ketahanan 10 Kolom (Skor Benar Per Kolom)</span>
          </h3>
          <span className="text-xs text-[#6B5A4D]">Maksimal {result.itemsPerColumn} butir / kolom</span>
        </div>

        <div className="border border-[#DDD5C7] rounded-xl p-3 sm:p-4 bg-[#FAF8F4] overflow-x-auto">
          <svg viewBox="0 0 640 200" className="w-full min-w-[440px] h-48">
            {[0, 0.5, 1].map((ratio, idx) => {
              const y = 170 - ratio * 140;
              return (
                <g key={idx}>
                  <line x1="38" y1={y} x2="620" y2={y} stroke="#E4DDD0" strokeWidth="1" />
                  <text x="30" y={y + 4} textAnchor="end" fontSize="10" fill="#6B5A4D" className="font-mono">
                    {Math.round(ratio * maxChartY)}
                  </text>
                </g>
              );
            })}

            {result.columnStats.length > 1 && (
              <polyline
                fill="none"
                stroke="#3A261B"
                strokeWidth="2.5"
                points={result.columnStats
                  .map((s, i) => {
                    const x = 52 + i * (550 / Math.max(1, result.columnStats.length - 1));
                    const y = 170 - (s.correct / Math.max(1, maxChartY)) * 140;
                    return `${x},${y}`;
                  })
                  .join(' ')}
              />
            )}

            {result.columnStats.map((s, i) => {
              const x =
                result.columnStats.length === 1
                  ? 320
                  : 52 + i * (550 / Math.max(1, result.columnStats.length - 1));
              const y = 170 - (s.correct / Math.max(1, maxChartY)) * 140;
              return (
                <g key={s.columnIndex}>
                  <circle cx={x} cy={y} r="4.5" fill="#B87D14" stroke="#3A261B" strokeWidth="1.5" />
                  <text x={x} y={y - 8} textAnchor="middle" fontSize="10" fill="#241811" className="font-mono">
                    {s.correct}
                  </text>
                  <text x={x} y="188" textAnchor="middle" fontSize="10" fill="#55463B" className="font-mono">
                    K{i + 1}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <p className="text-sm text-[#3A261B] bg-[#F6F3EC] border border-[#DDD5C7] rounded-xl p-4">
          <strong>Evaluasi Stabilitas:</strong> {result.consistencyNote}
        </p>
      </div>
    </div>
  );
}
