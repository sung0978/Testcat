import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  BookOpen,
  Check,
  Clock,
  Layers,
  Menu,
  ShieldCheck,
  Sparkles,
  Timer,
  X,
  XCircle,
  Zap,
} from 'lucide-react';
import {
  OFFICIAL_BKN_BENCHMARK,
  OFFICIAL_POLRI_BENCHMARK,
  OFFICIAL_TNI_BENCHMARK,
} from '../data/examCatalog';
import { type User } from 'firebase/auth';
import { ExamTrack } from '../types/exam';
import { PWAInstallButton } from './PWAInstallButton';

const HERO_IMAGE_SRC = '/src/assets/images/abdi_negara_heroes_1797228621484.jpg';
const EXAM_SESSION_IMAGE_SRC = '/src/assets/images/cat_exam_session_fixed_1797249281122.jpg';

interface LandingPageProps {
  activeTrack: ExamTrack;
  onTrackChange: (track: ExamTrack) => void;
  firebaseUser: User | null;
  isMember: boolean;
  isAdmin: boolean;
  licenseExpiresAt: Date | null;
  onEnterApp: (track?: ExamTrack) => void;
  onEnterAdmin: () => void;
  onStartFreeTrial: (track: ExamTrack) => void;
  onOpenEnrollModal: () => void;
}

export function LandingPage({
  activeTrack,
  onTrackChange,
  firebaseUser,
  isMember,
  isAdmin,
  licenseExpiresAt,
  onEnterApp,
  onEnterAdmin,
  onStartFreeTrial,
  onOpenEnrollModal,
}: LandingPageProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [examImgFailed, setExamImgFailed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-dvh flex flex-col bg-[#F4F1EA] text-[#241811]">
      {/* Dedicated Marketing Header (3-Zone Top Bar Contract) */}
      <header className="sticky top-0 z-30 bg-[#3A261B] text-white border-b border-[#533829]">
        <div className="w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 h-14 sm:h-16 flex items-center justify-between gap-6">
          {/* Zone 1: Single wordmark */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-lg sm:text-xl font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E0A73A]"
          >
            Win <span className="text-[#F2C363]">Seleksi</span>
          </button>

          {/* Zone 2: 4 concise anchor links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#E7DEC9]" aria-label="Navigasi landing page">
            <button
              type="button"
              onClick={() => scrollToSection('masalah-peserta')}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#F2C363]"
            >
              Masalah Ujian
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('fitur-unggulan')}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#F2C363]"
            >
              Fitur Aplikasi
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('standar-nasional')}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#F2C363]"
            >
              Standar Nilai
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('paket-harga')}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#F2C363]"
            >
              Paket Rp67.000
            </button>
          </nav>

          {/* Zone 3: 1 primary CTA into the Application Workspace */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="hidden sm:inline-flex">
              <PWAInstallButton />
            </div>
            <button
              type="button"
              onClick={() => onEnterApp(activeTrack)}
              className="min-h-[38px] sm:min-h-[42px] inline-flex items-center gap-1.5 px-3.5 sm:px-5 py-2 text-xs sm:text-sm font-semibold text-[#241811] bg-[#E0A73A] hover:bg-[#EBB64E] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <span>{firebaseUser ? 'Buka Aplikasi' : 'Login Google'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden min-h-[38px] min-w-[38px] p-1.5 flex items-center justify-center text-[#F4ECE0] hover:text-white rounded-lg border border-[#5B3E2E]"
              aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            className="md:hidden border-t border-[#533829] bg-[#322016] px-4 py-3 space-y-1"
            aria-label="Menu navigasi landing mobile"
          >
            <button
              type="button"
              onClick={() => scrollToSection('masalah-peserta')}
              className="block w-full text-left px-3 py-2.5 min-h-[44px] rounded-lg text-sm font-medium text-[#E7DEC9] hover:bg-[#432C20]"
            >
              Masalah Ujian
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('fitur-unggulan')}
              className="block w-full text-left px-3 py-2.5 min-h-[44px] rounded-lg text-sm font-medium text-[#E7DEC9] hover:bg-[#432C20]"
            >
              Fitur Aplikasi
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('standar-nasional')}
              className="block w-full text-left px-3 py-2.5 min-h-[44px] rounded-lg text-sm font-medium text-[#E7DEC9] hover:bg-[#432C20]"
            >
              Standar Nilai
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('paket-harga')}
              className="block w-full text-left px-3 py-2.5 min-h-[44px] rounded-lg text-sm font-medium text-[#E7DEC9] hover:bg-[#432C20]"
            >
              Paket Rp67.000
            </button>
            <div className="pt-2 border-t border-[#533829]">
              <PWAInstallButton variant="drawer" />
            </div>
          </nav>
        )}
      </header>

      <main className="flex-1 w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-10 space-y-12 sm:space-y-16">
        {/* 1. HERO SECTION */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between bg-[#FFFFFF] border border-[#DDD5C7] rounded-2xl p-6 sm:p-8 lg:p-10">
            <div className="space-y-5">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#9A6408]">
                Win Seleksi · Platform Tryout CAT &amp; Psikotes CPNS, Polri &amp; TNI
              </p>

              <h1 className="text-[clamp(1.85rem,3.6vw,3.25rem)] font-bold tracking-tight text-[#241811] leading-[1.12] [text-wrap:balance]">
                Taklukkan Timer CAT &amp; Psikotes Sebelum Hari Ujian Sesungguhnya
              </h1>

              <p className="text-sm sm:text-base text-[#55463B] leading-relaxed max-w-2xl">
                Persiapan terstruktur untuk calon ASN CPNS (BKN), Anggota Polri, dan Prajurit TNI. Latih kecepatan
                berhitung, ketahanan kecermatan 10×50, Kraepelin 40 kolom, Spasial, hingga karakter EPPS 225 pasang
                dalam ruang ujian khusus.
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-[#55463B] tabular-nums">
                <span>
                  <strong className="font-mono text-[#241811]">610+</strong> Butir Soal Terkurasi
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  <strong className="font-mono text-[#241811]">3</strong> Jalur Terpisah (CPNS · Polri · TNI)
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  Akses Penuh <strong className="font-mono text-[#9A6408]">Rp67.000 / Tahun</strong>
                </span>
              </div>
            </div>

            <div className="mt-7 pt-6 border-t border-[#EAE3D5] flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={() => onEnterApp(activeTrack)}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#3A261B] hover:bg-[#4E3425] rounded-xl transition-colors whitespace-nowrap"
              >
                <span>{isMember ? 'Buka Ruang Aplikasi' : 'Masuk ke Ruang Aplikasi'}</span>
                <ArrowRight className="w-4 h-4 text-[#F2C363]" />
              </button>

              <button
                type="button"
                onClick={() => (isMember ? onEnterApp(activeTrack) : onStartFreeTrial(activeTrack))}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#241811] bg-[#E0A73A] hover:bg-[#EBB64E] rounded-xl transition-colors whitespace-nowrap tabular-nums"
              >
                <Sparkles className="w-4 h-4 text-[#3A261B]" />
                <span>{isMember ? 'Status Paket 1 Tahun Aktif' : 'Coba Uji Coba Gratis'}</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('paket-harga')}
                className="min-h-[48px] inline-flex items-center justify-center gap-1.5 px-4 py-3 text-sm font-semibold text-[#3A261B] bg-[#F5F1E8] hover:bg-[#EAE3D5] border border-[#DDD5C7] rounded-xl transition-colors whitespace-nowrap"
              >
                <span>Lihat Paket Rp67.000</span>
              </button>
            </div>
          </div>

          {/* Hero Visual: Young ASN, Polri & TNI Personnel */}
          <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-[#DDD5C7] bg-[#3A261B] min-h-[300px] sm:min-h-[380px] flex flex-col justify-end">
            {!heroImgFailed ? (
              <img
                src={HERO_IMAGE_SRC}
                alt="Personel muda ASN CPNS, Polri, dan TNI tersenyum gembira bersama di depan gedung pelayanan publik"
                referrerPolicy="no-referrer"
                fetchPriority="high"
                decoding="async"
                onError={() => setHeroImgFailed(true)}
                className="absolute inset-0 w-full h-full object-cover object-top"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-[#3A261B] via-[#533829] to-[#241811] flex items-center justify-center p-6 text-center">
                <div className="space-y-2 text-[#F2C363]">
                  <ShieldCheck className="w-10 h-10 mx-auto" />
                  <p className="text-sm font-semibold text-white">ASN CPNS · POLRI · TNI</p>
                </div>
              </div>
            )}

            <div className="relative z-10 bg-gradient-to-t from-[#1E130D]/95 via-[#1E130D]/70 to-transparent p-5 sm:p-6 pt-16 text-white">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#F2C363]">
                Satu Langkah Menuju Seragam Impian
              </p>
              <p className="mt-1 text-sm sm:text-base font-medium text-white leading-snug">
                Persiapkan seleksi ASN, Bintara/Akpol Polri, dan Taruna/Bintara TNI dengan simulasi CAT bertimer nyata.
              </p>
            </div>
          </div>
        </section>

        {/* 2. PAIN / PROBLEM SECTION */}
        <section
          id="masalah-peserta"
          className="bg-[#FFFFFF] border border-[#DDD5C7] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
        >
          <div className="lg:col-span-6 relative min-h-[260px] sm:min-h-[340px] bg-[#241811]">
            {!examImgFailed ? (
              <img
                src={EXAM_SESSION_IMAGE_SRC}
                alt="Suasana para peserta mengerjakan tes CAT di ruang komputer ujian dengan fokus menghadapi timer"
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                onError={() => setExamImgFailed(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full min-h-[260px] flex flex-col items-center justify-center p-8 text-center text-[#E7DEC9] bg-[#3A261B]">
                <Timer className="w-10 h-10 text-[#F2C363] mb-3" />
                <p className="text-sm font-medium">Simulasi Suasana Ruang Ujian CAT Resmi</p>
              </div>
            )}
            <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-auto bg-[#241811]/90 backdrop-blur-xs border border-[#533829] rounded-xl px-3.5 py-2.5 text-white">
              <p className="text-xs font-medium text-[#E7DEC9]">
                Situasi Ruang Ujian CAT · Fokus di bawah tekanan hitung mundur
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9A6408]">
                Kenapa Banyak Peserta Gagal di Hari-H?
              </p>

              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#241811] leading-tight [text-wrap:balance]">
                Belajar Keras Saja Belum Cukup Kalau Belum Terbiasa dengan Tekanan Waktu
              </h2>

              <p className="text-sm sm:text-base font-medium text-[#3A261B]">
                Banyak peserta pintar gugur bukan karena tidak bisa menjawab, tapi karena:
              </p>

              <ul className="space-y-3 pt-1">
                <li className="flex items-start gap-3 p-3.5 rounded-xl bg-[#F8F6F1] border border-[#E5DEC9]">
                  <AlertTriangle className="w-5 h-5 text-[#9A6408] shrink-0 mt-0.5" />
                  <span className="text-sm sm:text-base text-[#241811] leading-snug">
                    Panik melihat timer ujian CAT yang terus berjalan mundur.
                  </span>
                </li>
                <li className="flex items-start gap-3 p-3.5 rounded-xl bg-[#F8F6F1] border border-[#E5DEC9]">
                  <Clock className="w-5 h-5 text-[#9A6408] shrink-0 mt-0.5" />
                  <span className="text-sm sm:text-base text-[#241811] leading-snug">
                    Kehabisan waktu di soal-soal TIU/Psikotes yang menjebak.
                  </span>
                </li>
                <li className="flex items-start gap-3 p-3.5 rounded-xl bg-[#F8F6F1] border border-[#E5DEC9]">
                  <BarChart3 className="w-5 h-5 text-[#9A6408] shrink-0 mt-0.5" />
                  <span className="text-sm sm:text-base text-[#241811] leading-snug">
                    Tidak tahu di sub-materi mana kelemahan terbesarnya.
                  </span>
                </li>
              </ul>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => (isMember ? onEnterApp(activeTrack) : onStartFreeTrial(activeTrack))}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#3A261B] hover:bg-[#4E3425] rounded-xl transition-colors"
              >
                <span>Uji Mental &amp; Timer Sekarang</span>
                <ArrowRight className="w-4 h-4 text-[#F2C363]" />
              </button>
              <span className="text-xs text-[#6B5A4D]">
                {isMember ? 'Mode CAT penuh siap di ruang aplikasi' : 'Gratis coba Mode CAT bertimer (tanpa pembahasan)'}
              </span>
            </div>
          </div>
        </section>

        {/* 3. SOLUTION & FITUR UNGGULAN */}
        <section id="fitur-unggulan" className="space-y-6">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#9A6408]">
              Solusi &amp; Fitur Unggulan
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#241811] leading-tight [text-wrap:balance]">
              Persiapkan Dirimu Layaknya Ujian Sesungguhnya
            </h2>
            <p className="text-sm sm:text-base text-[#55463B]">
              Ruang aplikasi dirancang terpisah dari halaman depan agar Anda dapat berlatih penuh konsentrasi dengan
              nuansa seleksi resmi BKN, Polri, dan TNI.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            <div className="bg-[#FFFFFF] border border-[#DDD5C7] rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-4 hover:border-[#B89F7D] transition-colors">
              <div className="flex items-start justify-between gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#3A261B] text-[#F2C363] flex items-center justify-center shrink-0">
                  <Timer className="w-5 h-5" />
                </div>
                <span className="font-mono text-xs font-semibold text-[#9A6408] tabular-nums">01</span>
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-[#241811]">Sistem CAT Real-Time</h3>
                <p className="text-sm text-[#55463B] leading-relaxed">
                  Tampilan, sistem penilaian (passing grade), dan hitung mundur dibuat semirip mungkin dengan tes BKN
                  &amp; Polri/TNI.
                </p>
              </div>
            </div>

            <div className="bg-[#FFFFFF] border border-[#DDD5C7] rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-4 hover:border-[#B89F7D] transition-colors">
              <div className="flex items-start justify-between gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#3A261B] text-[#F2C363] flex items-center justify-center shrink-0">
                  <BookOpen className="w-5 h-5" />
                </div>
                <span className="font-mono text-xs font-semibold text-[#9A6408] tabular-nums">02</span>
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-[#241811]">Bank Soal Terlengkap &amp; Terupdate</h3>
                <p className="text-sm text-[#55463B] leading-relaxed">
                  Ribuan soal SKD (TWK, TIU, TKP), Psikotes standar penuh (Kecermatan 10×50, Kraepelin 40 kolom, Spasial
                  25 soal, EPPS 225 pasang), hingga Tes Akademik.
                </p>
              </div>
            </div>

            <div className="bg-[#FFFFFF] border border-[#DDD5C7] rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-4 hover:border-[#B89F7D] transition-colors">
              <div className="flex items-start justify-between gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#3A261B] text-[#F2C363] flex items-center justify-center shrink-0">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <span className="font-mono text-xs font-semibold text-[#9A6408] tabular-nums">03</span>
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-[#241811]">Analisis Skor &amp; Peringkat Nasional</h3>
                <p className="text-sm text-[#55463B] leading-relaxed">
                  Langsung ketahui peluang kelulusanmu dan bandingkan skormu dengan ribuan peserta lain se-Indonesia.
                </p>
              </div>
            </div>

            <div className="bg-[#FFFFFF] border border-[#DDD5C7] rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-4 hover:border-[#B89F7D] transition-colors">
              <div className="flex items-start justify-between gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#3A261B] text-[#F2C363] flex items-center justify-center shrink-0">
                  <Zap className="w-5 h-5" />
                </div>
                <span className="font-mono text-xs font-semibold text-[#9A6408] tabular-nums">04</span>
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-[#241811]">Pembahasan Detail &amp; Trik Cepat</h3>
                <p className="text-sm text-[#55463B] leading-relaxed">
                  Pelajari cara menjawab soal hitungan dan logika dalam hitungan detik.
                </p>
              </div>
            </div>
          </div>

          {/* Direct Track Launch Strip */}
          <div className="bg-[#EFEAE0] border border-[#DDD5C7] rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9A6408]">
                3 Jalur Terpisah di Ruang Aplikasi
              </p>
              <p className="text-sm sm:text-base font-bold text-[#241811]">
                Pilih jalur seleksi tujuanmu untuk langsung masuk ke ruang aplikasi latihan:
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => onEnterApp('cpns')}
                className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#3A261B] hover:bg-[#4E3425] rounded-xl transition-colors whitespace-nowrap"
              >
                <BookOpen className="w-4 h-4 text-[#F2C363]" />
                <span>Masuk Jalur CPNS</span>
              </button>
              <button
                type="button"
                onClick={() => onEnterApp('polri')}
                className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#3A261B] hover:bg-[#4E3425] rounded-xl transition-colors whitespace-nowrap"
              >
                <ShieldCheck className="w-4 h-4 text-[#F2C363]" />
                <span>Masuk Jalur Polri</span>
              </button>
              <button
                type="button"
                onClick={() => onEnterApp('tni')}
                className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#3A261B] hover:bg-[#4E3425] rounded-xl transition-colors whitespace-nowrap"
              >
                <Layers className="w-4 h-4 text-[#F2C363]" />
                <span>Masuk Jalur TNI</span>
              </button>
            </div>
          </div>
        </section>

        {/* 4. NATIONAL BENCHMARK REFERENCE */}
        <section id="standar-nasional" className="bg-[#FFFFFF] border border-[#DDD5C7] rounded-2xl p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-[#241811]">
                {activeTrack === 'cpns'
                  ? 'Standar Resmi Passing Grade SKD BKN'
                  : activeTrack === 'polri'
                  ? 'Standar Nasional Seleksi Akademik & Psikologi Polri'
                  : 'Standar Nasional Seleksi Akademik & Psikologi TNI'}
              </h2>
              <p className="mt-1 text-sm text-[#6B5A4D]">
                {activeTrack === 'cpns'
                  ? 'Acuan jumlah soal, durasi 100 menit, dan ambang batas kelulusan resmi BKN.'
                  : activeTrack === 'polri'
                  ? 'Format 50 soal per mata uji CAT Akademik, Skala 0–100, serta batas Memenuhi Syarat (MS) ≥ 61.'
                  : 'Format 50 soal per mata uji Akademik & Psikologi TNI (Akmil/Bintara/Pa PK), Skala 0–100, MS ≥ 60.'}
              </p>
            </div>

            <div className="inline-flex p-1 bg-[#EFEAE0] rounded-xl text-xs border border-[#DDD5C7]">
              {(['cpns', 'polri', 'tni'] as ExamTrack[]).map((trk) => (
                <button
                  key={trk}
                  type="button"
                  onClick={() => onTrackChange(trk)}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-lg font-semibold transition-colors ${
                    activeTrack === trk ? 'bg-[#3A261B] text-white' : 'text-[#59493D] hover:text-[#241811]'
                  }`}
                >
                  {trk === 'cpns' ? 'CPNS' : trk === 'polri' ? 'Polri' : 'TNI'}
                </button>
              ))}
            </div>
          </div>

          {activeTrack === 'cpns' ? (
            <div className="overflow-x-auto border border-[#DDD5C7] rounded-xl">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#F6F3EC] border-b border-[#DDD5C7] text-[#59493D]">
                  <tr>
                    <th className="py-2.5 px-4 font-medium">Subtes</th>
                    <th className="py-2.5 px-4 font-medium text-right">Soal</th>
                    <th className="py-2.5 px-4 font-medium text-right">Ambang Batas</th>
                    <th className="py-2.5 px-4 font-medium text-right">Skor Maks</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE3D5] tabular-nums">
                  <tr>
                    <td className="py-2.5 px-4 font-medium text-[#241811]">TWK (Tes Wawasan Kebangsaan)</td>
                    <td className="py-2.5 px-4 text-right text-[#59493D] font-mono">
                      {OFFICIAL_BKN_BENCHMARK.TWK.totalQuestions}
                    </td>
                    <td className="py-2.5 px-4 text-right font-semibold text-[#9A6408] font-mono">
                      {OFFICIAL_BKN_BENCHMARK.TWK.passingGrade}
                    </td>
                    <td className="py-2.5 px-4 text-right text-[#59493D] font-mono">
                      {OFFICIAL_BKN_BENCHMARK.TWK.maxScore}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 font-medium text-[#241811]">TIU (Tes Intelegensia Umum)</td>
                    <td className="py-2.5 px-4 text-right text-[#59493D] font-mono">
                      {OFFICIAL_BKN_BENCHMARK.TIU.totalQuestions}
                    </td>
                    <td className="py-2.5 px-4 text-right font-semibold text-[#9A6408] font-mono">
                      {OFFICIAL_BKN_BENCHMARK.TIU.passingGrade}
                    </td>
                    <td className="py-2.5 px-4 text-right text-[#59493D] font-mono">
                      {OFFICIAL_BKN_BENCHMARK.TIU.maxScore}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 font-medium text-[#241811]">TKP (Tes Karakteristik Pribadi)</td>
                    <td className="py-2.5 px-4 text-right text-[#59493D] font-mono">
                      {OFFICIAL_BKN_BENCHMARK.TKP.totalQuestions}
                    </td>
                    <td className="py-2.5 px-4 text-right font-semibold text-[#9A6408] font-mono">
                      {OFFICIAL_BKN_BENCHMARK.TKP.passingGrade}
                    </td>
                    <td className="py-2.5 px-4 text-right text-[#59493D] font-mono">
                      {OFFICIAL_BKN_BENCHMARK.TKP.maxScore}
                    </td>
                  </tr>
                </tbody>
                <tfoot className="bg-[#F6F3EC] border-t border-[#DDD5C7] tabular-nums text-xs text-[#59493D]">
                  <tr>
                    <td className="py-2.5 px-4 font-semibold text-[#241811]">Total Resmi SKD BKN</td>
                    <td className="py-2.5 px-4 text-right font-mono font-semibold text-[#241811]">
                      {OFFICIAL_BKN_BENCHMARK.totalQuestions}
                    </td>
                    <td className="py-2.5 px-4 text-right font-mono">100 menit</td>
                    <td className="py-2.5 px-4 text-right font-mono font-semibold text-[#241811]">
                      {OFFICIAL_BKN_BENCHMARK.maxScore}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          ) : activeTrack === 'polri' ? (
            <div className="overflow-x-auto border border-[#DDD5C7] rounded-xl">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#F6F3EC] border-b border-[#DDD5C7] text-[#59493D]">
                  <tr>
                    <th className="py-2.5 px-4 font-medium">Mata Uji Polri</th>
                    <th className="py-2.5 px-4 font-medium text-right">Butir</th>
                    <th className="py-2.5 px-4 font-medium text-right">Durasi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE3D5] tabular-nums text-xs sm:text-sm">
                  <tr>
                    <td className="py-2.5 px-4 font-medium text-[#241811]">Akademik (PU / WK / Num / Ing)</td>
                    <td className="py-2.5 px-4 text-right font-mono text-[#59493D]">
                      {OFFICIAL_POLRI_BENCHMARK.academicPerSubjectQuestions} / mapel
                    </td>
                    <td className="py-2.5 px-4 text-right font-mono text-[#59493D]">
                      {OFFICIAL_POLRI_BENCHMARK.academicPerSubjectMinutes} mnt
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 font-medium text-[#241811]">Psikologi Kecerdasan</td>
                    <td className="py-2.5 px-4 text-right font-mono text-[#59493D]">
                      {OFFICIAL_POLRI_BENCHMARK.kecerdasanQuestions} soal
                    </td>
                    <td className="py-2.5 px-4 text-right font-mono text-[#59493D]">
                      {OFFICIAL_POLRI_BENCHMARK.kecerdasanMinutes} mnt
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 font-medium text-[#241811]">Psikologi Kecermatan</td>
                    <td className="py-2.5 px-4 text-right font-mono text-[#59493D]">
                      {OFFICIAL_POLRI_BENCHMARK.kecermatanColumns} ×{' '}
                      {OFFICIAL_POLRI_BENCHMARK.kecermatanItemsPerColumn}
                    </td>
                    <td className="py-2.5 px-4 text-right font-mono text-[#59493D]">10 mnt</td>
                  </tr>
                </tbody>
                <tfoot className="bg-[#F6F3EC] border-t border-[#DDD5C7] tabular-nums text-xs text-[#59493D]">
                  <tr>
                    <td className="py-2.5 px-4 font-semibold text-[#241811]">Standar Kelulusan</td>
                    <td className="py-2.5 px-4 text-right font-mono font-semibold text-[#9A6408]" colSpan={2}>
                      Skala 0–100 · MS ≥ {OFFICIAL_POLRI_BENCHMARK.passingGradeScale100}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          ) : (
            <div className="overflow-x-auto border border-[#DDD5C7] rounded-xl">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#F6F3EC] border-b border-[#DDD5C7] text-[#59493D]">
                  <tr>
                    <th className="py-2.5 px-4 font-medium">Mata Uji TNI</th>
                    <th className="py-2.5 px-4 font-medium text-right">Butir</th>
                    <th className="py-2.5 px-4 font-medium text-right">Durasi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE3D5] tabular-nums text-xs sm:text-sm">
                  <tr>
                    <td className="py-2.5 px-4 font-medium text-[#241811]">Akademik (WK TNI / MTK / IND / ING)</td>
                    <td className="py-2.5 px-4 text-right font-mono text-[#59493D]">
                      {OFFICIAL_TNI_BENCHMARK.academicPerSubjectQuestions} / mapel
                    </td>
                    <td className="py-2.5 px-4 text-right font-mono text-[#59493D]">
                      {OFFICIAL_TNI_BENCHMARK.academicPerSubjectMinutes} mnt
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 font-medium text-[#241811]">Psikologi TNI (Kecerdasan &amp; Spasial)</td>
                    <td className="py-2.5 px-4 text-right font-mono text-[#59493D]">
                      {OFFICIAL_TNI_BENCHMARK.kecerdasanQuestions} soal
                    </td>
                    <td className="py-2.5 px-4 text-right font-mono text-[#59493D]">
                      {OFFICIAL_TNI_BENCHMARK.kecerdasanMinutes} mnt
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 font-medium text-[#241811]">Pauli / Kraepelin &amp; EPPS (225 Pasang)</td>
                    <td className="py-2.5 px-4 text-right font-mono text-[#59493D]">
                      40 kolom / 225 pasang
                    </td>
                    <td className="py-2.5 px-4 text-right font-mono text-[#59493D]">10–20 mnt</td>
                  </tr>
                </tbody>
                <tfoot className="bg-[#F6F3EC] border-t border-[#DDD5C7] tabular-nums text-xs text-[#59493D]">
                  <tr>
                    <td className="py-2.5 px-4 font-semibold text-[#241811]">Standar Kelulusan</td>
                    <td className="py-2.5 px-4 text-right font-mono font-semibold text-[#9A6408]" colSpan={2}>
                      Skala 0–100 · MS ≥ {OFFICIAL_TNI_BENCHMARK.passingGradeScale100}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          )}
        </section>

        {/* 5. PRICING SECTION — Rp67.000 / 1 TAHUN VS UJI COBA GRATIS */}
        <section
          id="paket-harga"
          className="bg-[#3A261B] text-white border border-[#533829] rounded-2xl p-6 sm:p-8 lg:p-10 space-y-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#F2C363]">
                Investasi Terbaik Persiapan Seleksi
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white leading-tight [text-wrap:balance]">
                Akses Penuh 1 Tahun Semua Jalur Cukup Rp67.000
              </h2>
              <p className="text-sm sm:text-base text-[#E7DEC9]">
                Sekali bayar untuk 12 bulan latihan tanpa batas di jalur CPNS, Polri, TNI, dan seluruh modul Psikotes
                standar nasional. Setara Rp5.500-an per bulan hingga hari ujianmu tiba.
              </p>
            </div>
            {firebaseUser && (
              <div className="bg-[#241811] border border-[#E0A73A]/60 rounded-xl px-4 py-3 text-xs text-[#F2C363] flex flex-wrap items-center gap-3">
                <span>
                  Akun Google: <strong className="text-white">{firebaseUser.email}</strong> ·{' '}
                  {isMember
                    ? `Berbayar Aktif${
                        licenseExpiresAt
                          ? ` s/d ${licenseExpiresAt.toLocaleDateString('id-ID', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric',
                            })}`
                          : ''
                      }`
                    : 'Akun Gratis'}
                </span>
                {isAdmin && (
                  <button
                    type="button"
                    onClick={onEnterAdmin}
                    className="px-2.5 py-1 rounded-lg bg-[#E0A73A] text-[#241811] font-bold hover:bg-[#EBB64E]"
                  >
                    Panel Admin Lisensi
                  </button>
                )}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div className="lg:col-span-7 bg-[#FFFFFF] text-[#241811] border-2 border-[#E0A73A] rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#9A6408]">
                    Paket Win Seleksi · 1 Tahun Penuh
                  </span>
                  <span className="text-xs font-semibold text-[#3A261B] bg-[#FAF4E8] border border-[#E0A73A] px-2.5 py-1 rounded-lg">
                    Hemat 65% dari harga normal
                  </span>
                </div>

                <div className="flex flex-wrap items-baseline gap-3 tabular-nums">
                  <span className="text-4xl sm:text-5xl font-bold tracking-tight text-[#241811]">Rp67.000</span>
                  <span className="text-sm font-semibold text-[#59493D]">/ 1 Tahun (365 Hari)</span>
                  <span className="text-sm text-[#8B7A6B] line-through">Rp199.000</span>
                </div>

                <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#3A261B]">
                  <div className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#9A6408] shrink-0 mt-0.5" />
                    <span>Simulasi CAT BKN CPNS 110 Soal + Ambang Batas Resmi</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#9A6408] shrink-0 mt-0.5" />
                    <span>Paket Akademik Polri 50 Soal/Mapel (Skala MS ≥ 61)</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#9A6408] shrink-0 mt-0.5" />
                    <span>Paket Akademik TNI (Doktrin/UU 34, MTK, IND, ING)</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#9A6408] shrink-0 mt-0.5" />
                    <span>Psikotes Standar Asli (10×50, Kraepelin 40 Kolom, 25 Spasial, EPPS 225)</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#9A6408] shrink-0 mt-0.5" />
                    <span>Pembahasan Detail &amp; Trik Hitung Cepat per Butir</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#9A6408] shrink-0 mt-0.5" />
                    <span>Analisis Kelemahan Subtes &amp; Riwayat Progres Skor</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#EAE3D5] flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={onOpenEnrollModal}
                  className="min-h-[48px] flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-[#241811] bg-[#E0A73A] hover:bg-[#EBB64E] rounded-xl transition-colors"
                >
                  <span>
                    {isMember ? 'Lihat Status Lisensi Aktif' : 'Aktifkan Paket 1 Tahun — Rp67.000'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#2A1B13] border border-[#533829] rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#F2C363]">
                  Paket Uji Coba Gratis · Login Akun Google
                </p>
                <div className="flex items-baseline gap-2 tabular-nums">
                  <span className="text-3xl font-bold text-white">Rp0</span>
                  <span className="text-sm text-[#D7CBB8]">/ Uji Coba Simulasi CAT</span>
                </div>
                <p className="text-sm text-[#E7DEC9] leading-relaxed">
                  Rasakan langsung tekanan timer CAT di ruang aplikasi dan lihat skor akhirmu sebelum berlangganan Paket
                  1 Tahun.
                </p>
                <ul className="space-y-2.5 text-xs text-[#E7DEC9]">
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#F2C363] shrink-0 mt-0.5" />
                    <span>Simulasi CAT bertimer hingga 30 soal (CPNS, Polri &amp; TNI)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#F2C363] shrink-0 mt-0.5" />
                    <span>Tampilan skor akhir &amp; status passing grade otomatis</span>
                  </li>
                  <li className="flex items-start gap-2 text-[#CBBBA3]">
                    <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                    <span>Tidak ada pembahasan soal &amp; kunci jawaban</span>
                  </li>
                  <li className="flex items-start gap-2 text-[#CBBBA3]">
                    <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                    <span>Tidak bisa akses Psikotes (Kecermatan, Kraepelin, Spasial, EPPS)</span>
                  </li>
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onStartFreeTrial(activeTrack)}
                className="min-h-[46px] w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#4A3224] hover:bg-[#5B3E2D] border border-[#6E4D39] rounded-xl transition-colors"
              >
                <span>Mulai Uji Coba Gratis ({activeTrack.toUpperCase()})</span>
                <ArrowRight className="w-4 h-4 text-[#F2C363]" />
              </button>
            </div>
          </div>

          <div
            role="note"
            className="bg-[#FFF5F5] border border-red-300 rounded-xl px-5 py-4 text-center"
          >
            <p className="text-sm sm:text-base leading-relaxed">
              <span className="font-extrabold text-[#FF1414] tracking-wide">WARNING!!!..</span>{' '}
              <span className="font-semibold text-[#D60000]">
                Harga bisa berubah sewaktu-waktu, jangan lewatkan kesempatan ini saat harga masih promo.
              </span>
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#DDD5C7] bg-[#EAE4D7]">
        <div className="w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#59493D] text-center sm:text-left">
          <span className="font-semibold text-[#3A261B]">
            Win Seleksi · Halaman Informasi &amp; Pendaftaran Simulasi CAT CPNS, Polri &amp; TNI
          </span>
          <button
            type="button"
            onClick={() => onEnterApp(activeTrack)}
            className="font-semibold text-[#9A6408] hover:underline"
          >
            Masuk ke Ruang Aplikasi Latihan →
          </button>
        </div>
      </footer>
    </div>
  );
}
