import { LicenseGrantRecord, ScalevSettingsRecord, UserAccountRecord } from '../types/exam';

export const DEFAULT_SCALEV_SETTINGS: ScalevSettingsRecord = {
  id: 'scalev',
  checkoutUrl: '',
  productName: 'Paket Win Seleksi 1 Tahun (CPNS, Polri & TNI)',
  adminWhatsapp: '',
  checkoutNote:
    'Wajib gunakan email Akun Google yang sama saat mengisi formulir checkout Scalev agar verifikasi lisensi berjalan cepat.',
  updatedBy: '',
  updatedAt: null,
};

function isValidFutureDate(value: Date | null): boolean {
  if (!value) return true;
  if (!(value instanceof Date)) return false;
  const ts = value.getTime();
  return !Number.isNaN(ts) && ts > Date.now();
}

export function isLicenseActiveAndPaid(
  account: UserAccountRecord | null,
  grants: LicenseGrantRecord[]
): { isPaid: boolean; expiresAt: Date | null; source: 'account' | 'grant' | 'free' } {
  if (account && account.licenseStatus === 'revoked') {
    return { isPaid: false, expiresAt: null, source: 'free' };
  }

  if (account && account.licenseTier === 'paid' && account.licenseStatus === 'active') {
    if (isValidFutureDate(account.licenseExpiresAt)) {
      return { isPaid: true, expiresAt: account.licenseExpiresAt, source: 'account' };
    }
  }

  const activePaidGrant = grants.find((g) => {
    if (g.tier !== 'paid' || g.status !== 'active') return false;
    return isValidFutureDate(g.expiresAt);
  });

  if (activePaidGrant) {
    return { isPaid: true, expiresAt: activePaidGrant.expiresAt, source: 'grant' };
  }

  return { isPaid: false, expiresAt: null, source: 'free' };
}
