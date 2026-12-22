import { signInWithPopup, signOut, type User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  writeBatch,
  type DocumentData,
} from 'firebase/firestore';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../firebase';
import {
  DEFAULT_SCALEV_SETTINGS,
  isLicenseActiveAndPaid,
} from '../utils/licenseEntitlement';
import {
  AdminRoleRecord,
  ExamTrack,
  LicenseGrantRecord,
  LicenseRequestRecord,
  LicenseRequestStatus,
  LicenseStatus,
  LicenseTier,
  PaymentMethod,
  ScalevSettingsRecord,
  UserAccountRecord,
} from '../types/exam';

export { DEFAULT_SCALEV_SETTINGS, isLicenseActiveAndPaid };

export const BOOTSTRAPPED_ADMIN_EMAIL = 'sungdigit@gmail.com';
const SAFE_ID_REGEX = /^[a-zA-Z0-9_-]+$/;

function sanitizeString(value: string, maxLen: number): string {
  return value.trim().slice(0, maxLen);
}

function toSafeId(raw: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 120);
  if (cleaned && SAFE_ID_REGEX.test(cleaned)) return cleaned;
  return `id_${Date.now()}`;
}

function toDateOrNull(val: unknown): Date | null {
  if (!val) return null;
  if (val instanceof Timestamp) return val.toDate();
  if (val instanceof Date) return val;
  if (typeof val === 'object' && val !== null && 'toDate' in val && typeof (val as { toDate: () => Date }).toDate === 'function') {
    return (val as { toDate: () => Date }).toDate();
  }
  return null;
}

function mapUserDoc(data: DocumentData, id: string): UserAccountRecord {
  return {
    uid: typeof data.uid === 'string' ? data.uid : id,
    email: typeof data.email === 'string' ? data.email : '',
    displayName: typeof data.displayName === 'string' ? data.displayName : 'Peserta',
    photoURL: typeof data.photoURL === 'string' ? data.photoURL : '',
    whatsapp: typeof data.whatsapp === 'string' ? data.whatsapp : '',
    targetTrack: data.targetTrack === 'polri' || data.targetTrack === 'tni' ? data.targetTrack : 'cpns',
    licenseTier: data.licenseTier === 'paid' ? 'paid' : 'free',
    licenseStatus: data.licenseStatus === 'revoked' ? 'revoked' : 'active',
    licenseDurationDays: typeof data.licenseDurationDays === 'number' ? data.licenseDurationDays : 0,
    licenseExpiresAt: toDateOrNull(data.licenseExpiresAt),
    licenseNote: typeof data.licenseNote === 'string' ? data.licenseNote : '',
    updatedBy: typeof data.updatedBy === 'string' ? data.updatedBy : '',
    createdAt: toDateOrNull(data.createdAt),
    updatedAt: toDateOrNull(data.updatedAt),
  };
}

function mapRequestDoc(data: DocumentData, id: string): LicenseRequestRecord {
  const method: PaymentMethod =
    data.paymentMethod === 'Scalev' ||
    data.paymentMethod === 'Virtual Account' ||
    data.paymentMethod === 'E-Wallet'
      ? data.paymentMethod
      : 'QRIS';
  return {
    id: typeof data.id === 'string' ? data.id : id,
    userId: typeof data.userId === 'string' ? data.userId : '',
    userEmail: typeof data.userEmail === 'string' ? data.userEmail : '',
    fullName: typeof data.fullName === 'string' ? data.fullName : '',
    whatsapp: typeof data.whatsapp === 'string' ? data.whatsapp : '',
    targetTrack: data.targetTrack === 'polri' || data.targetTrack === 'tni' ? data.targetTrack : 'cpns',
    paymentMethod: method,
    scalevOrderId: typeof data.scalevOrderId === 'string' ? data.scalevOrderId : '',
    amountIdr: typeof data.amountIdr === 'number' ? data.amountIdr : 67000,
    status: data.status === 'approved' || data.status === 'rejected' ? data.status : 'pending',
    adminNote: typeof data.adminNote === 'string' ? data.adminNote : '',
    createdAt: toDateOrNull(data.createdAt),
    updatedAt: toDateOrNull(data.updatedAt),
  };
}

function mapScalevSettingsDoc(data: DocumentData): ScalevSettingsRecord {
  return {
    id: 'scalev',
    checkoutUrl: typeof data.checkoutUrl === 'string' ? data.checkoutUrl : '',
    productName:
      typeof data.productName === 'string' && data.productName.trim()
        ? data.productName
        : DEFAULT_SCALEV_SETTINGS.productName,
    adminWhatsapp: typeof data.adminWhatsapp === 'string' ? data.adminWhatsapp : '',
    adminTelegram: typeof data.adminTelegram === 'string' ? data.adminTelegram : '',
    checkoutNote:
      typeof data.checkoutNote === 'string' ? data.checkoutNote : DEFAULT_SCALEV_SETTINGS.checkoutNote,
    updatedBy: typeof data.updatedBy === 'string' ? data.updatedBy : '',
    updatedAt: toDateOrNull(data.updatedAt),
  };
}

function mapGrantDoc(data: DocumentData, id: string): LicenseGrantRecord {
  return {
    id: typeof data.id === 'string' ? data.id : id,
    email: typeof data.email === 'string' ? data.email : '',
    tier: data.tier === 'paid' ? 'paid' : 'free',
    status: data.status === 'revoked' ? 'revoked' : 'active',
    durationDays: typeof data.durationDays === 'number' ? data.durationDays : 0,
    expiresAt: toDateOrNull(data.expiresAt),
    note: typeof data.note === 'string' ? data.note : '',
    grantedBy: typeof data.grantedBy === 'string' ? data.grantedBy : '',
    createdAt: toDateOrNull(data.createdAt),
    updatedAt: toDateOrNull(data.updatedAt),
  };
}

export async function signInWithGoogle(): Promise<User> {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
}

export async function signOutGoogle(): Promise<void> {
  await signOut(auth);
}

export async function checkIsAdmin(user: User): Promise<boolean> {
  const emailLower = (user.email ?? '').trim().toLowerCase();
  if (user.emailVerified && emailLower === BOOTSTRAPPED_ADMIN_EMAIL) {
    return true;
  }
  const path = `admins/${user.uid}`;
  try {
    const snap = await getDoc(doc(db, 'admins', user.uid));
    return snap.exists();
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function ensureUserAccount(user: User, defaultTrack: ExamTrack): Promise<UserAccountRecord> {
  const emailLower = sanitizeString((user.email ?? '').toLowerCase(), 150);
  const displayName = sanitizeString(user.displayName || emailLower.split('@')[0] || 'Peserta Win Seleksi', 100);
  const photoURL = sanitizeString(user.photoURL ?? '', 500);
  const userRef = doc(db, 'users', user.uid);
  const path = `users/${user.uid}`;

  let existingSnap;
  try {
    existingSnap = await getDoc(userRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }

  if (existingSnap.exists()) {
    return mapUserDoc(existingSnap.data(), existingSnap.id);
  }

  const payload = {
    uid: user.uid,
    email: emailLower,
    displayName,
    photoURL,
    whatsapp: '',
    targetTrack: defaultTrack,
    licenseTier: 'free',
    licenseStatus: 'active',
    licenseDurationDays: 0,
    licenseExpiresAt: null,
    licenseNote: '',
    updatedBy: emailLower,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(userRef, payload);
    const createdSnap = await getDoc(userRef);
    return createdSnap.exists()
      ? mapUserDoc(createdSnap.data(), createdSnap.id)
      : {
          uid: user.uid,
          email: emailLower,
          displayName,
          photoURL,
          whatsapp: '',
          targetTrack: defaultTrack,
          licenseTier: 'free',
          licenseStatus: 'active',
          licenseDurationDays: 0,
          licenseExpiresAt: null,
          licenseNote: '',
          updatedBy: emailLower,
          createdAt: new Date(),
          updatedAt: new Date(),
        };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateUserTrackPreference(user: User, targetTrack: ExamTrack): Promise<void> {
  const path = `users/${user.uid}`;
  const emailLower = sanitizeString((user.email ?? '').toLowerCase(), 150);
  try {
    const userRef = doc(db, 'users', user.uid);
    const snap = await getDoc(userRef);
    if (!snap.exists()) return;
    await updateDoc(userRef, {
      targetTrack,
      updatedBy: emailLower || user.uid,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export function subscribeUserAccountAndGrants(
  user: User,
  onAccount: (account: UserAccountRecord | null) => void,
  onGrants: (grants: LicenseGrantRecord[]) => void,
  onRequests: (requests: LicenseRequestRecord[]) => void,
  onRuntimeError: (err: Error) => void
): () => void {
  const emailLower = sanitizeString((user.email ?? '').toLowerCase(), 150);

  const unsubUser = onSnapshot(
    doc(db, 'users', user.uid),
    (snap) => {
      onAccount(snap.exists() ? mapUserDoc(snap.data(), snap.id) : null);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.GET, `users/${user.uid}`);
      } catch (wrapped) {
        onRuntimeError(wrapped as Error);
      }
    }
  );

  const grantsQuery = query(
    collection(db, 'licenseGrants'),
    where('email', '==', emailLower),
    limit(10)
  );
  const unsubGrants = onSnapshot(
    grantsQuery,
    (snap) => {
      onGrants(snap.docs.map((d) => mapGrantDoc(d.data(), d.id)));
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, 'licenseGrants');
      } catch (wrapped) {
        onRuntimeError(wrapped as Error);
      }
    }
  );

  const requestsQuery = query(
    collection(db, 'licenseRequests'),
    where('userId', '==', user.uid),
    limit(10)
  );
  const unsubRequests = onSnapshot(
    requestsQuery,
    (snap) => {
      const items = snap.docs
        .map((d) => mapRequestDoc(d.data(), d.id))
        .sort((a, b) => (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0));
      onRequests(items);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, 'licenseRequests');
      } catch (wrapped) {
        onRuntimeError(wrapped as Error);
      }
    }
  );

  return () => {
    unsubUser();
    unsubGrants();
    unsubRequests();
  };
}

export async function submitLicenseRequest(params: {
  user: User;
  fullName: string;
  whatsapp: string;
  targetTrack: ExamTrack;
  paymentMethod: PaymentMethod;
  scalevOrderId?: string;
}): Promise<void> {
  const { user, fullName, whatsapp, targetTrack, paymentMethod, scalevOrderId = '' } = params;
  const emailLower = sanitizeString((user.email ?? '').toLowerCase(), 150);
  const safeName = sanitizeString(fullName, 100);
  const safeWa = sanitizeString(whatsapp, 20);
  const safeOrderId = sanitizeString(scalevOrderId, 80);
  const requestId = toSafeId(`req_${user.uid.slice(0, 12)}_${Date.now()}`);
  const reqPath = `licenseRequests/${requestId}`;

  // Ensure the user profile document exists before batch-updating it
  // so brand-new accounts submitting immediately never fail with "No document to update".
  await ensureUserAccount(user, targetTrack);

  const batch = writeBatch(db);
  batch.set(doc(db, 'licenseRequests', requestId), {
    id: requestId,
    userId: user.uid,
    userEmail: emailLower,
    fullName: safeName,
    whatsapp: safeWa,
    targetTrack,
    paymentMethod,
    scalevOrderId: safeOrderId,
    amountIdr: 67000,
    status: 'pending',
    adminNote: '',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  batch.update(doc(db, 'users', user.uid), {
    displayName: safeName,
    whatsapp: safeWa,
    targetTrack,
    updatedBy: emailLower,
    updatedAt: serverTimestamp(),
  });

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, reqPath);
  }
}

/* ==================== ADMIN OPERATIONS ==================== */

export function adminSubscribeUsers(
  onUsers: (users: UserAccountRecord[]) => void,
  onRuntimeError: (err: Error) => void
): () => void {
  const q = query(collection(db, 'users'), limit(150));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs
        .map((d) => mapUserDoc(d.data(), d.id))
        .sort((a, b) => (b.updatedAt?.getTime() ?? 0) - (a.updatedAt?.getTime() ?? 0));
      onUsers(list);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, 'users');
      } catch (wrapped) {
        onRuntimeError(wrapped as Error);
      }
    }
  );
}

export function adminSubscribeRequests(
  onRequests: (requests: LicenseRequestRecord[]) => void,
  onRuntimeError: (err: Error) => void
): () => void {
  const q = query(collection(db, 'licenseRequests'), limit(150));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs
        .map((d) => mapRequestDoc(d.data(), d.id))
        .sort((a, b) => (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0));
      onRequests(list);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, 'licenseRequests');
      } catch (wrapped) {
        onRuntimeError(wrapped as Error);
      }
    }
  );
}

export function adminSubscribeGrants(
  onGrants: (grants: LicenseGrantRecord[]) => void,
  onRuntimeError: (err: Error) => void
): () => void {
  const q = query(collection(db, 'licenseGrants'), limit(150));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs
        .map((d) => mapGrantDoc(d.data(), d.id))
        .sort((a, b) => (b.updatedAt?.getTime() ?? 0) - (a.updatedAt?.getTime() ?? 0));
      onGrants(list);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, 'licenseGrants');
      } catch (wrapped) {
        onRuntimeError(wrapped as Error);
      }
    }
  );
}

export function adminSubscribeAdmins(
  onAdmins: (admins: AdminRoleRecord[]) => void,
  onRuntimeError: (err: Error) => void
): () => void {
  const q = query(collection(db, 'admins'), limit(50));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs.map((d) => {
        const data = d.data();
        return {
          uid: typeof data.uid === 'string' ? data.uid : d.id,
          email: typeof data.email === 'string' ? data.email : '',
          grantedBy: typeof data.grantedBy === 'string' ? data.grantedBy : '',
          createdAt: toDateOrNull(data.createdAt),
        };
      });
      onAdmins(list);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, 'admins');
      } catch (wrapped) {
        onRuntimeError(wrapped as Error);
      }
    }
  );
}

export async function adminUpdateUserLicense(params: {
  targetUid: string;
  targetEmail?: string;
  tier: LicenseTier;
  status: LicenseStatus;
  durationDays: number;
  note: string;
  adminEmail: string;
}): Promise<void> {
  const { targetUid, targetEmail, tier, status, durationDays, note, adminEmail } = params;
  const safeDays = Math.max(0, Math.min(3650, Math.round(durationDays)));
  const safeNote = sanitizeString(note, 300);
  const safeAdminEmail = sanitizeString(adminEmail.toLowerCase(), 150);
  const expiresAt =
    tier === 'paid' && status === 'active' && safeDays > 0
      ? Timestamp.fromDate(new Date(Date.now() + safeDays * 86400000))
      : null;

  const path = `users/${targetUid}`;
  try {
    let resolvedEmail = targetEmail ? sanitizeString(targetEmail.toLowerCase(), 150) : '';
    if (!resolvedEmail) {
      const userSnap = await getDoc(doc(db, 'users', targetUid));
      if (userSnap.exists()) {
        const rawEmail = userSnap.data().email;
        if (typeof rawEmail === 'string') {
          resolvedEmail = sanitizeString(rawEmail.toLowerCase(), 150);
        }
      }
    }

    const batch = writeBatch(db);
    batch.update(doc(db, 'users', targetUid), {
      licenseTier: tier,
      licenseStatus: status,
      licenseDurationDays: tier === 'paid' ? safeDays : 0,
      licenseExpiresAt: expiresAt,
      licenseNote: safeNote,
      updatedBy: safeAdminEmail,
      updatedAt: serverTimestamp(),
    });

    if (resolvedEmail) {
      const matchingGrants = await getDocs(
        query(collection(db, 'licenseGrants'), where('email', '==', resolvedEmail), limit(5))
      );
      matchingGrants.docs.forEach((grantDoc) => {
        batch.update(grantDoc.ref, {
          tier,
          status,
          durationDays: tier === 'paid' ? safeDays : 0,
          expiresAt,
          note: safeNote || (tier === 'free' ? 'Diatur ke Gratis via Daftar Akun' : 'Diperbarui via Daftar Akun'),
          grantedBy: safeAdminEmail,
          updatedAt: serverTimestamp(),
        });
      });
    }

    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function adminProcessLicenseRequest(params: {
  req: LicenseRequestRecord;
  decision: Extract<LicenseRequestStatus, 'approved' | 'rejected'>;
  adminNote: string;
  durationDays: number;
  adminEmail: string;
}): Promise<void> {
  const { req, decision, adminNote, durationDays, adminEmail } = params;
  const safeAdminEmail = sanitizeString(adminEmail.toLowerCase(), 150);
  const safeNote = sanitizeString(adminNote, 300);
  const safeDays = Math.max(1, Math.min(3650, Math.round(durationDays)));

  const batch = writeBatch(db);
  batch.update(doc(db, 'licenseRequests', req.id), {
    status: decision,
    adminNote: safeNote,
    updatedAt: serverTimestamp(),
  });

  if (decision === 'approved') {
    const expiresAt = Timestamp.fromDate(new Date(Date.now() + safeDays * 86400000));
    const orderTag = req.scalevOrderId ? ` · Order ${req.scalevOrderId}` : '';
    batch.update(doc(db, 'users', req.userId), {
      targetTrack: req.targetTrack,
      whatsapp: sanitizeString(req.whatsapp, 20),
      displayName: sanitizeString(req.fullName, 100),
      licenseTier: 'paid',
      licenseStatus: 'active',
      licenseDurationDays: safeDays,
      licenseExpiresAt: expiresAt,
      licenseNote: safeNote || `Disetujui (${req.paymentMethod}${orderTag} · Rp67.000)`,
      updatedBy: safeAdminEmail,
      updatedAt: serverTimestamp(),
    });
  }

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `licenseRequests/${req.id}`);
  }
}

export async function adminCreateOrUpdateEmailGrant(params: {
  email: string;
  tier: LicenseTier;
  status: LicenseStatus;
  durationDays: number;
  note: string;
  adminEmail: string;
}): Promise<void> {
  const emailLower = sanitizeString(params.email.toLowerCase(), 150);
  const safeDays = Math.max(0, Math.min(3650, Math.round(params.durationDays)));
  const grantId = toSafeId(`grant_${emailLower.replace(/[@.]/g, '_')}`);
  const expiresAt =
    params.tier === 'paid' && params.status === 'active' && safeDays > 0
      ? Timestamp.fromDate(new Date(Date.now() + safeDays * 86400000))
      : null;

  const path = `licenseGrants/${grantId}`;
  const grantRef = doc(db, 'licenseGrants', grantId);

  try {
    const existing = await getDoc(grantRef);
    if (existing.exists()) {
      await updateDoc(grantRef, {
        tier: params.tier,
        status: params.status,
        durationDays: params.tier === 'paid' ? safeDays : 0,
        expiresAt,
        note: sanitizeString(params.note, 300),
        grantedBy: sanitizeString(params.adminEmail.toLowerCase(), 150),
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(grantRef, {
        id: grantId,
        email: emailLower,
        tier: params.tier,
        status: params.status,
        durationDays: params.tier === 'paid' ? safeDays : 0,
        expiresAt,
        note: sanitizeString(params.note, 300),
        grantedBy: sanitizeString(params.adminEmail.toLowerCase(), 150),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }

    // Also sync matching signed-in user document if already registered
    const matchingUsers = await getDocs(
      query(collection(db, 'users'), where('email', '==', emailLower), limit(3))
    );
    if (!matchingUsers.empty) {
      const batch = writeBatch(db);
      matchingUsers.docs.forEach((userDoc) => {
        batch.update(userDoc.ref, {
          licenseTier: params.tier,
          licenseStatus: params.status,
          licenseDurationDays: params.tier === 'paid' ? safeDays : 0,
          licenseExpiresAt: expiresAt,
          licenseNote: sanitizeString(params.note, 300) || `Lisensi email diatur admin`,
          updatedBy: sanitizeString(params.adminEmail.toLowerCase(), 150),
          updatedAt: serverTimestamp(),
        });
      });
      await batch.commit();
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function adminDeleteEmailGrant(
  grantId: string,
  grantEmail?: string,
  adminEmail?: string
): Promise<void> {
  const path = `licenseGrants/${grantId}`;
  try {
    const batch = writeBatch(db);
    batch.delete(doc(db, 'licenseGrants', grantId));

    const emailLower = grantEmail ? sanitizeString(grantEmail.toLowerCase(), 150) : '';
    if (emailLower) {
      const matchingUsers = await getDocs(
        query(collection(db, 'users'), where('email', '==', emailLower), limit(3))
      );
      matchingUsers.docs.forEach((userDoc) => {
        batch.update(userDoc.ref, {
          licenseTier: 'free',
          licenseStatus: 'active',
          licenseDurationDays: 0,
          licenseExpiresAt: null,
          licenseNote: 'Lisensi email dihapus admin',
          updatedBy: sanitizeString((adminEmail || 'admin').toLowerCase(), 150),
          updatedAt: serverTimestamp(),
        });
      });
    }

    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function adminGrantAdminRole(params: {
  uid: string;
  email: string;
  grantedBy: string;
}): Promise<void> {
  const safeUid = sanitizeString(params.uid, 128);
  const path = `admins/${safeUid}`;
  try {
    await setDoc(doc(db, 'admins', safeUid), {
      uid: safeUid,
      email: sanitizeString(params.email.toLowerCase(), 150),
      grantedBy: sanitizeString(params.grantedBy.toLowerCase(), 150),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function adminRevokeAdminRole(uid: string): Promise<void> {
  const path = `admins/${uid}`;
  try {
    await deleteDoc(doc(db, 'admins', uid));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export function subscribeScalevSettings(
  onSettings: (settings: ScalevSettingsRecord) => void,
  onRuntimeError: (err: Error) => void
): () => void {
  const path = 'appSettings/scalev';
  return onSnapshot(
    doc(db, 'appSettings', 'scalev'),
    (snap) => {
      onSettings(snap.exists() ? mapScalevSettingsDoc(snap.data()) : DEFAULT_SCALEV_SETTINGS);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.GET, path);
      } catch (wrapped) {
        onRuntimeError(wrapped as Error);
      }
    }
  );
}

export async function adminSaveScalevSettings(params: {
  checkoutUrl: string;
  productName: string;
  adminWhatsapp: string;
  adminTelegram: string;
  checkoutNote: string;
  adminEmail: string;
}): Promise<void> {
  const path = 'appSettings/scalev';
  const payload = {
    id: 'scalev',
    checkoutUrl: sanitizeString(params.checkoutUrl, 500),
    productName: sanitizeString(params.productName || DEFAULT_SCALEV_SETTINGS.productName, 120),
    adminWhatsapp: sanitizeString(params.adminWhatsapp, 150),
    adminTelegram: sanitizeString(params.adminTelegram, 150),
    checkoutNote: sanitizeString(params.checkoutNote, 300),
    updatedBy: sanitizeString(params.adminEmail.toLowerCase(), 150),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'appSettings', 'scalev'), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}
