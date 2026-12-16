import { ArrowRight, Award, BookOpen, Lock, Shield } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ExamMode, ExamPackageId, ExamTrack } from '../types/exam';
import { FullscreenButton } from './FullscreenButton';
import { KraepelinTest } from './KraepelinTest';
import { PersonalityTest } from './PersonalityTest';
import { PolriKecermatanTest } from './PolriKecermatanTest';
import { SpatialQuiz } from './SpatialQuiz';

export type PsikotesModule = 'kecermatan' | 'kraepelin' | 'spatial' | 'personality';

interface PsikotesHubProps {
  activeTrack: ExamTrack;
  onTrackChange: (track: ExamTrack) => void;
  initialModule?: PsikotesModule;
  isMember: boolean;
  onOpenUpgradeModal: () => void;
  onStartFreeTrial: (track: ExamTrack) => void;
  onStartCatPackage?: (packageId: ExamPackageId, mode: ExamMode) => void;
}

interface TrackPsikotesMeta {
  eyebrow: string;
  title: string;
  description: string;
  modules: { id: PsikotesModule; label: string }[];
  catLink: { packageId: ExamPackageId; label: string };
}

const TRACK_PSIKOTES_META: Record<ExamTrack, TrackPsikotesMeta> = {
  cpns: {
    eyebrow: 'Jalur Seleksi CPNS · Pengayaan SKD & Psikotes Lanjutan SKB',
    title: 'Paket Psikotes Seleksi CPNS',
    description:
      'Latihan kecepatan & ketelitian Kraepelin/Pauli, penalaran spasial/figural pengayaan TIU, dan pemetaan karakter kerja ASN (EPPS) untuk tahap SKB instansi pusat maupun daerah.',
    modules: [
      { id: 'kraepelin', label: 'Kraepelin / Pauli ASN' },
      { id: 'spatial', label: 'Penalaran Spasial TIU' },
      { id: 'personality', label: 'Karakter Kerja ASN (EPPS)' },
    ],
    catLink: {
      packageId: 'drill_tiu',
      label: 'Latihan CAT TIU Spasial & Logika (35 Soal)',
    },
  },
  polri: {
    eyebrow: 'Jalur Seleksi Polri · Standar CAT Psikologi Nasional (MS ≥ 61)',
    title: 'Paket Psikotes Seleksi Polri',
    description:
      'Fokus pada Tes Kecermatan 10 kolom × 50 soal (60 detik/kolom), Tes Kraepelin, penalaran figural/spasial, dan tes kepribadian EPPS sesuai standar kelulusan Psikologi Polri MS ≥ 61.',
    modules: [
      { id: 'kecermatan', label: 'Kecermatan Polri (10×50)' },
      { id: 'kraepelin', label: 'Tes Kraepelin' },
      { id: 'spatial', label: 'Penalaran Spasial' },
      { id: 'personality', label: 'Karakter Kerja Polri (EPPS)' },
    ],
    catLink: {
      packageId: 'polri_psikologi_kecerdasan',
      label: 'Buka CAT Kecerdasan Polri (50 Soal · 45 Mnt)',
    },
  },
  tni: {
    eyebrow: 'Jalur Seleksi TNI · Psikologi Akmil, Bintara, Tamtama & Pa PK (MS ≥ 60)',
    title: 'Paket Psikotes Seleksi TNI',
    description:
      'Latihan ketahanan & grafik kestabilan Pauli/Kraepelin, Tes Kecermatan 10 kolom, penalaran spasial militer, serta konsistensi kepribadian prajurit (EPPS) dengan target MS ≥ 60.',
    modules: [
      { id: 'kraepelin', label: 'Pauli / Kraepelin TNI' },
      { id: 'kecermatan', label: 'Kecermatan TNI (10×50)' },
      { id: 'spatial', label: 'Penalaran Spasial TNI' },
      { id: 'personality', label: 'Kepribadian Prajurit (EPPS)' },
    ],
    catLink: {
      packageId: 'tni_psikologi_kecerdasan',
      label: 'Buka CAT Kecerdasan TNI (50 Soal · 45 Mnt)',
    },
  },
};

export function PsikotesHub({
  activeTrack,
  onTrackChange,
  initialModule = 'kecermatan',
  isMember,
  onOpenUpgradeModal,
  onStartFreeTrial,
  onStartCatPackage,
}: PsikotesHubProps) {
  const trackMeta = TRACK_PSIKOTES_META[activeTrack];
  const [activeModule, setActiveModule] = useState<PsikotesModule>(() => {
    const allowed = trackMeta.modules.some((m) => m.id === initialModule);
    return allowed ? initialModule : trackMeta.modules[0].id;
  });

  useEffect(() => {
    const allowed = TRACK_PSIKOTES_META[activeTrack].modules;
    if (allowed.some((m) => m.id === initialModule)) {
      setActiveModule(initialModule);
    } else {
      setActiveModule(allowed[0].id);
    }
  }, [activeTrack, initialModule]);

  const handleSelectTrack = (nextTrack: ExamTrack) => {
    onTrackChange(nextTrack);
    const allowed = TRACK_PSIKOTES_META[nextTrack].modules;
    if (!allowed.some((m) => m.id === activeModule)) {
      setActiveModule(allowed[0].id);
    }
  };

  return (
    <main className="w-full px-3 sm:px-6 lg:px-10 py-5 sm:py-8 space-y-6">
      {/* Track Selector + Header */}
      <section className="bg-white border border-[#DDD5C7] rounded-2xl p-5 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#E7E0D2] border border-[#D8CEBC] rounded-xl"
            role="tablist"
            aria-label="Pilih jalur psikotes"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTrack === 'cpns'}
              onClick={() => handleSelectTrack('cpns')}
              className={`min-h-[40px] inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                activeTrack === 'cpns'
                  ? 'bg-[#3A261B] text-[#F2C363] shadow-xs'
                  : 'text-[#55463B] hover:text-[#241811]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Psikotes CPNS</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTrack === 'polri'}
              onClick={() => handleSelectTrack('polri')}
              className={`min-h-[40px] inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                activeTrack === 'polri'
                  ? 'bg-[#3A261B] text-[#F2C363] shadow-xs'
                  : 'text-[#55463B] hover:text-[#241811]'
              }`}
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Psikotes Polri</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTrack === 'tni'}
              onClick={() => handleSelectTrack('tni')}
              className={`min-h-[40px] inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                activeTrack === 'tni'
                  ? 'bg-[#3A261B] text-[#F2C363] shadow-xs'
                  : 'text-[#55463B] hover:text-[#241811]'
              }`}
            >
              <Award className="w-3.5 h-3.5" />
              <span>Psikotes TNI</span>
            </button>
          </div>

          <FullscreenButton />
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pt-1">
          <div className="space-y-1.5 max-w-3xl">
            <p className="text-xs font-medium text-[#6B5A4D]">{trackMeta.eyebrow}</p>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#241811]">{trackMeta.title}</h1>
            <p className="text-sm text-[#55463B] leading-relaxed">{trackMeta.description}</p>
          </div>

          {onStartCatPackage && (
            <button
              type="button"
              onClick={() =>
                isMember ? onStartCatPackage(trackMeta.catLink.packageId, 'cat') : onOpenUpgradeModal()
              }
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#241811] bg-[#E0A73A] hover:bg-[#EBB64E] rounded-xl transition-colors whitespace-nowrap shrink-0"
            >
              {!isMember && <Lock className="w-3.5 h-3.5" />}
              <span>{trackMeta.catLink.label}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Sub-test Switcher scoped to the selected Track */}
        <div className="pt-2 border-t border-[#EAE3D5]">
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:inline-flex flex-wrap items-center gap-1.5 p-1 bg-[#EFEAE0] border border-[#DDD5C7] rounded-xl w-full lg:w-auto"
            role="tablist"
            aria-label={`Pilih modul psikotes ${activeTrack.toUpperCase()}`}
          >
            {trackMeta.modules.map((mod) => (
              <button
                key={mod.id}
                type="button"
                role="tab"
                aria-selected={activeModule === mod.id}
                onClick={() => setActiveModule(mod.id)}
                className={`min-h-[42px] px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                  activeModule === mod.id
                    ? 'bg-[#3A261B] text-[#F2C363] shadow-xs'
                    : 'text-[#55463B] hover:text-[#241811]'
                }`}
              >
                {mod.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {!isMember ? (
        <section className="bg-[#3A261B] text-white border border-[#533829] rounded-2xl p-6 sm:p-10 space-y-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#F2C363]">
              <Lock className="w-4 h-4" />
              <span>Akses Psikotes Terkunci · Khusus Paket 1 Tahun</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug">
              Fitur Psikotes Tidak Tersedia pada Paket Uji Coba Gratis
            </h2>
            <p className="text-sm sm:text-base text-[#E7DEC9] leading-relaxed">
              Seluruh latihan Psikotes ({trackMeta.modules.map((m) => m.label).join(', ')}) terbuka otomatis dengan
              satu lisensi <strong>Paket 1 Tahun</strong> (berlaku untuk semua jalur &amp; materi). Pada paket uji coba
              gratis, Anda dapat mencoba simulasi CAT dasar tanpa pembahasan soal.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
            <button
              type="button"
              onClick={onOpenUpgradeModal}
              className="min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-[#241811] bg-[#E0A73A] hover:bg-[#EBB64E] rounded-xl transition-colors"
            >
              <Lock className="w-4 h-4" />
              <span>Aktifkan Lisensi 1 Tahun</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onStartFreeTrial(activeTrack)}
              className="min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#4D3426] hover:bg-[#5E4130] border border-[#6E4D39] rounded-xl transition-colors"
            >
              <span>Coba Uji Coba Gratis CAT ({activeTrack.toUpperCase()})</span>
            </button>
          </div>
        </section>
      ) : (
        <>
          {activeModule === 'kecermatan' && <PolriKecermatanTest track={activeTrack} />}
          {activeModule === 'kraepelin' && <KraepelinTest track={activeTrack} />}
          {activeModule === 'spatial' && <SpatialQuiz track={activeTrack} />}
          {activeModule === 'personality' && <PersonalityTest track={activeTrack} />}
        </>
      )}
    </main>
  );
}
