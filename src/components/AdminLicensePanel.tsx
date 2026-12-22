import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  Ban,
  Check,
  CheckCircle2,
  Clock,
  CreditCard,
  ExternalLink,
  KeyRound,
  MailPlus,
  MessageCircle,
  Search,
  Send,
  Shield,
  Trash2,
  UserCheck,
  Users,
  XCircle,
} from 'lucide-react';
import { buildTelegramUrl, buildWhatsappUrl } from '../utils/licenseEntitlement';
import {
  adminCreateOrUpdateEmailGrant,
  adminDeleteEmailGrant,
  adminGrantAdminRole,
  adminProcessLicenseRequest,
  adminRevokeAdminRole,
  adminSaveScalevSettings,
  adminSubscribeAdmins,
  adminSubscribeGrants,
  adminSubscribeRequests,
  adminSubscribeUsers,
  adminUpdateUserLicense,
  BOOTSTRAPPED_ADMIN_EMAIL,
} from '../services/licenseService';
import {
  AdminRoleRecord,
  LicenseGrantRecord,
  LicenseRequestRecord,
  LicenseStatus,
  LicenseTier,
  ScalevSettingsRecord,
  UserAccountRecord,
} from '../types/exam';

interface AdminLicensePanelProps {
  currentAdminEmail: string;
  scalevSettings: ScalevSettingsRecord;
  onRuntimeError: (err: Error) => void;
}

type AdminTab = 'requests' | 'users' | 'grants' | 'scalev';

function formatDateId(date: Date | null): string {
  if (!date) return '—';
  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function AdminLicensePanel({
  currentAdminEmail,
  scalevSettings,
  onRuntimeError,
}: AdminLicensePanelProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('requests');
  const [users, setUsers] = useState<UserAccountRecord[]>([]);
  const [requests, setRequests] = useState<LicenseRequestRecord[]>([]);
  const [grants, setGrants] = useState<LicenseGrantRecord[]>([]);
  const [admins, setAdmins] = useState<AdminRoleRecord[]>([]);

  const [userSearch, setUserSearch] = useState('');
  const [userTierFilter, setUserTierFilter] = useState<'all' | 'paid' | 'free' | 'revoked'>('all');
  const [requestFilter, setRequestFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('pending');
  const [requestSearch, setRequestSearch] = useState('');

  const [busyId, setBusyId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  // Email Grant Form State
  const [grantEmail, setGrantEmail] = useState('');
  const [grantTier, setGrantTier] = useState<LicenseTier>('paid');
  const [grantDays, setGrantDays] = useState<number>(365);
  const [grantNote, setGrantNote] = useState('');
  const [grantError, setGrantError] = useState<string | null>(null);

  // Scalev & Contact Person Settings Form State
  const [scalevUrl, setScalevUrl] = useState(scalevSettings.checkoutUrl);
  const [scalevProductName, setScalevProductName] = useState(scalevSettings.productName);
  const [scalevAdminWa, setScalevAdminWa] = useState(scalevSettings.adminWhatsapp);
  const [scalevAdminTelegram, setScalevAdminTelegram] = useState(scalevSettings.adminTelegram);
  const [scalevCheckoutNote, setScalevCheckoutNote] = useState(scalevSettings.checkoutNote);
  const [scalevError, setScalevError] = useState<string | null>(null);

  // Custom Edit User Modal/Inline State
  const [editingUserUid, setEditingUserUid] = useState<string | null>(null);
  const [editUserDays, setEditUserDays] = useState<number>(365);
  const [editUserNote, setEditUserNote] = useState<string>('');

  useEffect(() => {
    setScalevUrl(scalevSettings.checkoutUrl);
    setScalevProductName(scalevSettings.productName);
    setScalevAdminWa(scalevSettings.adminWhatsapp);
    setScalevAdminTelegram(scalevSettings.adminTelegram);
    setScalevCheckoutNote(scalevSettings.checkoutNote);
  }, [
    scalevSettings.adminTelegram,
    scalevSettings.adminWhatsapp,
    scalevSettings.checkoutNote,
    scalevSettings.checkoutUrl,
    scalevSettings.productName,
  ]);

  useEffect(() => {
    const handleSubError = (err: Error) => {
      setActionError(err.message || 'Gagal memuat data lisensi dari server.');
      onRuntimeError(err);
    };
    const unsubUsers = adminSubscribeUsers(setUsers, handleSubError);
    const unsubRequests = adminSubscribeRequests(setRequests, handleSubError);
    const unsubGrants = adminSubscribeGrants(setGrants, handleSubError);
    const unsubAdmins = adminSubscribeAdmins(setAdmins, handleSubError);

    return () => {
      unsubUsers();
      unsubRequests();
      unsubGrants();
      unsubAdmins();
    };
  }, [onRuntimeError]);

  const stats = useMemo(() => {
    const now = Date.now();
    const paidActive = users.filter(
      (u) =>
        u.licenseTier === 'paid' &&
        u.licenseStatus === 'active' &&
        (!u.licenseExpiresAt || u.licenseExpiresAt.getTime() > now)
    ).length;
    const freeCount = users.filter((u) => u.licenseTier === 'free' && u.licenseStatus === 'active').length;
    const pendingRequests = requests.filter((r) => r.status === 'pending').length;
    return {
      totalUsers: users.length,
      paidActive,
      freeCount,
      pendingRequests,
    };
  }, [requests, users]);

  const filteredRequests = useMemo(() => {
    const q = requestSearch.trim().toLowerCase();
    return requests.filter((r) => {
      if (requestFilter !== 'all' && r.status !== requestFilter) return false;
      if (!q) return true;
      return (
        r.fullName.toLowerCase().includes(q) ||
        r.userEmail.toLowerCase().includes(q) ||
        r.whatsapp.toLowerCase().includes(q) ||
        r.scalevOrderId.toLowerCase().includes(q) ||
        r.paymentMethod.toLowerCase().includes(q)
      );
    });
  }, [requestFilter, requestSearch, requests]);

  const filteredUsers = useMemo(() => {
    const q = userSearch.trim().toLowerCase();
    return users.filter((u) => {
      const matchesQuery =
        !q ||
        u.email.toLowerCase().includes(q) ||
        u.displayName.toLowerCase().includes(q) ||
        u.whatsapp.toLowerCase().includes(q);
      if (!matchesQuery) return false;
      if (userTierFilter === 'paid') return u.licenseTier === 'paid' && u.licenseStatus === 'active';
      if (userTierFilter === 'free') return u.licenseTier === 'free' && u.licenseStatus === 'active';
      if (userTierFilter === 'revoked') return u.licenseStatus === 'revoked';
      return true;
    });
  }, [userSearch, userTierFilter, users]);

  const adminUidSet = useMemo(() => new Set(admins.map((a) => a.uid)), [admins]);

  const showTempFeedback = (msg: string) => {
    setActionError(null);
    setFeedback(msg);
    setTimeout(() => {
      setFeedback((prev) => (prev === msg ? null : prev));
    }, 4000);
  };

  const handleRequestAction = async (req: LicenseRequestRecord, decision: 'approved' | 'rejected') => {
    setBusyId(req.id);
    setActionError(null);
    try {
      const orderTag = req.scalevOrderId ? ` · Order ${req.scalevOrderId}` : '';
      await adminProcessLicenseRequest({
        req,
        decision,
        adminNote:
          decision === 'approved'
            ? `Disetujui admin (${req.paymentMethod}${orderTag} · Rp67.000 · 1 Tahun)`
            : 'Permintaan ditolak atau menunggu konfirmasi pembayaran.',
        durationDays: 365,
        adminEmail: currentAdminEmail,
      });
      showTempFeedback(
        decision === 'approved'
          ? `Lisensi 1 Tahun untuk ${req.userEmail} berhasil diaktifkan.`
          : `Permintaan dari ${req.userEmail} ditandai ditolak.`
      );
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Gagal memproses permintaan aktivasi.');
    } finally {
      setBusyId(null);
    }
  };

  const handleSaveScalevSettings = async (e: FormEvent) => {
    e.preventDefault();
    const trimmedUrl = scalevUrl.trim();
    const trimmedWa = scalevAdminWa.trim();
    const trimmedTg = scalevAdminTelegram.trim();

    if (trimmedUrl && !/^https?:\/\/.+/i.test(trimmedUrl)) {
      setScalevError('Link Checkout Scalev harus diawali dengan https:// atau http://');
      return;
    }
    if (!scalevProductName.trim()) {
      setScalevError('Nama produk atau paket di Scalev tidak boleh kosong.');
      return;
    }
    if (trimmedWa && !buildWhatsappUrl(trimmedWa)) {
      setScalevError('WhatsApp admin tidak valid. Isi nomor (contoh: 0812xxxxxxxx) atau link https://wa.me/...');
      return;
    }
    if (trimmedTg && !buildTelegramUrl(trimmedTg)) {
      setScalevError('Telegram admin tidak valid. Isi @username atau link https://t.me/...');
      return;
    }

    setScalevError(null);
    setBusyId('scalev_form');
    try {
      await adminSaveScalevSettings({
        checkoutUrl: trimmedUrl,
        productName: scalevProductName.trim(),
        adminWhatsapp: trimmedWa,
        adminTelegram: trimmedTg,
        checkoutNote: scalevCheckoutNote.trim(),
        adminEmail: currentAdminEmail,
      });
      showTempFeedback('Pengaturan Scalev & kontak WhatsApp / Telegram admin berhasil disimpan.');
    } catch (err) {
      setScalevError(err instanceof Error ? err.message : 'Gagal menyimpan pengaturan Scalev & kontak.');
    } finally {
      setBusyId(null);
    }
  };

  const handleQuickUpdateUser = async (params: {
    user: UserAccountRecord;
    tier: LicenseTier;
    status: LicenseStatus;
    days: number;
    note: string;
  }) => {
    const { user, tier, status, days, note } = params;
    setBusyId(user.uid);
    setActionError(null);
    try {
      await adminUpdateUserLicense({
        targetUid: user.uid,
        targetEmail: user.email,
        tier,
        status,
        durationDays: days,
        note,
        adminEmail: currentAdminEmail,
      });
      setEditingUserUid(null);
      showTempFeedback(`Status lisensi ${user.email} berhasil diperbarui.`);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Gagal memperbarui status lisensi pengguna.');
    } finally {
      setBusyId(null);
    }
  };

  const handleCreateEmailGrant = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = grantEmail.trim().toLowerCase();
    if (!trimmed.includes('@') || trimmed.length < 5) {
      setGrantError('Masukkan alamat email Google yang valid.');
      return;
    }
    setGrantError(null);
    setActionError(null);
    setBusyId('grant_form');
    try {
      await adminCreateOrUpdateEmailGrant({
        email: trimmed,
        tier: grantTier,
        status: 'active',
        durationDays: grantTier === 'paid' ? Math.max(1, grantDays) : 0,
        note: grantNote || (grantTier === 'paid' ? `Lisensi ${grantDays} hari via Admin` : 'Set Gratis via Admin'),
        adminEmail: currentAdminEmail,
      });
      setGrantEmail('');
      setGrantNote('');
      showTempFeedback(`Lisensi untuk email ${trimmed} berhasil disimpan.`);
    } catch (err) {
      setGrantError(err instanceof Error ? err.message : 'Gagal menyimpan lisensi email.');
    } finally {
      setBusyId(null);
    }
  };

  const handleToggleGrantStatus = async (grant: LicenseGrantRecord) => {
    setBusyId(grant.id);
    setActionError(null);
    try {
      const nextStatus: LicenseStatus = grant.status === 'active' ? 'revoked' : 'active';
      await adminCreateOrUpdateEmailGrant({
        email: grant.email,
        tier: grant.tier,
        status: nextStatus,
        durationDays: grant.durationDays || 365,
        note: grant.note,
        adminEmail: currentAdminEmail,
      });
      showTempFeedback(`Status lisensi ${grant.email} diubah menjadi ${nextStatus === 'active' ? 'Aktif' : 'Dicabut'}.`);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Gagal mengubah status lisensi email.');
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteGrant = async (grant: LicenseGrantRecord) => {
    setBusyId(grant.id);
    setActionError(null);
    try {
      await adminDeleteEmailGrant(grant.id, grant.email, currentAdminEmail);
      showTempFeedback(`Lisensi email ${grant.email} dihapus.`);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Gagal menghapus lisensi email.');
    } finally {
      setBusyId(null);
    }
  };

  const handleToggleAdminRole = async (user: UserAccountRecord) => {
    if (user.email.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL) return;
    setBusyId(`role_${user.uid}`);
    setActionError(null);
    try {
      if (adminUidSet.has(user.uid)) {
        await adminRevokeAdminRole(user.uid);
        showTempFeedback(`Hak Admin untuk ${user.email} dicabut.`);
      } else {
        await adminGrantAdminRole({
          uid: user.uid,
          email: user.email,
          grantedBy: currentAdminEmail,
        });
        showTempFeedback(`${user.email} sekarang terdaftar sebagai Admin.`);
      }
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Gagal memperbarui peran administrator.');
    } finally {
      setBusyId(null);
    }
  };

  const handleRevokeAdminById = async (uid: string, email: string) => {
    setBusyId(`role_${uid}`);
    setActionError(null);
    try {
      await adminRevokeAdminRole(uid);
      showTempFeedback(`Hak Admin untuk ${email} dicabut.`);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Gagal mencabut hak admin.');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <main className="w-full px-3 sm:px-6 lg:px-10 py-5 sm:py-8 space-y-6">
      {/* Header & Summary Strip */}
      <section className="bg-[#3A261B] text-white border border-[#533829] rounded-2xl p-5 sm:p-7 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#F2C363]">
              Konsol Administrator · Win Seleksi
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Pengaturan Lisensi &amp; Akun Google Peserta
            </h1>
            <p className="text-xs sm:text-sm text-[#E7DEC9]">
              Aktifkan Paket Berbayar 1 Tahun (Rp67.000), setujui permintaan peserta, ubah ke akun gratis, atau cabut akses secara real-time.
            </p>
          </div>
          <div className="text-xs text-[#E7DEC9] bg-[#241811] border border-[#5B3E2E] rounded-xl px-4 py-2.5 self-start">
            Admin Aktif: <strong className="text-[#F2C363]">{currentAdminEmail}</strong>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 tabular-nums">
          <div className="bg-[#2B1C13] border border-[#533829] rounded-xl p-4">
            <p className="text-xs text-[#D7CBB8]">Total Akun Google</p>
            <p className="mt-1 text-2xl font-bold font-mono text-white">{stats.totalUsers}</p>
          </div>
          <div className="bg-[#2B1C13] border border-[#533829] rounded-xl p-4">
            <p className="text-xs text-[#D7CBB8]">Lisensi Berbayar Aktif</p>
            <p className="mt-1 text-2xl font-bold font-mono text-[#F2C363]">{stats.paidActive}</p>
          </div>
          <div className="bg-[#2B1C13] border border-[#533829] rounded-xl p-4">
            <p className="text-xs text-[#D7CBB8]">Akun Uji Coba Gratis</p>
            <p className="mt-1 text-2xl font-bold font-mono text-white">{stats.freeCount}</p>
          </div>
          <div className="bg-[#2B1C13] border border-[#E0A73A]/60 rounded-xl p-4">
            <p className="text-xs text-[#F2C363]">Permintaan Pending</p>
            <p className="mt-1 text-2xl font-bold font-mono text-[#F2C363]">{stats.pendingRequests}</p>
          </div>
        </div>
      </section>

      {feedback && (
        <div className="bg-[#FAF4E8] border border-[#E0A73A] text-[#241811] rounded-xl px-4 py-3 text-sm font-medium flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      {actionError && (
        <div className="bg-rose-50 border border-rose-200 text-rose-800 rounded-xl px-4 py-3 text-xs sm:text-sm font-medium flex items-center justify-between gap-3">
          <span>{actionError}</span>
          <button
            type="button"
            onClick={() => setActionError(null)}
            className="text-xs font-bold underline shrink-0"
          >
            Tutup
          </button>
        </div>
      )}

      {/* Admin Sub-Tab Navigation */}
      <div
        className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#E7E0D2] border border-[#D8CEBC] rounded-xl"
        role="tablist"
        aria-label="Pilih menu admin lisensi"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'requests'}
          onClick={() => setActiveTab('requests')}
          className={`min-h-[42px] inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
            activeTab === 'requests' ? 'bg-[#3A261B] text-[#F2C363]' : 'text-[#55463B] hover:text-[#241811]'
          }`}
        >
          <Clock className="w-3.5 h-3.5" />
          <span>Permintaan Aktivasi ({stats.pendingRequests})</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'users'}
          onClick={() => setActiveTab('users')}
          className={`min-h-[42px] inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
            activeTab === 'users' ? 'bg-[#3A261B] text-[#F2C363]' : 'text-[#55463B] hover:text-[#241811]'
          }`}
        >
          <Users className="w-3.5 h-3.5" />
          <span>Daftar Akun Google ({users.length})</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'grants'}
          onClick={() => setActiveTab('grants')}
          className={`min-h-[42px] inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
            activeTab === 'grants' ? 'bg-[#3A261B] text-[#F2C363]' : 'text-[#55463B] hover:text-[#241811]'
          }`}
        >
          <KeyRound className="w-3.5 h-3.5" />
          <span>Lisensi Email &amp; Admin</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'scalev'}
          onClick={() => setActiveTab('scalev')}
          className={`min-h-[42px] inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
            activeTab === 'scalev' ? 'bg-[#3A261B] text-[#F2C363]' : 'text-[#55463B] hover:text-[#241811]'
          }`}
        >
          <CreditCard className="w-3.5 h-3.5" />
          <span>Scalev &amp; Kontak</span>
        </button>
      </div>

      {/* TAB 1: ACTIVATION REQUESTS */}
      {activeTab === 'requests' && (
        <section className="bg-white border border-[#DDD5C7] rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-[#241811]">Permintaan Aktivasi Paket 1 Tahun (Rp67.000)</h2>
              <p className="text-xs text-[#6B5A4D]">
                Cocokkan ID Pesanan Scalev atau bukti transfer lalu setujui untuk mengaktifkan lisensi berbayar 365 hari pada akun Google peserta.
              </p>
            </div>
            <div className="inline-flex p-1 bg-[#EFEAE0] border border-[#DDD5C7] rounded-xl text-xs">
              {(['pending', 'approved', 'rejected', 'all'] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setRequestFilter(status)}
                  className={`min-h-[36px] px-3 py-1 rounded-lg font-semibold ${
                    requestFilter === status ? 'bg-[#3A261B] text-white' : 'text-[#59493D] hover:text-[#241811]'
                  }`}
                >
                  {status === 'pending'
                    ? 'Menunggu'
                    : status === 'approved'
                    ? 'Disetujui'
                    : status === 'rejected'
                    ? 'Ditolak'
                    : 'Semua'}
                </button>
              ))}
            </div>
          </div>

          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-[#6B5A4D] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={requestSearch}
              onChange={(e) => setRequestSearch(e.target.value)}
              placeholder="Cari ID Pesanan Scalev, email Google, nama, atau WhatsApp..."
              className="w-full min-h-[42px] pl-10 pr-3.5 py-2 text-sm text-[#241811] bg-[#FAF8F4] border border-[#D8CEBC] rounded-xl focus:outline-none focus:border-[#3A261B]"
            />
          </div>

          {filteredRequests.length === 0 ? (
            <div className="p-8 text-center bg-[#FAF8F4] border border-[#E5DEC9] rounded-xl text-sm text-[#6B5A4D]">
              Belum ada permintaan aktivasi yang cocok pada kategori ini.
            </div>
          ) : (
            <div className="divide-y divide-[#EAE3D5] border border-[#DDD5C7] rounded-xl overflow-hidden">
              {filteredRequests.map((req) => (
                <div
                  key={req.id}
                  className="p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-[#FAF8F4]"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B5A4D]">
                      <span
                        className={`font-bold ${
                          req.status === 'approved'
                            ? 'text-emerald-700'
                            : req.status === 'rejected'
                            ? 'text-rose-700'
                            : 'text-[#9A6408]'
                        }`}
                      >
                        {req.status === 'approved'
                          ? 'DISETUJUI'
                          : req.status === 'rejected'
                          ? 'DITOLAK'
                          : 'MENUNGGU KONFIRMASI'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>Jalur {req.targetTrack.toUpperCase()}</span>
                      <span aria-hidden="true">·</span>
                      <span>{req.paymentMethod}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">Rp67.000</span>
                      <span aria-hidden="true">·</span>
                      <span>{formatDateId(req.createdAt)}</span>
                    </div>
                    <p className="text-sm font-bold text-[#241811]">
                      {req.fullName} · <span className="font-normal text-[#55463B]">{req.userEmail}</span>
                    </p>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#55463B]">
                      <span className="font-mono">WhatsApp: {req.whatsapp}</span>
                      {req.scalevOrderId && (
                        <span className="font-mono font-bold text-[#3A261B]">
                          ID Pesanan Scalev: {req.scalevOrderId}
                        </span>
                      )}
                    </div>
                    {req.adminNote && <p className="text-xs text-[#6B5A4D]">Catatan: {req.adminNote}</p>}
                  </div>

                  {req.status === 'pending' && (
                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        disabled={busyId === req.id}
                        onClick={() => handleRequestAction(req, 'approved')}
                        className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-[#241811] bg-[#E0A73A] hover:bg-[#EBB64E] disabled:opacity-50 rounded-lg"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Setujui 1 Tahun (365 Hr)</span>
                      </button>
                      <button
                        type="button"
                        disabled={busyId === req.id}
                        onClick={() => handleRequestAction(req, 'rejected')}
                        className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-rose-800 bg-rose-50 hover:bg-rose-100 border border-rose-200 disabled:opacity-50 rounded-lg"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        <span>Tolak</span>
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* TAB 2: REGISTERED GOOGLE USERS */}
      {activeTab === 'users' && (
        <section className="bg-white border border-[#DDD5C7] rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#6B5A4D] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={userSearch}
                onChange={(e) => setUserSearch(e.target.value)}
                placeholder="Cari nama, email Google, atau WhatsApp..."
                className="w-full min-h-[42px] pl-10 pr-3.5 py-2 text-sm text-[#241811] bg-[#FAF8F4] border border-[#D8CEBC] rounded-xl focus:outline-none focus:border-[#3A261B]"
              />
            </div>

            <div className="inline-flex p-1 bg-[#EFEAE0] border border-[#DDD5C7] rounded-xl text-xs">
              {(
                [
                  { id: 'all', label: 'Semua' },
                  { id: 'paid', label: 'Berbayar' },
                  { id: 'free', label: 'Gratis' },
                  { id: 'revoked', label: 'Dicabut' },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setUserTierFilter(f.id)}
                  className={`min-h-[36px] px-3 py-1 rounded-lg font-semibold ${
                    userTierFilter === f.id ? 'bg-[#3A261B] text-white' : 'text-[#59493D] hover:text-[#241811]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {filteredUsers.length === 0 ? (
            <div className="p-8 text-center bg-[#FAF8F4] border border-[#E5DEC9] rounded-xl text-sm text-[#6B5A4D]">
              Tidak ada akun Google yang cocok dengan pencarian Anda.
            </div>
          ) : (
            <div className="overflow-x-auto border border-[#DDD5C7] rounded-xl">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-[#F6F3EC] border-b border-[#DDD5C7] text-[#59493D]">
                  <tr>
                    <th className="py-3 px-4 font-semibold">Pengguna Google</th>
                    <th className="py-3 px-4 font-semibold">Jalur</th>
                    <th className="py-3 px-4 font-semibold">Status Lisensi</th>
                    <th className="py-3 px-4 font-semibold">Berlaku Hingga</th>
                    <th className="py-3 px-4 font-semibold text-right">Kontrol Lisensi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE3D5] tabular-nums">
                  {filteredUsers.map((u) => {
                    const isExpired =
                      u.licenseTier === 'paid' &&
                      u.licenseExpiresAt !== null &&
                      u.licenseExpiresAt.getTime() <= Date.now();
                    const isUserAdmin =
                      u.email.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL || adminUidSet.has(u.uid);

                    return (
                      <tr key={u.uid} className="hover:bg-[#FAF8F4]">
                        <td className="py-3 px-4 align-top">
                          <div className="font-bold text-[#241811] flex items-center gap-2">
                            <span>{u.displayName}</span>
                            {isUserAdmin && (
                              <span className="text-[11px] font-semibold text-[#9A6408]">· Admin</span>
                            )}
                          </div>
                          <div className="text-xs text-[#55463B]">{u.email}</div>
                          {u.whatsapp && <div className="text-[11px] text-[#6B5A4D] font-mono">WA: {u.whatsapp}</div>}
                          {u.licenseNote && <div className="text-[11px] text-[#6B5A4D] mt-0.5">{u.licenseNote}</div>}
                        </td>
                        <td className="py-3 px-4 align-top font-semibold text-[#3A261B]">
                          {u.targetTrack.toUpperCase()}
                        </td>
                        <td className="py-3 px-4 align-top">
                          {u.licenseStatus === 'revoked' ? (
                            <span className="font-bold text-rose-700">Dicabut</span>
                          ) : u.licenseTier === 'paid' && !isExpired ? (
                            <span className="font-bold text-emerald-700">Berbayar Aktif</span>
                          ) : u.licenseTier === 'paid' && isExpired ? (
                            <span className="font-bold text-amber-700">Kadaluarsa</span>
                          ) : (
                            <span className="font-semibold text-[#6B5A4D]">Gratis</span>
                          )}
                        </td>
                        <td className="py-3 px-4 align-top font-mono text-xs text-[#59493D]">
                          {u.licenseTier === 'paid' ? formatDateId(u.licenseExpiresAt) : '—'}
                        </td>
                        <td className="py-3 px-4 align-top text-right">
                          {editingUserUid === u.uid ? (
                            <div className="inline-flex flex-col gap-2 text-left bg-[#F8F6F1] border border-[#DDD5C7] rounded-xl p-3 min-w-[240px]">
                              <div className="flex items-center gap-2">
                                <label className="text-[11px] font-semibold text-[#241811] whitespace-nowrap">
                                  Durasi (hari):
                                </label>
                                <input
                                  type="number"
                                  min={1}
                                  max={3650}
                                  value={editUserDays}
                                  onChange={(e) => setEditUserDays(Number(e.target.value) || 365)}
                                  className="w-20 px-2 py-1 text-xs border border-[#D8CEBC] rounded-lg bg-white font-mono"
                                />
                              </div>
                              <input
                                type="text"
                                value={editUserNote}
                                onChange={(e) => setEditUserNote(e.target.value)}
                                placeholder="Catatan lisensi..."
                                className="w-full px-2.5 py-1.5 text-xs border border-[#D8CEBC] rounded-lg bg-white"
                              />
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  disabled={busyId === u.uid}
                                  onClick={() =>
                                    handleQuickUpdateUser({
                                      user: u,
                                      tier: 'paid',
                                      status: 'active',
                                      days: editUserDays,
                                      note: editUserNote || `Lisensi ${editUserDays} hari oleh admin`,
                                    })
                                  }
                                  className="px-3 py-1.5 text-xs font-bold text-[#241811] bg-[#E0A73A] hover:bg-[#EBB64E] rounded-lg"
                                >
                                  Simpan Berbayar
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setEditingUserUid(null)}
                                  className="px-2.5 py-1.5 text-xs font-semibold text-[#55463B] hover:text-[#241811]"
                                >
                                  Batal
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div className="inline-flex flex-wrap items-center justify-end gap-1.5">
                              <button
                                type="button"
                                disabled={busyId === u.uid}
                                onClick={() =>
                                  handleQuickUpdateUser({
                                    user: u,
                                    tier: 'paid',
                                    status: 'active',
                                    days: 365,
                                    note: 'Lisensi 1 Tahun diaktifkan admin',
                                  })
                                }
                                className="min-h-[34px] px-2.5 py-1 text-xs font-bold text-[#241811] bg-[#E0A73A] hover:bg-[#EBB64E] rounded-lg whitespace-nowrap"
                              >
                                Aktifkan 1 Thn
                              </button>
                              <button
                                type="button"
                                disabled={busyId === u.uid}
                                onClick={() => {
                                  setEditingUserUid(u.uid);
                                  setEditUserDays(u.licenseDurationDays || 365);
                                  setEditUserNote(u.licenseNote || '');
                                }}
                                className="min-h-[34px] px-2.5 py-1 text-xs font-semibold text-[#3A261B] bg-[#F5F1E8] hover:bg-[#EAE3D5] border border-[#DDD5C7] rounded-lg whitespace-nowrap"
                              >
                                Atur Durasi
                              </button>
                              <button
                                type="button"
                                disabled={busyId === u.uid}
                                onClick={() =>
                                  handleQuickUpdateUser({
                                    user: u,
                                    tier: 'free',
                                    status: 'active',
                                    days: 0,
                                    note: 'Diatur ke Uji Coba Gratis oleh admin',
                                  })
                                }
                                className="min-h-[34px] px-2.5 py-1 text-xs font-semibold text-[#55463B] bg-[#FAF8F4] hover:bg-[#EFEAE0] border border-[#DDD5C7] rounded-lg whitespace-nowrap"
                              >
                                Set Gratis
                              </button>
                              <button
                                type="button"
                                disabled={busyId === u.uid}
                                onClick={() =>
                                  handleQuickUpdateUser({
                                    user: u,
                                    tier: u.licenseTier,
                                    status: u.licenseStatus === 'revoked' ? 'active' : 'revoked',
                                    days: u.licenseDurationDays,
                                    note:
                                      u.licenseStatus === 'revoked'
                                        ? 'Akses dipulihkan admin'
                                        : 'Akses lisensi dicabut admin',
                                  })
                                }
                                className="min-h-[34px] inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-rose-800 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-lg whitespace-nowrap"
                              >
                                <Ban className="w-3 h-3" />
                                <span>{u.licenseStatus === 'revoked' ? 'Pulihkan' : 'Cabut'}</span>
                              </button>
                              {u.email.toLowerCase() !== BOOTSTRAPPED_ADMIN_EMAIL && (
                                <button
                                  type="button"
                                  disabled={busyId === `role_${u.uid}`}
                                  onClick={() => handleToggleAdminRole(u)}
                                  className="min-h-[34px] inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-[#3A261B] bg-[#EFEAE0] hover:bg-[#E2D9C8] rounded-lg whitespace-nowrap"
                                >
                                  <UserCheck className="w-3 h-3" />
                                  <span>{adminUidSet.has(u.uid) ? 'Hapus Admin' : 'Jadikan Admin'}</span>
                                </button>
                              )}
                            </div>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      {/* TAB 3: EMAIL GRANTS & ADMIN ROLES */}
      {activeTab === 'grants' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Pre-assign License by Google Email */}
          <section className="lg:col-span-7 bg-white border border-[#DDD5C7] rounded-2xl p-5 sm:p-6 space-y-5">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#3A261B] text-[#F2C363] flex items-center justify-center shrink-0">
                <MailPlus className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-[#241811]">Atur Lisensi Berdasarkan Email Google</h2>
                <p className="text-xs text-[#6B5A4D]">
                  Berikan lisensi ke email Google pembeli meskipun mereka belum login—lisensi otomatis aktif saat mereka masuk.
                </p>
              </div>
            </div>

            <form onSubmit={handleCreateEmailGrant} className="space-y-4 p-4 bg-[#F8F6F1] border border-[#E5DEC9] rounded-xl">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label htmlFor="grant-email" className="block text-xs font-semibold text-[#241811]">
                    Email Google Peserta
                  </label>
                  <input
                    id="grant-email"
                    type="email"
                    value={grantEmail}
                    onChange={(e) => setGrantEmail(e.target.value)}
                    placeholder="peserta@gmail.com"
                    className="w-full min-h-[42px] px-3 py-2 text-sm bg-white border border-[#D8CEBC] rounded-lg focus:outline-none focus:border-[#3A261B]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label htmlFor="grant-tier" className="block text-xs font-semibold text-[#241811]">
                      Paket
                    </label>
                    <select
                      id="grant-tier"
                      value={grantTier}
                      onChange={(e) => setGrantTier(e.target.value as LicenseTier)}
                      className="w-full min-h-[42px] px-2.5 py-2 text-sm bg-white border border-[#D8CEBC] rounded-lg focus:outline-none focus:border-[#3A261B]"
                    >
                      <option value="paid">Berbayar</option>
                      <option value="free">Gratis</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="grant-days" className="block text-xs font-semibold text-[#241811]">
                      Durasi (Hari)
                    </label>
                    <input
                      id="grant-days"
                      type="number"
                      min={0}
                      max={3650}
                      disabled={grantTier === 'free'}
                      value={grantTier === 'free' ? 0 : grantDays}
                      onChange={(e) => setGrantDays(Number(e.target.value) || 365)}
                      className="w-full min-h-[42px] px-2.5 py-2 text-sm bg-white border border-[#D8CEBC] rounded-lg font-mono disabled:opacity-50"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="grant-note" className="block text-xs font-semibold text-[#241811]">
                  Catatan Admin (Opsional)
                </label>
                <input
                  id="grant-note"
                  type="text"
                  value={grantNote}
                  onChange={(e) => setGrantNote(e.target.value)}
                  placeholder="Contoh: Transfer BCA Rp67.000 terverifikasi"
                  className="w-full min-h-[42px] px-3 py-2 text-sm bg-white border border-[#D8CEBC] rounded-lg focus:outline-none focus:border-[#3A261B]"
                />
              </div>

              {grantError && <p className="text-xs font-semibold text-rose-700">{grantError}</p>}

              <button
                type="submit"
                disabled={busyId === 'grant_form'}
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-bold text-[#241811] bg-[#E0A73A] hover:bg-[#EBB64E] disabled:opacity-50 rounded-xl"
              >
                <Check className="w-4 h-4" />
                <span>Simpan Lisensi Email</span>
              </button>
            </form>

            <div className="space-y-2.5">
              <h3 className="text-sm font-bold text-[#241811]">Daftar Lisensi Email Aktif &amp; Dicabut ({grants.length})</h3>
              {grants.length === 0 ? (
                <p className="text-xs text-[#6B5A4D] py-4">Belum ada lisensi berbasis email yang dibuat admin.</p>
              ) : (
                <div className="divide-y divide-[#EAE3D5] border border-[#DDD5C7] rounded-xl overflow-hidden">
                  {grants.map((g) => (
                    <div key={g.id} className="p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
                      <div className="space-y-0.5">
                        <p className="font-bold text-[#241811]">{g.email}</p>
                        <p className="text-[#55463B] tabular-nums">
                          {g.tier === 'paid' ? `Berbayar (${g.durationDays} hr · s/d ${formatDateId(g.expiresAt)})` : 'Gratis'}{' '}
                          ·{' '}
                          <strong className={g.status === 'active' ? 'text-emerald-700' : 'text-rose-700'}>
                            {g.status === 'active' ? 'Aktif' : 'Dicabut'}
                          </strong>
                        </p>
                        {g.note && <p className="text-[#6B5A4D]">{g.note}</p>}
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          disabled={busyId === g.id}
                          onClick={() => handleToggleGrantStatus(g)}
                          className="min-h-[34px] px-3 py-1 font-semibold text-[#3A261B] bg-[#F5F1E8] hover:bg-[#EAE3D5] border border-[#DDD5C7] rounded-lg"
                        >
                          {g.status === 'active' ? 'Cabut' : 'Aktifkan'}
                        </button>
                        <button
                          type="button"
                          disabled={busyId === g.id}
                          onClick={() => handleDeleteGrant(g)}
                          aria-label={`Hapus lisensi ${g.email}`}
                          className="min-h-[34px] min-w-[34px] inline-flex items-center justify-center text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-lg"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* Admin Registry */}
          <section className="lg:col-span-5 bg-white border border-[#DDD5C7] rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#3A261B] text-[#F2C363] flex items-center justify-center shrink-0">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-[#241811]">Daftar Administrator</h2>
                <p className="text-xs text-[#6B5A4D]">
                  Admin dapat melihat seluruh akun Google, menyetujui aktivasi Rp67.000, serta mencabut atau memperpanjang lisensi.
                </p>
              </div>
            </div>

            <div className="divide-y divide-[#EAE3D5] border border-[#DDD5C7] rounded-xl overflow-hidden text-xs">
              <div className="p-3.5 bg-[#FAF4E8] flex items-center justify-between gap-2">
                <div>
                  <p className="font-bold text-[#241811]">{BOOTSTRAPPED_ADMIN_EMAIL}</p>
                  <p className="text-[#9A6408] font-semibold">Admin Utama (Permanen)</p>
                </div>
              </div>
              {admins
                .filter((a) => a.email.toLowerCase() !== BOOTSTRAPPED_ADMIN_EMAIL)
                .map((a) => (
                  <div key={a.uid} className="p-3.5 flex items-center justify-between gap-2">
                    <div>
                      <p className="font-bold text-[#241811]">{a.email}</p>
                      <p className="text-[#6B5A4D]">Ditambahkan oleh {a.grantedBy}</p>
                    </div>
                    <button
                      type="button"
                      disabled={busyId === `role_${a.uid}`}
                      onClick={() => handleRevokeAdminById(a.uid, a.email)}
                      className="min-h-[34px] px-2.5 py-1 font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-lg disabled:opacity-50"
                    >
                      Hapus
                    </button>
                  </div>
                ))}
            </div>
            <p className="text-xs text-[#6B5A4D]">
              Untuk mengangkat akun Google lain menjadi Admin, buka tab <strong>Daftar Akun Google</strong> dan klik{' '}
              <strong>Jadikan Admin</strong>.
            </p>
          </section>
        </div>
      )}

      {/* TAB 4: SCALEV CHECKOUT & CONTACT PERSON SETTINGS */}
      {activeTab === 'scalev' && (() => {
        const previewWaUrl = buildWhatsappUrl(
          scalevSettings.adminWhatsapp,
          'Halo Admin Win Seleksi, saya ingin konfirmasi pembayaran Paket 1 Tahun.'
        );
        const previewTgUrl = buildTelegramUrl(scalevSettings.adminTelegram);

        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <section className="lg:col-span-7 bg-white border border-[#DDD5C7] rounded-2xl p-5 sm:p-6 space-y-5">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#3A261B] text-[#F2C363] flex items-center justify-center shrink-0">
                  <CreditCard className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-[#241811]">Pembayaran Scalev &amp; Kontak Admin</h2>
                  <p className="text-xs text-[#6B5A4D]">
                    Atur link checkout Scalev serta kontak WhatsApp &amp; Telegram yang tampil di aplikasi agar peserta mudah mengirim konfirmasi dan bertanya.
                  </p>
                </div>
              </div>

              <form onSubmit={handleSaveScalevSettings} className="space-y-4">
                <div className="space-y-1">
                  <label htmlFor="scalev-checkout-url" className="block text-xs font-semibold text-[#241811]">
                    Link Halaman Checkout Scalev (URL)
                  </label>
                  <input
                    id="scalev-checkout-url"
                    type="url"
                    value={scalevUrl}
                    onChange={(e) => setScalevUrl(e.target.value)}
                    placeholder="https://tokoanda.scalev.id/win-seleksi-1tahun"
                    className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-[#FAF8F4] border border-[#D8CEBC] rounded-xl focus:outline-none focus:border-[#3A261B]"
                  />
                  <p className="text-[11px] text-[#6B5A4D]">
                    Kosongkan sementara jika ingin menyembunyikan tombol checkout Scalev. Jika diisi, wajib diawali{' '}
                    <span className="font-mono">https://</span>.
                  </p>
                </div>

                <div className="space-y-1">
                  <label htmlFor="scalev-product-name" className="block text-xs font-semibold text-[#241811]">
                    Nama Produk / Paket di Scalev
                  </label>
                  <input
                    id="scalev-product-name"
                    type="text"
                    maxLength={120}
                    value={scalevProductName}
                    onChange={(e) => setScalevProductName(e.target.value)}
                    placeholder="Paket Win Seleksi 1 Tahun (CPNS, Polri & TNI)"
                    className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-[#FAF8F4] border border-[#D8CEBC] rounded-xl focus:outline-none focus:border-[#3A261B]"
                  />
                </div>

                <div className="pt-2 border-t border-[#EAE3D5] space-y-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#9A6408]">
                    Contact Person Admin (Tampil di Aplikasi &amp; Modal Pembayaran)
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label htmlFor="scalev-admin-wa" className="block text-xs font-semibold text-[#241811]">
                        WhatsApp Admin (Nomor / Link wa.me)
                      </label>
                      <input
                        id="scalev-admin-wa"
                        type="text"
                        maxLength={150}
                        value={scalevAdminWa}
                        onChange={(e) => setScalevAdminWa(e.target.value)}
                        placeholder="0812xxxxxxxx atau https://wa.me/62812..."
                        className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-[#FAF8F4] border border-[#D8CEBC] rounded-xl focus:outline-none focus:border-[#3A261B] font-mono"
                      />
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="scalev-admin-tg" className="block text-xs font-semibold text-[#241811]">
                        Telegram Admin (@username / Link t.me)
                      </label>
                      <input
                        id="scalev-admin-tg"
                        type="text"
                        maxLength={150}
                        value={scalevAdminTelegram}
                        onChange={(e) => setScalevAdminTelegram(e.target.value)}
                        placeholder="@adminwinseleksi atau https://t.me/..."
                        className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-[#FAF8F4] border border-[#D8CEBC] rounded-xl focus:outline-none focus:border-[#3A261B] font-mono"
                      />
                    </div>
                  </div>
                  <p className="text-[11px] text-[#6B5A4D]">
                    Kosongkan salah satu jika tidak digunakan. Nomor WA berawalan <span className="font-mono">08...</span> akan otomatis diubah ke link <span className="font-mono">https://wa.me/628...</span>.
                  </p>
                </div>

                <div className="space-y-1">
                  <label htmlFor="scalev-checkout-note" className="block text-xs font-semibold text-[#241811]">
                    Catatan Instruksi Checkout untuk Peserta
                  </label>
                  <textarea
                    id="scalev-checkout-note"
                    rows={3}
                    maxLength={300}
                    value={scalevCheckoutNote}
                    onChange={(e) => setScalevCheckoutNote(e.target.value)}
                    placeholder="Wajib gunakan email Akun Google yang sama saat mengisi formulir checkout Scalev, lalu kembali ke halaman ini untuk mengirim konfirmasi."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F4] border border-[#D8CEBC] rounded-xl focus:outline-none focus:border-[#3A261B]"
                  />
                </div>

                {scalevError && <p className="text-xs font-semibold text-rose-700">{scalevError}</p>}

                <button
                  type="submit"
                  disabled={busyId === 'scalev_form'}
                  className="min-h-[46px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-[#241811] bg-[#E0A73A] hover:bg-[#EBB64E] disabled:opacity-50 rounded-xl"
                >
                  <Check className="w-4 h-4" />
                  <span>{busyId === 'scalev_form' ? 'Menyimpan...' : 'Simpan Pengaturan & Kontak'}</span>
                </button>
              </form>
            </section>

            <section className="lg:col-span-5 bg-white border border-[#DDD5C7] rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9A6408]">
                  Status Integrasi &amp; Kontak
                </p>
                <h3 className="text-lg font-bold text-[#241811]">
                  {scalevSettings.checkoutUrl.trim() ? 'Link Scalev Aktif' : 'Link Scalev Belum Diatur'}
                </h3>
                <p className="text-xs text-[#6B5A4D]">
                  {scalevSettings.checkoutUrl.trim()
                    ? 'Peserta melihat tombol checkout Scalev serta tombol kontak admin yang sudah diisi.'
                    : 'Isi Link Halaman Checkout Scalev di sebelah kiri agar tombol pembayaran Scalev muncul bagi peserta.'}
                </p>
              </div>

              {scalevSettings.checkoutUrl.trim() && (
                <div className="p-4 bg-[#FAF4E8] border border-[#E6D5B1] rounded-xl space-y-2.5">
                  <p className="text-xs font-semibold text-[#241811]">{scalevSettings.productName}</p>
                  <p className="text-xs font-mono text-[#55463B] break-all">{scalevSettings.checkoutUrl}</p>
                  <a
                    href={scalevSettings.checkoutUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-white bg-[#3A261B] hover:bg-[#4F3527] rounded-lg"
                  >
                    <span>Uji Buka Link Checkout Scalev</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#F2C363]" />
                  </a>
                </div>
              )}

              {(previewWaUrl || previewTgUrl) && (
                <div className="p-4 bg-[#F8F6F1] border border-[#E5DEC9] rounded-xl space-y-2.5">
                  <p className="text-xs font-bold text-[#241811]">Pratinjau Tombol Contact Person</p>
                  <div className="flex flex-wrap gap-2">
                    {previewWaUrl && (
                      <a
                        href={previewWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>Tes WhatsApp</span>
                      </a>
                    )}
                    {previewTgUrl && (
                      <a
                        href={previewTgUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-white bg-sky-700 hover:bg-sky-800 rounded-lg"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Tes Telegram</span>
                      </a>
                    )}
                  </div>
                </div>
              )}

              <div className="p-4 bg-[#F8F6F1] border border-[#E5DEC9] rounded-xl space-y-2 text-xs text-[#55463B]">
                <p className="font-bold text-[#241811]">Alur Verifikasi Pesanan Scalev</p>
                <ol className="list-decimal list-inside space-y-1.5 leading-relaxed">
                  <li>Peserta menyalin email Google-nya lalu membuka Link Checkout Scalev untuk membayar Rp67.000.</li>
                  <li>Setelah bayar, peserta <strong>wajib kembali ke jendela aplikasi</strong> dan klik <strong>Kirim Konfirmasi Pemesanan</strong> (atau hubungi WA / Telegram admin).</li>
                  <li>Admin memeriksa pesanan lalu menyetujui di tab <strong>Permintaan Aktivasi</strong> — atau mengaktifkan manual di tab <strong>Lisensi Email &amp; Admin</strong>.</li>
                </ol>
                {scalevSettings.updatedBy && (
                  <p className="pt-2 border-t border-[#E5DEC9] text-[11px] text-[#6B5A4D]">
                    Terakhir diperbarui oleh <strong>{scalevSettings.updatedBy}</strong> ({formatDateId(scalevSettings.updatedAt)})
                  </p>
                )}
              </div>
            </section>
          </div>
        );
      })()}
    </main>
  );
}
