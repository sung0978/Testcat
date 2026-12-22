import { LicenseGrantRecord, ScalevSettingsRecord, UserAccountRecord } from '../types/exam';

export const DEFAULT_SCALEV_SETTINGS: ScalevSettingsRecord = {
  id: 'scalev',
  checkoutUrl: '',
  productName: 'Paket Win Seleksi 1 Tahun (CPNS, Polri & TNI)',
  adminWhatsapp: '',
  adminTelegram: '',
  checkoutNote:
    'Wajib gunakan email Akun Google yang sama saat mengisi formulir checkout Scalev, lalu kembali ke halaman ini untuk mengirim konfirmasi.',
  updatedBy: '',
  updatedAt: null,
};

export function buildWhatsappUrl(rawValue: string, message?: string): string {
  const trimmed = rawValue.trim();
  if (!trimmed) return '';

  const textQuery = message ? `text=${encodeURIComponent(message)}` : '';

  if (/^https?:\/\//i.test(trimmed)) {
    try {
      const parsed = new URL(trimmed);
      const host = parsed.hostname.toLowerCase();
      if (host !== 'wa.me' && host !== 'api.whatsapp.com' && host !== 'web.whatsapp.com') {
        return '';
      }
      if (textQuery && !parsed.searchParams.has('text')) {
        parsed.searchParams.set('text', message ?? '');
      }
      return parsed.toString();
    } catch {
      return '';
    }
  }

  let digits = trimmed.replace(/\D/g, '');
  if (!digits || digits.length < 9 || digits.length > 16) return '';
  if (digits.startsWith('0')) {
    digits = `62${digits.slice(1)}`;
  } else if (digits.startsWith('8')) {
    digits = `62${digits}`;
  }
  return `https://wa.me/${digits}${textQuery ? `?${textQuery}` : ''}`;
}

export function buildTelegramUrl(rawValue: string): string {
  const trimmed = rawValue.trim();
  if (!trimmed) return '';

  if (/^https?:\/\//i.test(trimmed)) {
    try {
      const parsed = new URL(trimmed);
      const host = parsed.hostname.toLowerCase();
      if (host !== 't.me' && host !== 'telegram.me') {
        return '';
      }
      return parsed.toString();
    } catch {
      return '';
    }
  }

  const handle = trimmed.replace(/^@+/, '').replace(/[^a-zA-Z0-9_]/g, '');
  if (handle.length < 3 || handle.length > 64) return '';
  return `https://t.me/${handle}`;
}

export function buildSafeExternalUrl(rawValue: string): string {
  const trimmed = rawValue.trim();
  if (!trimmed || !/^https?:\/\//i.test(trimmed)) return '';
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return '';
    return parsed.toString();
  } catch {
    return '';
  }
}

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
