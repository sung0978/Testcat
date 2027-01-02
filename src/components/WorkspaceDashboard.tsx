import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Compass,
  KeyRound,
  Layers,
  Lock,
  LogOut,
} from 'lucide-react';
import { EXAM_PACKAGES } from '../data/examCatalog';
import { CATEGORY_LABELS, ExamAttempt, ExamMode, ExamPackageId, ExamTrack } from '../types/exam';
import { FullscreenButton } from './FullscreenButton';

interface WorkspaceDashboardProps {
  activeTrack: ExamTrack;
  onTrackChange: (track: ExamTrack) => void;
  selectedMode: ExamMode;
  onModeChange: (mode: ExamMode) => void;
  onStartPackage: (packageId: ExamPackageId, mode: ExamMode) => void;
  onGoToPsikotes: (
    initialTab?: 'kecermatan' | 'kraepelin' | 'spatial' | 'personality',
    targetTrack?: ExamTrack
  ) => void;
  recentAttempts: ExamAttempt[];
  onViewHistory: () => void;
  isMember: boolean;
  isAdmin: boolean;
  userEmail: string;
  userName: string;
  licenseExpiresAt: Date | null;
  onOpenEnrollModal: () => void;
  onOpenAdminPanel: () => void;
  onSignOut: () => void;
  onBackToLanding: () => void;
  showBackToLanding?: boolean;
}

export function WorkspaceDashboard({
  activeTrack,
  onTrackChange,
  selectedMode,
  onModeChange,
  onStartPackage,
  onGoToPsikotes,
  recentAttempts,
  onViewHistory,
  isMember,
  isAdmin,
  userEmail,
  userName,
  licenseExpiresAt,
  onOpenEnrollModal,
  onOpenAdminPanel,
  onSignOut,
  onBackToLanding,
  showBackToLanding = true,
}: WorkspaceDashboardProps) {
  const lastAttempt = recentAttempts[0];
  const visiblePackages = EXAM_PACKAGES.filter((pkg) => pkg.track === activeTrack);

  const freeTrialPackageId: ExamPackageId =
    activeTrack === 'polri' ? 'free_trial_polri' : activeTrack === 'tni' ? 'free_trial_tni' : 'free_trial_cpns';

  return (
    <main className="w-full px-3 sm:px-6 lg:px-10 py-5 sm:py-8 space-y-6 sm:space-y-8">
      {/* Compact Workspace Status Bar with Google Account & License Status */}
      <section className="bg-[#FFFFFF] border border-[#DDD5C7] rounded-2xl px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm">
          {isMember ? (
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#241811]">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>
                {userName} ({userEmail}) ·{' '}
                <strong className="text-emerald-800">
                  Berbayar Aktif
                  {licenseExpiresAt
                    ? ` s/d ${licenseExpiresAt.toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}`
                    : ''}
                </strong>
              </span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 font-medium text-[#55463B]">
              <Lock className="w-4 h-4 text-[#9A6408] shrink-0" />
              <span>
                <strong className="text-[#241811]">{userName}</strong> ({userEmail}) · Akun Gratis
              </span>
            </span>
          )}

          {lastAttempt && (
            <>
              <span aria-hidden="true" className="text-[#C7BBA7] hidden xl:inline">
                |
              </span>
              <span className="text-xs text-[#6B5A4D] hidden xl:inline">
                Terakhir:{' '}
                <strong className="text-[#241811]">{lastAttempt.packageTitle}</strong> (
                <span className="font-mono tabular-nums font-semibold text-[#241811]">
                  {lastAttempt.totalScore}/{lastAttempt.maxTotalScore}
                </span>
                )
              </span>
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {isAdmin && (
            <button
              type="button"
              onClick={onOpenAdminPanel}
              className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold text-[#F2C363] bg-[#3A261B] hover:bg-[#4E3425] rounded-lg transition-colors whitespace-nowrap"
            >
              <KeyRound className="w-3.5 h-3.5" />
              <span>Kelola Lisensi (Admin)</span>
            </button>
          )}
          {!isMember && (
            <button
              type="button"
              onClick={onOpenEnrollModal}
              className="min-h-[38px] px-3.5 py-1.5 text-xs font-bold text-[#241811] bg-[#E0A73A] hover:bg-[#EBB64E] rounded-lg transition-colors whitespace-nowrap"
            >
              Aktivasi Lisensi
            </button>
          )}
          {lastAttempt && (
            <button
              type="button"
              onClick={onViewHistory}
              className="min-h-[38px] px-3 py-1.5 text-xs font-semibold text-[#3A261B] bg-[#F5F1E8] hover:bg-[#EAE3D5] border border-[#DDD5C7] rounded-lg transition-colors whitespace-nowrap"
            >
              Riwayat
            </button>
          )}
          {showBackToLanding && (
            <button
              type="button"
              onClick={onBackToLanding}
              className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#55463B] hover:text-[#241811] bg-[#FAF8F4] hover:bg-[#EFEAE0] border border-[#DDD5C7] rounded-lg transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Halaman Depan</span>
            </button>
          )}
          <button
            type="button"
            onClick={onSignOut}
            className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-rose-800 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-lg transition-colors whitespace-nowrap"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Keluar</span>
          </button>
          <FullscreenButton />
        </div>
      </section>

      {/* Track Switcher & Mode Controls */}
      <section className="space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-3">
            <div
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#E7E0D2] border border-[#D8CEBC] rounded-xl"
              role="tablist"
              aria-label="Pilih jalur ujian"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTrack === 'cpns'}
                onClick={() => onTrackChange('cpns')}
                className={`min-h-[42px] px-3.5 sm:px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                  activeTrack === 'cpns'
                    ? 'bg-[#3A261B] text-white shadow-xs'
                    : 'text-[#55463B] hover:text-[#241811]'
                }`}
              >
                Paket CPNS (BKN)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTrack === 'polri'}
                onClick={() => onTrackChange('polri')}
                className={`min-h-[42px] px-3.5 sm:px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                  activeTrack === 'polri'
                    ? 'bg-[#3A261B] text-white shadow-xs'
                    : 'text-[#55463B] hover:text-[#241811]'
                }`}
              >
                Paket Seleksi Polri
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTrack === 'tni'}
                onClick={() => onTrackChange('tni')}
                className={`min-h-[42px] px-3.5 sm:px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                  activeTrack === 'tni'
                    ? 'bg-[#3A261B] text-white shadow-xs'
                    : 'text-[#55463B] hover:text-[#241811]'
                }`}
              >
                Paket Seleksi TNI
              </button>
            </div>

            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#241811]">
                {activeTrack === 'cpns'
                  ? 'Ruang Latihan CAT & Psikotes CPNS (BKN)'
                  : activeTrack === 'polri'
                  ? 'Ruang Latihan CAT Akademik & Psikologi Polri'
                  : 'Ruang Latihan CAT Akademik & Psikologi TNI'}
              </h1>
              <p className="mt-1 text-sm text-[#55463B]">
                {activeTrack === 'cpns'
                  ? 'Pilih paket Uji Coba Gratis atau Tryout SKD Penuh 110 soal (100 menit) sesuai PermenPAN-RB.'
                  : activeTrack === 'polri'
                  ? 'Pilih paket Uji Coba Gratis atau CAT Akademik & Psikologi Polri skala 0–100 (MS ≥ 61).'
                  : 'Pilih paket Uji Coba Gratis atau CAT Akademik & Psikologi TNI skala 0–100 (MS ≥ 60).'}
              </p>
            </div>
          </div>

          {/* Mode Toggle */}
          <div className="inline-flex p-1 bg-[#E7E0D2] border border-[#D8CEBC] rounded-xl text-xs self-start">
            <button
              type="button"
              onClick={() => onModeChange('cat')}
              className={`min-h-[40px] px-4 py-2 rounded-lg font-semibold transition-colors whitespace-nowrap ${
                selectedMode === 'cat' ? 'bg-[#3A261B] text-white shadow-xs' : 'text-[#59493D] hover:text-[#241811]'
              }`}
            >
              Mode CAT (Timer Asli)
            </button>
            <button
              type="button"
              onClick={() => {
                if (!isMember) {
                  onOpenEnrollModal();
                  return;
                }
                onModeChange('study');
              }}
              className={`min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg font-semibold transition-colors whitespace-nowrap ${
                selectedMode === 'study' && isMember
                  ? 'bg-[#3A261B] text-white shadow-xs'
                  : 'text-[#59493D] hover:text-[#241811]'
              }`}
            >
              {!isMember && <Lock className="w-3.5 h-3.5 text-[#9A6408]" />}
              <span>Mode Belajar (Pembahasan)</span>
            </button>
          </div>
        </div>

        {/* Dedicated Psikotes Launcher per Track */}
        <div className="bg-[#3A261B] text-white border border-[#533829] rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#F2C363]">
              {!isMember && <Lock className="w-3.5 h-3.5" />}
              <span>
                {activeTrack === 'cpns'
                  ? 'Psikotes Jalur CPNS · Pengayaan TIU & SKB'
                  : activeTrack === 'polri'
                  ? 'Psikotes Jalur Polri · Standar MS ≥ 61'
                  : 'Psikotes Jalur TNI · Standar MS ≥ 60'}
              </span>
            </div>
            <h2 className="text-lg font-bold text-white">
              {activeTrack === 'cpns'
                ? 'Modul Psikotes CPNS (Kraepelin 40 Kolom, 25 Soal Spasial & EPPS 225 Pasang)'
                : activeTrack === 'polri'
                ? 'Modul Psikotes Polri (Kecermatan 10×50, Kraepelin 40 Kolom, 25 Spasial & EPPS 225)'
                : 'Modul Psikotes TNI (Pauli/Kraepelin 40 Kolom, Kecermatan 10×50, 25 Spasial & EPPS 225)'}
            </h2>
            <p className="text-sm text-[#E7DEC9]">
              {!isMember
                ? 'Akses seluruh modul Psikotes standar nasional terbuka otomatis setelah akun Google Anda memiliki lisensi Paket 1 Tahun.'
                : 'Dipisahkan sesuai jalur seleksi agar latihan Anda lebih terarah dan terukur.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              isMember
                ? onGoToPsikotes(activeTrack === 'polri' ? 'kecermatan' : 'kraepelin', activeTrack)
                : onOpenEnrollModal()
            }
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#241811] bg-[#E0A73A] hover:bg-[#EBB64E] rounded-xl whitespace-nowrap shrink-0"
          >
            {isMember ? <Compass className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
            <span>
              {!isMember
                ? 'Buka Psikotes'
                : activeTrack === 'cpns'
                ? 'Buka Psikotes CPNS'
                : activeTrack === 'polri'
                ? 'Buka Psikotes Polri'
                : 'Buka Psikotes TNI'}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Package Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
          {visiblePackages.map((pkg) => {
            const isFree = Boolean(pkg.isFreeTrial);
            const isLocked = !isFree && !isMember;
            const thresholdSummary = isFree
              ? 'Gratis · Tanpa Pembahasan & Psikotes'
              : pkg.scoringSystem === 'polri_scale100'
              ? 'Skala 0–100 · Target MS ≥ 61'
              : pkg.scoringSystem === 'tni_scale100'
              ? 'Skala 0–100 · Target MS ≥ 60'
              : Object.entries(pkg.passingGrades)
                  .map(([cat, val]) => `${cat} ≥ ${val}`)
                  .join(' · ');

            return (
              <div
                key={pkg.id}
                className={`rounded-2xl p-5 sm:p-6 flex flex-col justify-between transition-colors ${
                  isFree
                    ? 'bg-[#FAF4E8] border-2 border-[#E0A73A]'
                    : 'bg-[#FFFFFF] border border-[#DDD5C7] hover:border-[#B89F7D]'
                }`}
              >
                <div className="space-y-3">
                  <div className="text-xs font-medium text-[#6B5A4D] flex flex-wrap items-center gap-2">
                    {isFree && <span className="font-bold text-[#9A6408]">UJI COBA GRATIS ·</span>}
                    <span>{pkg.categories.map((c) => CATEGORY_LABELS[c]).join(' + ')}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{pkg.questionCount} Soal</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{pkg.durationMinutes} Menit</span>
                  </div>

                  <h3 className="text-lg font-bold text-[#241811]">{pkg.title}</h3>
                  <p className="text-sm text-[#55463B] leading-relaxed">{pkg.subtitle}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#EAE3D5] flex items-center justify-between gap-3">
                  <span className="text-xs text-[#6B5A4D] font-mono tabular-nums">{thresholdSummary}</span>
                  {isFree ? (
                    <button
                      type="button"
                      onClick={() => onStartPackage(pkg.id, 'cat')}
                      className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 text-sm font-bold text-[#241811] bg-[#E0A73A] hover:bg-[#EBB64E] rounded-xl transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Coba Gratis</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : isLocked ? (
                    <button
                      type="button"
                      onClick={onOpenEnrollModal}
                      aria-label={`Materi ${pkg.title} terkunci untuk akun gratis`}
                      title="Terkunci — butuh lisensi Paket 1 Tahun"
                      className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center px-3.5 py-2 text-[#9A6408] bg-[#EFEAE0] hover:bg-[#E4DDD0] border border-[#D8CEBC] rounded-xl transition-colors shrink-0"
                    >
                      <Lock className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onStartPackage(pkg.id, selectedMode)}
                      className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-[#3A261B] hover:bg-[#4E3425] rounded-xl transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Mulai</span>
                      <ArrowRight className="w-4 h-4 text-[#F2C363]" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Focused Daily Training Workflow */}
      <section className="bg-[#FFFFFF] border border-[#DDD5C7] rounded-2xl p-5 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-[#241811]">Alur Latihan Harian Terstruktur</h2>
            <p className="text-sm text-[#55463B]">
              Kombinasikan pemahaman materi, simulasi CAT bertimer, dan tes ketahanan psikotes.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs text-[#59493D]">
            <span className="inline-flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-[#9A6408]" />
              <span>CPNS: 110 soal</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-[#9A6408]" />
              <span>Polri: MS ≥ 61</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-[#9A6408]" />
              <span>TNI: MS ≥ 60</span>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-[#F8F6F1] border border-[#E3DDD0] rounded-xl flex flex-col justify-between space-y-3">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#241811]">
                <BookOpen className="w-4 h-4 text-[#9A6408]" />
                <span>01. Mode Belajar Pembahasan</span>
              </div>
              <p className="text-xs text-[#55463B] leading-relaxed">
                Pelajari trik cepat dan pasal/doktrin secara langsung di setiap soal.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                if (!isMember) {
                  onOpenEnrollModal();
                  return;
                }
                onStartPackage(
                  activeTrack === 'polri' ? 'polri_pu' : activeTrack === 'tni' ? 'tni_wk' : 'drill_tiu',
                  'study'
                );
              }}
              className="min-h-[40px] text-left text-xs font-semibold text-[#9A6408] hover:underline"
            >
              {!isMember ? 'Buka dengan Paket 1 Tahun →' : 'Mulai Mode Belajar →'}
            </button>
          </div>

          <div className="p-4 bg-[#F8F6F1] border border-[#E3DDD0] rounded-xl flex flex-col justify-between space-y-3">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#241811]">
                <Clock className="w-4 h-4 text-[#9A6408]" />
                <span>02. Simulasi CAT Timer</span>
              </div>
              <p className="text-xs text-[#55463B] leading-relaxed">
                Latih manajemen waktu dengan timer hitung mundur dan penanda Ragu-Ragu.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onStartPackage(
                  !isMember
                    ? freeTrialPackageId
                    : activeTrack === 'polri'
                    ? 'polri_akademik_penuh'
                    : activeTrack === 'tni'
                    ? 'tni_akademik_penuh'
                    : 'skd_terpadu',
                  'cat'
                )
              }
              className="min-h-[40px] text-left text-xs font-semibold text-[#9A6408] hover:underline"
            >
              {!isMember ? `Uji Coba Gratis CAT ${activeTrack.toUpperCase()} →` : 'Jalankan Simulasi CAT →'}
            </button>
          </div>

          <div className="p-4 bg-[#F8F6F1] border border-[#E3DDD0] rounded-xl flex flex-col justify-between space-y-3">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#241811]">
                <Layers className="w-4 h-4 text-[#9A6408]" />
                <span>03. Psikotes Standar Nasional</span>
              </div>
              <p className="text-xs text-[#55463B] leading-relaxed">
                Kecermatan 10×50, Kraepelin 40 kolom, Spasial 25 soal, dan EPPS 225 pasang.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                isMember
                  ? onGoToPsikotes(activeTrack === 'polri' ? 'kecermatan' : 'kraepelin', activeTrack)
                  : onOpenEnrollModal()
              }
              className="min-h-[40px] text-left text-xs font-semibold text-[#9A6408] hover:underline"
            >
              {isMember ? `Masuk Psikotes ${activeTrack.toUpperCase()} →` : 'Khusus Paket 1 Tahun →'}
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
