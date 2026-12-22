import { useEffect, useState, type FormEvent } from 'react';
import { type User } from 'firebase/auth';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  MessageCircle,
  Send,
  ShieldCheck,
  X,
} from 'lucide-react';
import { ExamTrack, LicenseRequestRecord, PaymentMethod, ScalevSettingsRecord } from '../types/exam';
import { buildSafeExternalUrl, buildTelegramUrl, buildWhatsappUrl } from '../utils/licenseEntitlement';

function formatSubmitError(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err ?? '');
  const lower = raw.toLowerCase();
  if (lower.includes('permission') || lower.includes('insufficient')) {
    return 'Akses ditolak. Pastikan Anda login dengan Akun Google terverifikasi lalu coba kembali.';
  }
  if (lower.includes('network') || lower.includes('offline') || lower.includes('unavailable')) {
    return 'Koneksi ke server sedang terganggu. Periksa jaringan internet Anda lalu coba lagi.';
  }
  return 'Gagal mengirim konfirmasi pembayaran. Silakan coba kembali atau hubungi Admin lewat WhatsApp/Telegram.';
}

interface MembershipModalProps {
  isOpen: boolean;
  defaultTrack: ExamTrack;
  firebaseUser: User | null;
  isMember: boolean;
  isAdmin: boolean;
  licenseExpiresAt: Date | null;
  pendingRequest: LicenseRequestRecord | null;
  scalevSettings: ScalevSettingsRecord;
  authError?: string | null;
  onClose: () => void;
  onGoogleSignIn: () => Promise<void>;
  onSubmitUpgradeRequest: (params: {
    fullName: string;
    whatsapp: string;
    targetTrack: ExamTrack;
    paymentMethod: PaymentMethod;
    scalevOrderId: string;
  }) => Promise<void>;
  onAdminSelfActivate: () => Promise<void>;
  onStartFullSimulation: (track: ExamTrack) => void;
}

export function MembershipModal({
  isOpen,
  defaultTrack,
  firebaseUser,
  isMember,
  isAdmin,
  licenseExpiresAt,
  pendingRequest,
  scalevSettings,
  authError = null,
  onClose,
  onGoogleSignIn,
  onSubmitUpgradeRequest,
  onAdminSelfActivate,
  onStartFullSimulation,
}: MembershipModalProps) {
  const safeCheckoutUrl = buildSafeExternalUrl(scalevSettings.checkoutUrl);
  const hasScalevCheckout = Boolean(safeCheckoutUrl);

  const [formName, setFormName] = useState(firebaseUser?.displayName ?? '');
  const [formWhatsapp, setFormWhatsapp] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const waConfirmMessage = `Halo Admin Win Seleksi, saya ingin konfirmasi pembayaran Paket 1 Tahun (Rp67.000).\nEmail Google: ${
    firebaseUser?.email ?? '-'
  }${formWhatsapp.trim() ? `\nWhatsApp: ${formWhatsapp.trim()}` : ''}`;
  const adminWaUrl = buildWhatsappUrl(scalevSettings.adminWhatsapp, waConfirmMessage);
  const adminTgUrl = buildTelegramUrl(scalevSettings.adminTelegram);
  const hasAdminContact = Boolean(adminWaUrl || adminTgUrl);

  useEffect(() => {
    if (isOpen) {
      setFormName((prev) => prev || firebaseUser?.displayName || '');
      setFormError(null);
      setSubmittedNotice(false);
      setCopiedEmail(false);
    }
  }, [firebaseUser?.displayName, isOpen]);

  if (!isOpen) return null;

  const handleCopyEmail = () => {
    if (!firebaseUser?.email || !navigator.clipboard) return;
    void navigator.clipboard.writeText(firebaseUser.email).then(() => {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = formName.trim();
    const cleanedPhone = formWhatsapp.replace(/\D/g, '');

    if (trimmedName.length < 3) {
      setFormError('Masukkan nama lengkap minimal 3 karakter.');
      return;
    }
    if (cleanedPhone.length < 9 || cleanedPhone.length > 15) {
      setFormError('Masukkan nomor WhatsApp aktif yang valid (9–15 digit).');
      return;
    }

    setFormError(null);
    setSubmitting(true);
    try {
      await onSubmitUpgradeRequest({
        fullName: trimmedName,
        whatsapp: formWhatsapp.trim(),
        targetTrack: defaultTrack,
        paymentMethod: hasScalevCheckout ? 'Scalev' : 'QRIS',
        scalevOrderId: '',
      });
      setSubmittedNotice(true);
    } catch (err) {
      setFormError(formatSubmitError(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#1A100B]/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enroll-modal-title"
    >
      <div className="w-full max-w-lg max-h-[92dvh] flex flex-col bg-[#FFFFFF] border border-[#DDD5C7] rounded-2xl overflow-hidden shadow-2xl">
        <div className="bg-[#3A261B] text-white px-5 py-4 flex items-center justify-between gap-4 shrink-0">
          <div>
            <p className="text-xs font-semibold text-[#F2C363]">WIN SELEKSI · PEMBAYARAN &amp; LISENSI</p>
            <h3 id="enroll-modal-title" className="text-base sm:text-lg font-bold text-white">
              Paket 1 Tahun Penuh — Rp67.000 / Tahun
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup dialog"
            className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-lg text-[#E7DEC9] hover:bg-[#4E3425]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto flex-1">
          {!firebaseUser ? (
            <div className="p-6 space-y-5">
              <div className="p-4 bg-[#FAF4E8] border border-[#E0A73A] rounded-xl space-y-2">
                <p className="text-sm font-bold text-[#241811]">Masuk Akun Google Terlebih Dahulu</p>
                <p className="text-xs text-[#55463B] leading-relaxed">
                  Lisensi Paket 1 Tahun (Rp67.000) maupun Uji Coba Gratis terikat langsung ke{' '}
                  <strong>Akun Google</strong> Anda sehingga aman dan aktif di semua perangkat.
                </p>
              </div>
              {authError && (
                <p className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                  {authError}
                </p>
              )}
              <button
                type="button"
                onClick={async () => {
                  setSubmitting(true);
                  try {
                    await onGoogleSignIn();
                  } finally {
                    setSubmitting(false);
                  }
                }}
                disabled={submitting}
                className="min-h-[46px] w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-[#241811] bg-[#E0A73A] hover:bg-[#EBB64E] rounded-xl"
              >
                <span>{submitting ? 'Menghubungkan ke Google...' : 'Lanjutkan dengan Akun Google'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : isMember ? (
            <div className="p-6 space-y-5">
              <div className="p-4 bg-[#FAF4E8] border border-[#E0A73A] rounded-xl space-y-2">
                <div className="flex items-center gap-2 text-sm font-bold text-[#241811]">
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                  <span>Lisensi Paket 1 Tahun Aktif</span>
                </div>
                <p className="text-xs text-[#55463B] leading-relaxed">
                  Akun Google <strong>{firebaseUser.email}</strong> telah memiliki akses penuh seluruh CAT CPNS, Polri,
                  TNI, Pembahasan Soal, dan Psikotes
                  {licenseExpiresAt
                    ? ` hingga ${licenseExpiresAt.toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })}.`
                    : '.'}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onStartFullSimulation(defaultTrack);
                }}
                className="min-h-[44px] w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#3A261B] hover:bg-[#4E3425] rounded-xl"
              >
                <span>Buka Simulasi Penuh</span>
                <ArrowRight className="w-4 h-4 text-[#F2C363]" />
              </button>
            </div>
          ) : pendingRequest || submittedNotice ? (
            <div className="p-6 space-y-5">
              <div className="p-4 bg-[#FAF4E8] border border-[#E0A73A] rounded-xl space-y-2">
                <div className="flex items-center gap-2 text-sm font-bold text-[#241811]">
                  <Clock className="w-5 h-5 text-[#9A6408] shrink-0" />
                  <span>Konfirmasi Pembayaran Sedang Diverifikasi Admin</span>
                </div>
                <p className="text-xs text-[#55463B] leading-relaxed">
                  Permintaan aktivasi untuk akun Google <strong>{firebaseUser.email}</strong> telah tercatat. Begitu
                  admin mengonfirmasi pembayaran Anda, akses Paket 1 Tahun (CPNS, Polri, TNI &amp; Psikotes) akan
                  langsung terbuka otomatis.
                </p>
              </div>

              {hasAdminContact && (
                <div className="p-4 bg-[#F8F6F1] border border-[#DDD5C7] rounded-xl space-y-2.5">
                  <p className="text-xs font-bold text-[#241811]">
                    Ingin verifikasi lebih cepat? Hubungi Admin &amp; kirim bukti pembayaran:
                  </p>
                  <div className="flex flex-col sm:flex-row gap-2">
                    {adminWaUrl && (
                      <a
                        href={adminWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[42px] flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-bold text-white bg-emerald-700 hover:bg-emerald-800 rounded-xl transition-colors"
                      >
                        <MessageCircle className="w-4 h-4 shrink-0" />
                        <span>Konfirmasi via WhatsApp</span>
                      </a>
                    )}
                    {adminTgUrl && (
                      <a
                        href={adminTgUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[42px] flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-bold text-white bg-sky-700 hover:bg-sky-800 rounded-xl transition-colors"
                      >
                        <Send className="w-4 h-4 shrink-0" />
                        <span>Hubungi via Telegram</span>
                      </a>
                    )}
                  </div>
                </div>
              )}

              {formError && (
                <p className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                  {formError}
                </p>
              )}

              {isAdmin && (
                <button
                  type="button"
                  disabled={submitting}
                  onClick={async () => {
                    setFormError(null);
                    setSubmitting(true);
                    try {
                      await onAdminSelfActivate();
                    } catch (err) {
                      setFormError(err instanceof Error ? err.message : 'Gagal mengaktifkan lisensi admin.');
                    } finally {
                      setSubmitting(false);
                    }
                  }}
                  className="min-h-[44px] w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold text-[#241811] bg-[#E0A73A] hover:bg-[#EBB64E] rounded-xl"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Aktifkan Langsung (Khusus Admin — Tidak Muncul di Pembeli)</span>
                </button>
              )}
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4">
              {/* Step 1: Scalev Checkout Link Card (when configured by Admin) */}
              {hasScalevCheckout ? (
                <div className="p-4 bg-[#FAF4E8] border border-[#E0A73A] rounded-xl space-y-3">
                  <div className="flex items-start justify-between gap-3 tabular-nums">
                    <div className="min-w-0">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#9A6408]">
                        Langkah 1 · Pembayaran via Scalev
                      </p>
                      <p className="text-sm font-bold text-[#241811] mt-0.5">{scalevSettings.productName}</p>
                    </div>
                    <span className="text-lg font-bold font-mono text-[#241811] shrink-0">Rp67.000</span>
                  </div>

                  {scalevSettings.checkoutNote && (
                    <p className="text-xs text-[#55463B] leading-relaxed">{scalevSettings.checkoutNote}</p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2 bg-white border border-[#DFC79A] rounded-lg px-3 py-2 text-xs">
                    <span className="text-[#55463B] truncate">
                      Email Google Anda: <strong className="text-[#241811]">{firebaseUser.email}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1 font-semibold text-[#9A6408] hover:underline shrink-0"
                    >
                      {copiedEmail ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedEmail ? 'Tersalin' : 'Salin Email'}</span>
                    </button>
                  </div>

                  <a
                    href={safeCheckoutUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold text-[#241811] bg-[#E0A73A] hover:bg-[#EBB64E] rounded-xl transition-colors"
                  >
                    <span>Bayar di Halaman Scalev</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>

                  <p className="text-[11px] font-semibold text-[#7A3F06] bg-[#FFF8E7] border border-[#E6C97F] rounded-lg px-3 py-2 leading-relaxed">
                    Penting: Setelah selesai membayar di Scalev, <strong>kembali ke jendela ini</strong> lalu isi Nama &amp; WhatsApp dan klik <strong>Kirim Konfirmasi Pemesanan</strong> agar masuk ke antrean aktivasi admin.
                  </p>
                </div>
              ) : (
                <div className="p-3.5 bg-[#FAF4E8] border border-[#DFC79A] rounded-xl flex items-center justify-between gap-3 tabular-nums">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#9A6408]">
                      Paket Lengkap CPNS, Polri, TNI &amp; Psikotes
                    </p>
                    <p className="text-xs text-[#55463B]">1 Lisensi untuk Semua Jalur · Berlaku 1 Tahun (365 Hari)</p>
                  </div>
                  <span className="text-lg font-bold font-mono text-[#241811] shrink-0">Rp67.000</span>
                </div>
              )}

              <div className="pt-1 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-[#3A261B]">
                  {hasScalevCheckout ? 'Langkah 2 · Konfirmasi Data Pemesan' : 'Formulir Pemesanan & Aktivasi'}
                </p>

                <div className="space-y-1.5">
                  <label htmlFor="enroll-name" className="block text-xs font-semibold text-[#241811]">
                    Nama Lengkap
                  </label>
                  <input
                    id="enroll-name"
                    type="text"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="Contoh: Pratama Putra"
                    className="w-full min-h-[44px] px-3.5 py-2 text-sm text-[#241811] bg-[#FAF8F4] border border-[#D8CEBC] rounded-xl focus:outline-none focus:border-[#3A261B]"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor="enroll-email" className="block text-xs font-semibold text-[#241811]">
                      Email Akun Google (Otomatis untuk Lisensi)
                    </label>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#9A6408] hover:underline"
                    >
                      {copiedEmail ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedEmail ? 'Tersalin' : 'Salin Email'}</span>
                    </button>
                  </div>
                  <input
                    id="enroll-email"
                    type="email"
                    readOnly
                    value={firebaseUser.email ?? ''}
                    className="w-full min-h-[44px] px-3.5 py-2 text-sm text-[#55463B] bg-[#EFEAE0] border border-[#D8CEBC] rounded-xl focus:outline-none cursor-default"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="enroll-wa" className="block text-xs font-semibold text-[#241811]">
                    Nomor WhatsApp Aktif
                  </label>
                  <input
                    id="enroll-wa"
                    type="tel"
                    value={formWhatsapp}
                    onChange={(e) => setFormWhatsapp(e.target.value)}
                    placeholder="0812xxxxxxxx"
                    className="w-full min-h-[44px] px-3.5 py-2 text-sm text-[#241811] bg-[#FAF8F4] border border-[#D8CEBC] rounded-xl focus:outline-none focus:border-[#3A261B] font-mono"
                  />
                </div>
              </div>

              {formError && (
                <p className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                  {formError}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="min-h-[46px] w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-white bg-[#3A261B] hover:bg-[#4E3425] disabled:opacity-60 rounded-xl transition-colors tabular-nums"
              >
                <span>
                  {submitting
                    ? 'Mengirim Data Pemesanan...'
                    : hasScalevCheckout
                    ? 'Kirim Konfirmasi Pemesanan'
                    : 'Ajukan Aktivasi Paket 1 Tahun · Rp67.000'}
                </span>
                <ArrowRight className="w-4 h-4 text-[#F2C363]" />
              </button>

              {hasAdminContact && (
                <div className="pt-2 border-t border-[#EAE3D5] space-y-2">
                  <p className="text-[11px] font-semibold text-[#55463B] text-center">
                    Butuh bantuan atau konfirmasi manual? Hubungi Admin:
                  </p>
                  <div className="flex flex-col sm:flex-row gap-2">
                    {adminWaUrl && (
                      <a
                        href={adminWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[40px] flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-xl transition-colors"
                      >
                        <MessageCircle className="w-4 h-4 shrink-0" />
                        <span>WhatsApp Admin</span>
                      </a>
                    )}
                    {adminTgUrl && (
                      <a
                        href={adminTgUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[40px] flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-bold text-sky-800 bg-sky-50 hover:bg-sky-100 border border-sky-200 rounded-xl transition-colors"
                      >
                        <Send className="w-4 h-4 shrink-0" />
                        <span>Telegram Admin</span>
                      </a>
                    )}
                  </div>
                </div>
              )}

              {isAdmin && (
                <button
                  type="button"
                  disabled={submitting}
                  onClick={async () => {
                    setFormError(null);
                    setSubmitting(true);
                    try {
                      await onAdminSelfActivate();
                    } catch (err) {
                      setFormError(err instanceof Error ? err.message : 'Gagal mengaktifkan lisensi admin.');
                    } finally {
                      setSubmitting(false);
                    }
                  }}
                  className="min-h-[42px] w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-[#241811] bg-[#EFEAE0] hover:bg-[#E2D9C8] border border-[#D8CEBC] rounded-xl"
                >
                  <ShieldCheck className="w-4 h-4 text-[#9A6408]" />
                  <span>Aktifkan Langsung (Khusus Admin — Tidak Muncul di Pembeli)</span>
                </button>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
