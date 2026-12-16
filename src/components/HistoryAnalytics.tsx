import { CheckCircle2, Eye, Trash2, XCircle } from 'lucide-react';
import {
  ExamAttempt,
  KecermatanSessionResult,
  KraepelinSessionResult,
  PersonalityResult,
} from '../types/exam';
import { FullscreenButton } from './FullscreenButton';

interface HistoryAnalyticsProps {
  skdHistory: ExamAttempt[];
  kraepelinHistory: KraepelinSessionResult[];
  kecermatanHistory: KecermatanSessionResult[];
  personalityHistory: PersonalityResult[];
  onOpenAttemptReview: (attempt: ExamAttempt) => void;
  onClearHistory: () => void;
}

function formatDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function HistoryAnalytics({
  skdHistory,
  kraepelinHistory,
  kecermatanHistory,
  personalityHistory,
  onOpenAttemptReview,
  onClearHistory,
}: HistoryAnalyticsProps) {
  const hasAny =
    skdHistory.length > 0 ||
    kraepelinHistory.length > 0 ||
    kecermatanHistory.length > 0 ||
    personalityHistory.length > 0;

  const trendData = [...skdHistory].slice(0, 10).reverse();

  return (
    <main className="w-full px-3 sm:px-6 lg:px-10 py-5 sm:py-8 space-y-6 sm:space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-medium text-[#6B5A4D]">Rekam Jejak Latihan Lokal</p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#241811]">
            Riwayat &amp; Analisis Perkembangan
          </h1>
          <p className="text-sm text-[#55463B]">
            Pantau tren skor CAT CPNS &amp; Polri, hasil Tes Kecermatan/Kraepelin, dan buka kembali pembahasan lengkap.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <FullscreenButton />
          {hasAny && (
            <button
              type="button"
              onClick={onClearHistory}
              className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-lg"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Bersihkan Riwayat</span>
            </button>
          )}
        </div>
      </div>

      {!hasAny ? (
        <div className="bg-white border border-[#DDD5C7] rounded-2xl p-8 sm:p-10 text-center space-y-2">
          <h2 className="text-base font-semibold text-[#241811]">Belum Ada Riwayat Simulasi</h2>
          <p className="text-sm text-[#55463B] max-w-md mx-auto">
            Selesaikan minimal satu paket Simulasi CPNS, Seleksi Polri, atau Tes Psikotes agar grafik perkembangan dan
            daftar pembahasan tersimpan di sini.
          </p>
        </div>
      ) : (
        <div className="space-y-6 sm:space-y-8">
          {/* Score Progression Chart */}
          {trendData.length >= 2 && (
            <section className="bg-white border border-[#DDD5C7] rounded-2xl p-4 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base font-bold text-[#241811]">Tren Persentase Skor Simulasi CAT Terakhir</h2>
                <span className="text-xs text-[#6B5A4D]">Maksimal 10 sesi terakhir</span>
              </div>

              <div className="border border-[#DDD5C7] rounded-xl p-3 sm:p-4 bg-[#FAF8F4] overflow-x-auto">
                <svg viewBox="0 0 640 170" className="w-full min-w-[420px] h-40">
                  {[0, 50, 100].map((pct) => {
                    const y = 140 - (pct / 100) * 115;
                    return (
                      <g key={pct}>
                        <line x1="38" y1={y} x2="615" y2={y} stroke="#E4DDD0" strokeWidth="1" />
                        <text x="30" y={y + 4} textAnchor="end" fontSize="10" fill="#6B5A4D" className="font-mono">
                          {pct}%
                        </text>
                      </g>
                    );
                  })}

                  <polyline
                    fill="none"
                    stroke="#3A261B"
                    strokeWidth="2.5"
                    points={trendData
                      .map((att, i) => {
                        const pct = att.maxTotalScore > 0 ? (att.totalScore / att.maxTotalScore) * 100 : 0;
                        const x = 56 + i * (540 / Math.max(1, trendData.length - 1));
                        const y = 140 - (pct / 100) * 115;
                        return `${x},${y}`;
                      })
                      .join(' ')}
                  />

                  {trendData.map((att, i) => {
                    const pct = Math.round(
                      att.maxTotalScore > 0 ? (att.totalScore / att.maxTotalScore) * 100 : 0
                    );
                    const x = 56 + i * (540 / Math.max(1, trendData.length - 1));
                    const y = 140 - (pct / 100) * 115;
                    return (
                      <g key={att.id}>
                        <circle
                          cx={x}
                          cy={y}
                          r="4.5"
                          fill={att.passedAllThresholds ? '#047857' : '#B87D14'}
                          stroke="#3A261B"
                          strokeWidth="1.5"
                        />
                        <text x={x} y={y - 9} textAnchor="middle" fontSize="10" fill="#241811" className="font-mono">
                          {pct}%
                        </text>
                        <text x={x} y="158" textAnchor="middle" fontSize="10" fill="#6B5A4D" className="font-mono">
                          #{i + 1}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </section>
          )}

          {/* CAT History */}
          {skdHistory.length > 0 && (
            <section className="bg-white border border-[#DDD5C7] rounded-2xl overflow-hidden">
              <div className="px-4 sm:px-6 py-4 border-b border-[#EAE3D5]">
                <h2 className="text-base font-bold text-[#241811]">Riwayat Simulasi CAT (CPNS, Polri &amp; TNI)</h2>
              </div>

              {/* Mobile Card List */}
              <div className="divide-y divide-[#EAE3D5] md:hidden">
                {skdHistory.map((att) => {
                  const isPolri = att.scoringSystem === 'polri_scale100';
                  const isTni = att.scoringSystem === 'tni_scale100';
                  return (
                    <div key={att.id} className="p-4 space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="font-semibold text-sm text-[#241811]">{att.packageTitle}</div>
                          <div className="text-xs text-[#6B5A4D] mt-0.5">
                            {formatDate(att.completedAt)} ·{' '}
                            {att.track === 'polri' ? 'Polri' : att.track === 'tni' ? 'TNI' : 'CPNS'}
                          </div>
                        </div>
                        <span className="font-mono font-bold text-sm text-[#241811] tabular-nums shrink-0">
                          {att.totalScore}/{att.maxTotalScore}
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                            att.passedAllThresholds ? 'text-emerald-700' : 'text-rose-700'
                          }`}
                        >
                          {att.passedAllThresholds ? (
                            <CheckCircle2 className="w-4 h-4" />
                          ) : (
                            <XCircle className="w-4 h-4" />
                          )}
                          <span>
                            {isPolri
                              ? att.passedAllThresholds
                                ? 'MS (≥ 61)'
                                : 'TMS (< 61)'
                              : isTni
                              ? att.passedAllThresholds
                                ? 'MS (≥ 60)'
                                : 'TMS (< 60)'
                              : att.passedAllThresholds
                              ? 'Lulus Ambang'
                              : 'Belum Lulus'}
                          </span>
                        </span>

                        <button
                          type="button"
                          onClick={() => onOpenAttemptReview(att)}
                          className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#3A261B] bg-[#EFEAE0] hover:bg-[#E4DDD0] border border-[#DDD5C7] rounded-lg"
                        >
                          <Eye className="w-3.5 h-3.5 text-[#9A6408]" />
                          <span>Pembahasan</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Desktop Table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#F6F3EC] border-b border-[#DDD5C7] text-[#55463B] text-xs">
                    <tr>
                      <th className="py-3 px-5 font-semibold">Waktu Selesai</th>
                      <th className="py-3 px-5 font-semibold">Paket &amp; Jalur</th>
                      <th className="py-3 px-5 font-semibold text-right">Skor</th>
                      <th className="py-3 px-5 font-semibold">Status Kelulusan</th>
                      <th className="py-3 px-5 font-semibold text-right">Pembahasan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EAE3D5]">
                    {skdHistory.map((att) => {
                      const isPolri = att.scoringSystem === 'polri_scale100';
                      const isTni = att.scoringSystem === 'tni_scale100';
                      return (
                        <tr key={att.id} className="hover:bg-[#FAF8F4]">
                          <td className="py-3.5 px-5 text-xs text-[#6B5A4D] font-mono whitespace-nowrap">
                            {formatDate(att.completedAt)}
                          </td>
                          <td className="py-3.5 px-5">
                            <div className="font-semibold text-[#241811]">{att.packageTitle}</div>
                            <div className="text-xs text-[#6B5A4D]">
                              {att.track === 'polri'
                                ? 'Seleksi Polri'
                                : att.track === 'tni'
                                ? 'Seleksi TNI'
                                : 'CPNS'}{' '}
                              · {att.mode === 'cat' ? 'Mode Ujian CAT' : 'Mode Belajar'}
                            </div>
                          </td>
                          <td className="py-3.5 px-5 text-right font-mono font-semibold text-[#241811] tabular-nums whitespace-nowrap">
                            {att.totalScore} / {att.maxTotalScore}
                          </td>
                          <td className="py-3.5 px-5 whitespace-nowrap">
                            <span
                              className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                                att.passedAllThresholds ? 'text-emerald-700' : 'text-rose-700'
                              }`}
                            >
                              {att.passedAllThresholds ? (
                                <CheckCircle2 className="w-4 h-4" />
                              ) : (
                                <XCircle className="w-4 h-4" />
                              )}
                              <span>
                                {isPolri
                                  ? att.passedAllThresholds
                                    ? 'MS (≥ 61)'
                                    : 'TMS (< 61)'
                                  : isTni
                                  ? att.passedAllThresholds
                                    ? 'MS (≥ 60)'
                                    : 'TMS (< 60)'
                                  : att.passedAllThresholds
                                  ? 'Lulus Ambang'
                                  : 'Belum Lulus'}
                              </span>
                            </span>
                          </td>
                          <td className="py-3.5 px-5 text-right whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => onOpenAttemptReview(att)}
                              className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#3A261B] bg-[#EFEAE0] hover:bg-[#E4DDD0] border border-[#DDD5C7] rounded-lg"
                            >
                              <Eye className="w-3.5 h-3.5 text-[#9A6408]" />
                              <span>Buka Pembahasan</span>
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Psikotes History Grid */}
          {(kecermatanHistory.length > 0 || kraepelinHistory.length > 0 || personalityHistory.length > 0) && (
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
              {kecermatanHistory.length > 0 && (
                <div className="bg-white border border-[#DDD5C7] rounded-2xl p-5 sm:p-6 space-y-4">
                  <h2 className="text-base font-bold text-[#241811]">Riwayat Tes Kecermatan</h2>
                  <div className="divide-y divide-[#EAE3D5]">
                    {kecermatanHistory.slice(0, 5).map((k) => {
                      const kTrack = k.track ?? 'polri';
                      const threshold = kTrack === 'tni' ? 60 : 61;
                      return (
                        <div key={k.id} className="py-3 flex items-center justify-between gap-4 text-sm">
                          <div>
                            <p className="font-semibold text-[#241811] font-mono tabular-nums">
                              [{kTrack.toUpperCase()}] Skor {k.polriScoreEstimate}/100 ({k.accuracyPercent}%)
                            </p>
                            <p className="text-xs text-[#6B5A4D]">
                              {formatDate(k.completedAt)} · {k.columnCount}×{k.itemsPerColumn} ({k.stimulusType})
                            </p>
                          </div>
                          <span
                            className={`text-xs font-semibold ${
                              k.polriScoreEstimate >= threshold ? 'text-emerald-700' : 'text-amber-800'
                            }`}
                          >
                            {k.polriScoreEstimate >= threshold ? 'MS' : 'Latih'}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {kraepelinHistory.length > 0 && (
                <div className="bg-white border border-[#DDD5C7] rounded-2xl p-5 sm:p-6 space-y-4">
                  <h2 className="text-base font-bold text-[#241811]">Riwayat Tes Kraepelin / Pauli</h2>
                  <div className="divide-y divide-[#EAE3D5]">
                    {kraepelinHistory.slice(0, 5).map((k) => (
                      <div key={k.id} className="py-3 flex items-center justify-between gap-4 text-sm">
                        <div>
                          <p className="font-semibold text-[#241811] font-mono tabular-nums">
                            {k.track ? `[${k.track.toUpperCase()}] ` : ''}
                            {k.totalCorrect}/{k.totalAttempted} Benar ({k.accuracyPercent}%)
                          </p>
                          <p className="text-xs text-[#6B5A4D]">
                            {formatDate(k.completedAt)} · {k.durationMinutes} Menit
                          </p>
                        </div>
                        <span className="text-xs font-mono font-semibold text-[#9A6408] tabular-nums">
                          {k.speedPerMinute} butir/mnt
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {personalityHistory.length > 0 && (
                <div className="bg-white border border-[#DDD5C7] rounded-2xl p-5 sm:p-6 space-y-4">
                  <h2 className="text-base font-bold text-[#241811]">Riwayat Karakter Kerja (EPPS)</h2>
                  <div className="divide-y divide-[#EAE3D5]">
                    {personalityHistory.slice(0, 5).map((p) => (
                      <div key={p.id} className="py-3 flex items-center justify-between gap-4 text-sm">
                        <div>
                          <p className="font-semibold text-[#241811]">
                            {p.track ? `[${p.track.toUpperCase()}] ` : ''}Dominan: {p.dominantTrait}
                          </p>
                          <p className="text-xs text-[#6B5A4D]">{formatDate(p.completedAt)}</p>
                        </div>
                        <span className="text-xs font-mono text-[#55463B] tabular-nums">
                          Teliti {p.scores.Ketelitian} · Pimpin {p.scores.Kepemimpinan}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>
          )}
        </div>
      )}
    </main>
  );
}
