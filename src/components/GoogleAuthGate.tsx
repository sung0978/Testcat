import { useState } from 'react';
import { ArrowLeft, Check, ShieldCheck, XCircle } from 'lucide-react';

interface GoogleAuthGateProps {
  authReady: boolean;
  onGoogleSignIn: () => Promise<void>;
  onBackToLanding: () => void;
  showBackToLanding?: boolean;
  errorMessage: string | null;
}

export function GoogleAuthGate({
  authReady,
  onGoogleSignIn,
  onBackToLanding,
  showBackToLanding = true,
  errorMessage,
}: GoogleAuthGateProps) {
  const [signingIn, setSigningIn] = useState(false);

  const handleLogin = async () => {
    setSigningIn(true);
    try {
      await onGoogleSignIn();
    } finally {
      setSigningIn(false);
    }
  };

  if (!authReady) {
    return (
      <main className="w-full max-w-3xl mx-auto px-4 py-16">
        <div className="bg-white border border-[#DDD5C7] rounded-2xl p-8 space-y-4 animate-pulse">
          <div className="h-5 w-48 bg-[#EAE3D5] rounded" />
          <div className="h-8 w-3/4 bg-[#EAE3D5] rounded" />
          <div className="h-12 w-full bg-[#F4F1EA] rounded-xl" />
        </div>
      </main>
    );
  }

  return (
    <main className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-6">
      <div className="bg-white border border-[#DDD5C7] rounded-2xl overflow-hidden">
        <div className="bg-[#3A261B] text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#F2C363]">
              Akses Ruang Aplikasi Win Seleksi
            </p>
            <h1 className="text-xl sm:text-2xl font-bold text-white">
              Masuk Menggunakan Akun Google (Gratis &amp; Berbayar)
            </h1>
            <p className="text-xs sm:text-sm text-[#E7DEC9] max-w-xl">
              Akun Google Anda otomatis tersambung ke status lisensi <strong>Gratis (Uji Coba CAT)</strong> atau{' '}
              <strong>Paket Berbayar 1 Tahun (Rp67.000)</strong> di seluruh perangkat.
            </p>
          </div>
          {showBackToLanding && (
            <button
              type="button"
              onClick={onBackToLanding}
              className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#F2C363] bg-[#241811] hover:bg-[#2F1F16] border border-[#5B3E2E] rounded-xl whitespace-nowrap shrink-0 self-start"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Halaman Depan</span>
            </button>
          )}
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 sm:p-5 bg-[#F8F6F1] border border-[#E5DEC9] rounded-xl space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#6B5A4D]">
                Login Google · Akun Gratis (Rp0)
              </p>
              <ul className="space-y-2 text-xs text-[#3A261B]">
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#9A6408] shrink-0 mt-0.5" />
                  <span>Otomatis aktif begitu login dengan Google</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#9A6408] shrink-0 mt-0.5" />
                  <span>Uji Coba CAT bertimer hingga 30 soal (CPNS, Polri &amp; TNI)</span>
                </li>
                <li className="flex items-start gap-2 text-[#6B5A4D]">
                  <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <span>Tidak ada pembahasan soal &amp; tidak bisa akses Psikotes</span>
                </li>
              </ul>
            </div>

            <div className="p-4 sm:p-5 bg-[#FAF4E8] border border-[#E0A73A] rounded-xl space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#9A6408]">
                Login Google · Akun Berbayar (Rp67.000/Thn)
              </p>
              <ul className="space-y-2 text-xs text-[#3A261B]">
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#9A6408] shrink-0 mt-0.5" />
                  <span>Akses penuh seluruh paket CAT CPNS, Polri &amp; TNI + Mode Belajar</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#9A6408] shrink-0 mt-0.5" />
                  <span>Pembahasan detail &amp; trik cepat per butir soal</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#9A6408] shrink-0 mt-0.5" />
                  <span>Semua Psikotes penuh (Kecermatan 10×50, Kraepelin 40 kolom, Spasial 25, EPPS 225)</span>
                </li>
              </ul>
            </div>
          </div>

          {errorMessage && (
            <div className="p-3.5 text-xs font-medium text-red-800 bg-red-50 border border-red-200 rounded-xl">
              {errorMessage}
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-[#EAE3D5]">
            <div className="flex items-center gap-2 text-xs text-[#55463B]">
              <ShieldCheck className="w-4 h-4 text-[#9A6408] shrink-0" />
              <span>Autentikasi aman menggunakan Google Sign-In. Status lisensi Anda dicek otomatis.</span>
            </div>

            <button
              type="button"
              onClick={handleLogin}
              disabled={signingIn}
              className="min-h-[48px] w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3 text-sm font-bold text-[#241811] bg-[#E0A73A] hover:bg-[#EBB64E] disabled:opacity-60 rounded-xl transition-colors whitespace-nowrap shrink-0"
            >
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#241811"
                  d="M21.35 11.1h-9.17v2.98h5.24c-.23 1.24-.93 2.29-1.98 2.99v2.48h3.2c1.87-1.72 2.95-4.26 2.95-7.28 0-.4-.04-.79-.24-1.17z"
                />
                <path
                  fill="#241811"
                  d="M12.18 21.5c2.68 0 4.93-.89 6.57-2.41l-3.2-2.48c-.89.6-2.02.96-3.37.96-2.59 0-4.78-1.75-5.56-4.1H3.31v2.57c1.63 3.24 4.98 5.46 8.87 5.46z"
                />
                <path
                  fill="#241811"
                  d="M6.62 13.47a5.96 5.96 0 0 1 0-3.84V7.06H3.31a9.97 9.97 0 0 0 0 8.98l3.31-2.57z"
                />
                <path
                  fill="#241811"
                  d="M12.18 5.53c1.46 0 2.77.5 3.8 1.49l2.85-2.85C17.1 2.55 14.85 1.6 12.18 1.6c-3.89 0-7.24 2.22-8.87 5.46l3.31 2.57c.78-2.35 2.97-4.1 5.56-4.1z"
                />
              </svg>
              <span>{signingIn ? 'Menghubungkan ke Google...' : 'Masuk dengan Akun Google'}</span>
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
