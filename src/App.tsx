import type { User } from 'firebase/auth';
import { MessageCircle, Send } from 'lucide-react';
import { type ComponentType, lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import { LandingPage } from './components/LandingPage';
import type { AppView } from './components/Navbar';
import { OfflineIndicator } from './components/OfflineIndicator';
import type { PsikotesModule } from './components/PsikotesHub';
import { EXAM_PACKAGES } from './data/examCatalog';
import {
  ExamAttempt,
  ExamMode,
  ExamPackage,
  ExamPackageId,
  ExamTrack,
  LicenseGrantRecord,
  LicenseRequestRecord,
  PaymentMethod,
  ScalevSettingsRecord,
  SKDQuestion,
  UserAccountRecord,
} from './types/exam';
import {
  buildTelegramUrl,
  buildWhatsappUrl,
  DEFAULT_SCALEV_SETTINGS,
  isLicenseActiveAndPaid,
} from './utils/licenseEntitlement';
import {
  clearAllHistory,
  loadKecermatanHistory,
  loadKraepelinHistory,
  loadPersonalityHistory,
  loadSKDHistory,
  saveSKDAttempt,
} from './utils/storage';

function lazyWithRetry<T extends ComponentType<any>>(
  importer: () => Promise<{ default: T }>
) {
  return lazy(async () => {
    try {
      return await importer();
    } catch (err) {
      await new Promise((resolve) => setTimeout(resolve, 250));
      try {
        return await importer();
      } catch {
        throw err;
      }
    }
  });
}

const AdminLicensePanel = lazyWithRetry(() =>
  import('./components/AdminLicensePanel').then((m) => ({ default: m.AdminLicensePanel }))
);
const CatExamRunner = lazyWithRetry(() =>
  import('./components/CatExamRunner').then((m) => ({ default: m.CatExamRunner }))
);
const ExamReview = lazyWithRetry(() =>
  import('./components/ExamReview').then((m) => ({ default: m.ExamReview }))
);
const GoogleAuthGate = lazyWithRetry(() =>
  import('./components/GoogleAuthGate').then((m) => ({ default: m.GoogleAuthGate }))
);
const HistoryAnalytics = lazyWithRetry(() =>
  import('./components/HistoryAnalytics').then((m) => ({ default: m.HistoryAnalytics }))
);
const MembershipModal = lazyWithRetry(() =>
  import('./components/MembershipModal').then((m) => ({ default: m.MembershipModal }))
);
const Navbar = lazyWithRetry(() =>
  import('./components/Navbar').then((m) => ({ default: m.Navbar }))
);
const PsikotesHub = lazyWithRetry(() =>
  import('./components/PsikotesHub').then((m) => ({ default: m.PsikotesHub }))
);
const WorkspaceDashboard = lazyWithRetry(() =>
  import('./components/WorkspaceDashboard').then((m) => ({ default: m.WorkspaceDashboard }))
);

function AppSectionFallback() {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-12">
      <div className="bg-white border border-[#DDD5C7] rounded-2xl p-6 sm:p-8 space-y-4">
        <div className="h-4 w-36 bg-[#EAE3D5] rounded" />
        <div className="h-7 w-2/3 bg-[#EAE3D5] rounded" />
        <div className="h-24 w-full bg-[#F4F1EA] rounded-xl" />
      </div>
    </div>
  );
}

type AppSurface = 'landing' | 'app';

interface ActiveExamSession {
  examPackage: ExamPackage;
  questions: SKDQuestion[];
  mode: ExamMode;
  sessionKey: number;
}

function getFreeTrialPackageId(track: ExamTrack): ExamPackageId {
  if (track === 'polri') return 'free_trial_polri';
  if (track === 'tni') return 'free_trial_tni';
  return 'free_trial_cpns';
}

function getFullPackageId(track: ExamTrack): ExamPackageId {
  if (track === 'polri') return 'polri_pu';
  if (track === 'tni') return 'tni_wk';
  return 'skd_terpadu';
}

function viewForTrack(track: ExamTrack): AppView {
  if (track === 'polri') return 'polri_select';
  if (track === 'tni') return 'tni_select';
  return 'skd_select';
}

function isStandalonePwa(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const params = new URLSearchParams(window.location.search);
    return (
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true ||
      params.get('mode') === 'pwa'
    );
  } catch {
    return false;
  }
}

function parseHashRoute(): { surface: AppSurface; view?: AppView; track?: ExamTrack } {
  if (typeof window === 'undefined') return { surface: 'landing' };
  const hash = window.location.hash.toLowerCase();
  if (!hash.startsWith('#/app')) {
    if (isStandalonePwa()) {
      return { surface: 'app', view: 'skd_select', track: 'cpns' };
    }
    return { surface: 'landing' };
  }
  if (hash.includes('/polri')) return { surface: 'app', view: 'polri_select', track: 'polri' };
  if (hash.includes('/tni')) return { surface: 'app', view: 'tni_select', track: 'tni' };
  if (hash.includes('/psikotes')) return { surface: 'app', view: 'psikotes' };
  if (hash.includes('/riwayat')) return { surface: 'app', view: 'history' };
  if (hash.includes('/admin')) return { surface: 'app', view: 'admin_licenses' };
  return { surface: 'app', view: 'skd_select', track: 'cpns' };
}

function hashForRoute(surface: AppSurface, view: AppView): string {
  if (surface === 'landing') return '#/';
  if (view === 'polri_select') return '#/app/polri';
  if (view === 'tni_select') return '#/app/tni';
  if (view === 'psikotes') return '#/app/psikotes';
  if (view === 'history') return '#/app/riwayat';
  if (view === 'admin_licenses') return '#/app/admin';
  return '#/app/cpns';
}

function formatGoogleAuthError(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err ?? '');
  if (raw.includes('popup-closed-by-user')) {
    return 'Login Google dibatalkan. Silakan klik kembali tombol Masuk dengan Akun Google.';
  }
  if (raw.includes('popup-blocked')) {
    return 'Jendela login Google diblokir oleh browser. Izinkan pop-up untuk situs ini lalu coba lagi.';
  }
  if (raw.includes('unauthorized-domain')) {
    return 'Domain ini belum terdaftar di Firebase Authentication (Authorized Domains). Tambahkan domain terlebih dahulu di Firebase Console.';
  }
  if (raw.includes('network-request-failed')) {
    return 'Koneksi internet terputus saat menghubungi Google. Periksa jaringan Anda lalu coba lagi.';
  }
  return err instanceof Error && err.message ? err.message : 'Gagal masuk menggunakan akun Google.';
}

export default function App() {
  const initialRoute = parseHashRoute();
  const [isPwaMode, setIsPwaMode] = useState<boolean>(() => isStandalonePwa());

  const [surface, setSurface] = useState<AppSurface>(initialRoute.surface);
  const [activeView, setActiveView] = useState<AppView>(initialRoute.view ?? 'skd_select');
  const [activeTrack, setActiveTrack] = useState<ExamTrack>(initialRoute.track ?? 'cpns');
  const [selectedMode, setSelectedMode] = useState<ExamMode>('cat');
  const [psikotesTab, setPsikotesTab] = useState<PsikotesModule>('kecermatan');
  const [activeSession, setActiveSession] = useState<ActiveExamSession | null>(null);
  const [reviewAttempt, setReviewAttempt] = useState<ExamAttempt | null>(null);
  const [showEnrollModal, setShowEnrollModal] = useState<boolean>(false);

  // Firebase Auth & License State
  const [authReady, setAuthReady] = useState(false);
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [userAccount, setUserAccount] = useState<UserAccountRecord | null>(null);
  const [userGrants, setUserGrants] = useState<LicenseGrantRecord[]>([]);
  const [userRequests, setUserRequests] = useState<LicenseRequestRecord[]>([]);
  const [scalevSettings, setScalevSettings] = useState<ScalevSettingsRecord>(DEFAULT_SCALEV_SETTINGS);
  const [workspaceNotice, setWorkspaceNotice] = useState<string | null>(null);

  const reportWorkspaceError = useCallback((err: unknown, fallbackMsg: string) => {
    const raw = err instanceof Error ? err.message : String(err ?? '');
    console.error('Workspace error:', err);
    if (raw.includes('permission-denied') || raw.includes('Missing or insufficient permissions')) {
      setWorkspaceNotice(
        'Izin akses database belum aktif atau akun belum terverifikasi. Coba keluar lalu masuk ulang dengan Akun Google.'
      );
      return;
    }
    setWorkspaceNotice(fallbackMsg);
  }, []);

  const entitlement = useMemo(
    () => isLicenseActiveAndPaid(userAccount, userGrants),
    [userAccount, userGrants]
  );
  const isMember = entitlement.isPaid;

  const pendingRequest = useMemo(
    () => userRequests.find((r) => r.status === 'pending') ?? null,
    [userRequests]
  );

  const [skdHistory, setSkdHistory] = useState<ExamAttempt[]>(() => loadSKDHistory());
  const [kraepelinHistory, setKraepelinHistory] = useState(() => loadKraepelinHistory());
  const [kecermatanHistory, setKecermatanHistory] = useState(() => loadKecermatanHistory());
  const [personalityHistory, setPersonalityHistory] = useState(() => loadPersonalityHistory());

  const refreshHistory = useCallback(() => {
    setSkdHistory(loadSKDHistory());
    setKraepelinHistory(loadKraepelinHistory());
    setKecermatanHistory(loadKecermatanHistory());
    setPersonalityHistory(loadPersonalityHistory());
  }, []);

  // Auth state observer (lazy-loaded so Landing Page paints immediately without waiting for Firebase SDK)
  useEffect(() => {
    let cancelled = false;
    let unsubscribe: (() => void) | undefined;

    void Promise.all([import('firebase/auth'), import('./firebase')])
      .then(([{ onAuthStateChanged }, { auth }]) => {
        if (cancelled) return;
        unsubscribe = onAuthStateChanged(
          auth,
          (user) => {
            setFirebaseUser(user);
            setAuthReady(true);
            setAuthError(null);
            setWorkspaceNotice(null);

            if (!user) {
              setIsAdmin(false);
              setUserAccount(null);
              setUserGrants([]);
              setUserRequests([]);
              setScalevSettings(DEFAULT_SCALEV_SETTINGS);
              setSelectedMode('cat');
            }
          },
          (err) => {
            if (cancelled) return;
            console.error('Auth listener error:', err);
            setAuthReady(true);
            setAuthError(formatGoogleAuthError(err));
          }
        );
      })
      .catch((err) => {
        if (cancelled) return;
        console.error('Failed to initialize auth module:', err);
        setAuthReady(true);
        setAuthError('Gagal memuat modul login Google. Silakan muat ulang halaman.');
      });

    return () => {
      cancelled = true;
      unsubscribe?.();
    };
  }, []);

  // Bootstrap user profile & admin check once authenticated
  const userUid = firebaseUser?.uid ?? null;
  useEffect(() => {
    if (!authReady || !firebaseUser) return;
    let active = true;
    let unsubSnapshots: (() => void) | undefined;
    let unsubScalev: (() => void) | undefined;

    void import('./services/licenseService')
      .then(async (svc) => {
        if (!active) return;

        try {
          const [account, adminFlag] = await Promise.all([
            svc.ensureUserAccount(firebaseUser, activeTrack),
            svc.checkIsAdmin(firebaseUser).catch((err) => {
              console.error('Admin check warning:', err);
              return false;
            }),
          ]);
          if (!active) return;
          setUserAccount(account);
          setIsAdmin(adminFlag);
          setWorkspaceNotice(null);
        } catch (err) {
          if (!active) return;
          reportWorkspaceError(err, 'Gagal menyinkronkan profil akun Google Anda.');
        }

        if (!active) return;

        unsubSnapshots = svc.subscribeUserAccountAndGrants(
          firebaseUser,
          setUserAccount,
          setUserGrants,
          setUserRequests,
          (err) => reportWorkspaceError(err, 'Gagal memperbarui status lisensi secara real-time.')
        );

        unsubScalev = svc.subscribeScalevSettings(setScalevSettings, (err) => {
          console.error('Scalev settings warning:', err);
        });
      })
      .catch((err) => {
        if (!active) return;
        reportWorkspaceError(err, 'Gagal memuat layanan lisensi. Silakan muat ulang halaman.');
      });

    return () => {
      active = false;
      unsubSnapshots?.();
      unsubScalev?.();
    };
    // Intentionally keyed on authReady + userUid so listener is not torn down on track toggle
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authReady, userUid]);

  const syncHash = useCallback((nextSurface: AppSurface, nextView: AppView) => {
    if (typeof window === 'undefined') return;
    const targetHash = hashForRoute(nextSurface, nextView);
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashRoute();
      setSurface(parsed.surface);
      if (parsed.view) setActiveView(parsed.view);
      if (parsed.track) setActiveTrack(parsed.track);
      refreshHistory();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [refreshHistory]);

  const handleGoogleSignIn = useCallback(async () => {
    setAuthError(null);
    try {
      const { signInWithGoogle } = await import('./services/licenseService');
      await signInWithGoogle();
    } catch (err) {
      setAuthError(formatGoogleAuthError(err));
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(display-mode: standalone)');
    const syncStandalone = () => {
      const standalone = isStandalonePwa();
      setIsPwaMode(standalone);
      if (standalone) {
        setSurface('app');
        if (!window.location.hash.toLowerCase().startsWith('#/app')) {
          window.history.replaceState(null, '', '#/app/cpns');
        }
      }
    };
    syncStandalone();
    mq.addEventListener?.('change', syncStandalone);
    return () => mq.removeEventListener?.('change', syncStandalone);
  }, []);

  const handleSignOut = useCallback(async () => {
    try {
      const { signOutGoogle } = await import('./services/licenseService');
      await signOutGoogle();
    } catch (err) {
      console.error('Sign out error:', err);
    }
    setActiveSession(null);
    setReviewAttempt(null);
    setWorkspaceNotice(null);
    if (isPwaMode) {
      setSurface('app');
      setActiveView('skd_select');
      syncHash('app', 'skd_select');
    } else {
      setSurface('landing');
      syncHash('landing', 'skd_select');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [isPwaMode, syncHash]);

  const enterAppWorkspace = useCallback(
    (targetTrack?: ExamTrack) => {
      const resolvedTrack = targetTrack ?? activeTrack;
      const nextView = viewForTrack(resolvedTrack);
      setActiveTrack(resolvedTrack);
      setActiveView(nextView);
      setSurface('app');
      syncHash('app', nextView);
      refreshHistory();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [activeTrack, refreshHistory, syncHash]
  );

  const enterAdminConsole = useCallback(() => {
    setSurface('app');
    setActiveView('admin_licenses');
    syncHash('app', 'admin_licenses');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [syncHash]);

  const goToLandingPage = useCallback(() => {
    if (isPwaMode) {
      setSurface('app');
      setActiveView('skd_select');
      syncHash('app', 'skd_select');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setSurface('landing');
    syncHash('landing', activeView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeView, isPwaMode, syncHash]);

  const startExamPackage = useCallback(
    (packageId: ExamPackageId, mode: ExamMode) => {
      const pkg = EXAM_PACKAGES.find((p) => p.id === packageId) ?? EXAM_PACKAGES[0];

      // Enforce Google sign-in for both free trial & paid exams
      if (!firebaseUser) {
        setActiveTrack(pkg.track);
        setSurface('app');
        setActiveView(viewForTrack(pkg.track));
        syncHash('app', viewForTrack(pkg.track));
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (!pkg.isFreeTrial && !isMember) {
        setActiveTrack(pkg.track);
        setShowEnrollModal(true);
        return;
      }

      void import('./data/cpnsQuestions')
        .then(({ CPNS_QUESTIONS }) => {
          let filteredQuestions: SKDQuestion[] = [];
          if (pkg.perCategoryLimits) {
            pkg.categories.forEach((cat) => {
              const catLimit = pkg.perCategoryLimits?.[cat];
              if (catLimit && catLimit > 0) {
                const slice = CPNS_QUESTIONS.filter((q) => q.category === cat).slice(0, catLimit);
                filteredQuestions.push(...slice);
              }
            });
          } else if (pkg.perCategoryLimit && pkg.perCategoryLimit > 0) {
            pkg.categories.forEach((cat) => {
              const slice = CPNS_QUESTIONS.filter((q) => q.category === cat).slice(0, pkg.perCategoryLimit);
              filteredQuestions.push(...slice);
            });
          } else {
            filteredQuestions = CPNS_QUESTIONS.filter((q) => pkg.categories.includes(q.category));
          }

          if (filteredQuestions.length === 0) {
            setWorkspaceNotice('Paket soal untuk kategori ini belum tersedia.');
            return;
          }

          const resolvedMode: ExamMode = pkg.isFreeTrial ? 'cat' : mode;

          setWorkspaceNotice(null);
          setActiveTrack(pkg.track);
          setActiveSession({
            examPackage: pkg,
            questions: filteredQuestions,
            mode: resolvedMode,
            sessionKey: Date.now(),
          });
          setSurface('app');
          setActiveView('cat_runner');
          syncHash('app', viewForTrack(pkg.track));
          window.scrollTo({ top: 0, behavior: 'smooth' });
        })
        .catch((err) => {
          reportWorkspaceError(err, 'Gagal memuat bank soal ujian. Silakan coba lagi atau muat ulang halaman.');
        });
    },
    [firebaseUser, isMember, reportWorkspaceError, syncHash]
  );

  const handleCompleteExam = useCallback(
    (attempt: ExamAttempt) => {
      saveSKDAttempt(attempt);
      refreshHistory();
      setActiveSession(null);
      setReviewAttempt(attempt);
      setSurface('app');
      setActiveView('exam_review');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [refreshHistory]
  );

  const handleNavigate = (view: AppView) => {
    refreshHistory();
    if (view === 'admin_licenses' && !isAdmin) {
      return;
    }
    if (view === 'skd_select') {
      setActiveTrack('cpns');
    } else if (view === 'polri_select') {
      setActiveTrack('polri');
    } else if (view === 'tni_select') {
      setActiveTrack('tni');
    }
    setSurface('app');
    setActiveView(view);
    syncHash('app', view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleWorkspaceTrackChange = (track: ExamTrack) => {
    setActiveTrack(track);
    if (firebaseUser) {
      void import('./services/licenseService')
        .then(({ updateUserTrackPreference }) => updateUserTrackPreference(firebaseUser, track))
        .catch((err) => {
          console.error('Track preference sync warning:', err);
        });
    }
    if (activeView === 'skd_select' || activeView === 'polri_select' || activeView === 'tni_select') {
      const nextView = viewForTrack(track);
      setActiveView(nextView);
      syncHash('app', nextView);
    }
  };

  const handleGoToPsikotes = (initialTab?: PsikotesModule, targetTrack?: ExamTrack) => {
    const resolvedTrack = targetTrack ?? activeTrack;
    if (targetTrack) {
      setActiveTrack(targetTrack);
    }
    const defaultTab: PsikotesModule =
      initialTab ?? (resolvedTrack === 'polri' ? 'kecermatan' : 'kraepelin');
    setPsikotesTab(defaultTab);
    setSurface('app');
    setActiveView('psikotes');
    syncHash('app', 'psikotes');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickStartCat = () => {
    if (activeSession) {
      setSurface('app');
      setActiveView('cat_runner');
      return;
    }
    const defaultPkg = isMember ? getFullPackageId(activeTrack) : getFreeTrialPackageId(activeTrack);
    startExamPackage(defaultPkg, isMember ? selectedMode : 'cat');
  };

  const handleClearHistory = () => {
    clearAllHistory();
    refreshHistory();
  };

  const handleSubmitUpgradeRequest = async (params: {
    fullName: string;
    whatsapp: string;
    targetTrack: ExamTrack;
    paymentMethod: PaymentMethod;
    scalevOrderId?: string;
  }) => {
    if (!firebaseUser) return;
    const { submitLicenseRequest } = await import('./services/licenseService');
    await submitLicenseRequest({
      user: firebaseUser,
      ...params,
    });
  };

  const handleAdminSelfActivate = async () => {
    if (!firebaseUser || !isAdmin) return;
    const { adminUpdateUserLicense } = await import('./services/licenseService');
    await adminUpdateUserLicense({
      targetUid: firebaseUser.uid,
      targetEmail: firebaseUser.email ?? undefined,
      tier: 'paid',
      status: 'active',
      durationDays: 365,
      note: 'Diaktifkan langsung melalui mode Admin',
      adminEmail: firebaseUser.email ?? 'admin',
    });
  };

  const showDashboardFallback =
    activeView === 'skd_select' ||
    activeView === 'polri_select' ||
    activeView === 'tni_select' ||
    (activeView === 'cat_runner' && !activeSession) ||
    (activeView === 'exam_review' && !reviewAttempt) ||
    (activeView === 'admin_licenses' && !isAdmin);

  return (
    <>
      {surface === 'landing' ? (
        <LandingPage
          activeTrack={activeTrack}
          onTrackChange={setActiveTrack}
          firebaseUser={firebaseUser}
          isMember={isMember}
          isAdmin={isAdmin}
          licenseExpiresAt={entitlement.expiresAt}
          onEnterApp={enterAppWorkspace}
          onEnterAdmin={enterAdminConsole}
          onStartFreeTrial={(track) => startExamPackage(getFreeTrialPackageId(track), 'cat')}
          onOpenEnrollModal={() => setShowEnrollModal(true)}
        />
      ) : !authReady || !firebaseUser ? (
        <div className="min-h-dvh flex flex-col bg-[#F4F1EA] text-[#241811]">
          <header className="sticky top-0 z-30 bg-[#3A261B] text-white border-b border-[#533829]">
            <div className="w-full px-4 sm:px-6 lg:px-10 h-14 sm:h-16 flex items-center justify-between gap-6">
              <button
                type="button"
                onClick={goToLandingPage}
                className="text-lg sm:text-xl font-bold tracking-tight text-white whitespace-nowrap shrink-0"
              >
                Win <span className="text-[#F2C363]">Seleksi</span>
              </button>
              {!isPwaMode && (
                <button
                  type="button"
                  onClick={goToLandingPage}
                  className="min-h-[38px] px-4 py-1.5 text-xs sm:text-sm font-semibold text-[#241811] bg-[#E0A73A] hover:bg-[#EBB64E] rounded-lg whitespace-nowrap shrink-0"
                >
                  Halaman Depan
                </button>
              )}
            </div>
          </header>

          <div className="flex-1 w-full">
            <Suspense fallback={<AppSectionFallback />}>
              <GoogleAuthGate
                authReady={authReady}
                onGoogleSignIn={handleGoogleSignIn}
                onBackToLanding={goToLandingPage}
                showBackToLanding={!isPwaMode}
                errorMessage={authError}
              />
            </Suspense>
          </div>
        </div>
      ) : (
        <div className="min-h-dvh flex flex-col bg-[#F4F1EA] text-[#241811] pb-14 md:pb-0">
          <Suspense fallback={<div className="h-14 sm:h-16 bg-[#3A261B] border-b border-[#533829]" />}>
            <Navbar
              activeView={activeView}
              isAdmin={isAdmin}
              onNavigate={handleNavigate}
              onQuickStartCat={handleQuickStartCat}
              onGoToLanding={goToLandingPage}
              showBackToLanding={!isPwaMode}
              isExamActive={Boolean(activeSession)}
            />
          </Suspense>

          {workspaceNotice && (
            <div className="w-full px-3 sm:px-6 lg:px-10 pt-4">
              <div className="bg-rose-50 border border-rose-200 text-rose-800 rounded-xl px-4 py-3 text-xs sm:text-sm font-medium flex items-center justify-between gap-3">
                <span>{workspaceNotice}</span>
                <button
                  type="button"
                  onClick={() => setWorkspaceNotice(null)}
                  className="text-xs font-bold underline shrink-0"
                >
                  Tutup
                </button>
              </div>
            </div>
          )}

          <div className="flex-1 w-full">
            <Suspense fallback={<AppSectionFallback />}>
              {showDashboardFallback && (
                <WorkspaceDashboard
                  activeTrack={activeTrack}
                  onTrackChange={handleWorkspaceTrackChange}
                  selectedMode={selectedMode}
                  onModeChange={setSelectedMode}
                  onStartPackage={startExamPackage}
                  onGoToPsikotes={handleGoToPsikotes}
                  recentAttempts={skdHistory}
                  onViewHistory={() => handleNavigate('history')}
                  isMember={isMember}
                  isAdmin={isAdmin}
                  userEmail={firebaseUser.email ?? ''}
                  userName={userAccount?.displayName || firebaseUser.displayName || 'Peserta'}
                  licenseExpiresAt={entitlement.expiresAt}
                  onOpenEnrollModal={() => setShowEnrollModal(true)}
                  onOpenAdminPanel={enterAdminConsole}
                  onSignOut={handleSignOut}
                  onBackToLanding={goToLandingPage}
                  showBackToLanding={!isPwaMode}
                />
              )}

              {activeView === 'cat_runner' && activeSession && (
                <CatExamRunner
                  key={activeSession.sessionKey}
                  examPackage={activeSession.examPackage}
                  questions={activeSession.questions}
                  mode={activeSession.mode}
                  onComplete={handleCompleteExam}
                  onCancel={() => {
                    const backTrack = activeSession.examPackage.track;
                    setActiveSession(null);
                    handleNavigate(viewForTrack(backTrack));
                  }}
                />
              )}

              {activeView === 'exam_review' && reviewAttempt && (
                <ExamReview
                  attempt={reviewAttempt}
                  isMember={isMember}
                  onOpenUpgradeModal={() => setShowEnrollModal(true)}
                  onRetake={() => startExamPackage(reviewAttempt.packageId, reviewAttempt.mode)}
                  onBackHome={() => handleNavigate(viewForTrack(activeTrack))}
                />
              )}

              {activeView === 'psikotes' && (
                <PsikotesHub
                  activeTrack={activeTrack}
                  onTrackChange={setActiveTrack}
                  initialModule={psikotesTab}
                  isMember={isMember}
                  onOpenUpgradeModal={() => setShowEnrollModal(true)}
                  onStartFreeTrial={(track) => startExamPackage(getFreeTrialPackageId(track), 'cat')}
                  onStartCatPackage={startExamPackage}
                />
              )}

              {activeView === 'history' && (
                <HistoryAnalytics
                  skdHistory={skdHistory}
                  kraepelinHistory={kraepelinHistory}
                  kecermatanHistory={kecermatanHistory}
                  personalityHistory={personalityHistory}
                  onOpenAttemptReview={(attempt) => {
                    setReviewAttempt(attempt);
                    setActiveView('exam_review');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onClearHistory={handleClearHistory}
                />
              )}

              {activeView === 'admin_licenses' && isAdmin && (
                <AdminLicensePanel
                  currentAdminEmail={firebaseUser.email ?? 'admin'}
                  scalevSettings={scalevSettings}
                  onRuntimeError={(err) => reportWorkspaceError(err, 'Gagal memuat data panel admin.')}
                />
              )}
            </Suspense>
          </div>

          <footer className="border-t border-[#DDD5C7] bg-[#EAE4D7] mt-10">
            <div className="w-full px-4 sm:px-6 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#59493D] text-center sm:text-left">
              <span className="font-semibold text-[#3A261B]">
                Win Seleksi · Ruang Aplikasi CAT &amp; Psikotes CPNS, Polri &amp; TNI
              </span>

              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
                {(() => {
                  const footerWaUrl = buildWhatsappUrl(
                    scalevSettings.adminWhatsapp,
                    `Halo Admin Win Seleksi, saya butuh bantuan untuk akun: ${firebaseUser.email ?? '-'}`
                  );
                  const footerTgUrl = buildTelegramUrl(scalevSettings.adminTelegram);
                  return (
                    <>
                      {footerWaUrl && (
                        <a
                          href={footerWaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1.5 font-bold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors"
                        >
                          <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>WhatsApp Admin</span>
                        </a>
                      )}
                      {footerTgUrl && (
                        <a
                          href={footerTgUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1.5 font-bold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors"
                        >
                          <Send className="w-3.5 h-3.5 shrink-0" />
                          <span>Telegram Admin</span>
                        </a>
                      )}
                    </>
                  );
                })()}
                {!isPwaMode && (
                  <button
                    type="button"
                    onClick={goToLandingPage}
                    className="font-semibold text-[#9A6408] hover:underline px-1"
                  >
                    Lihat Halaman Utama &amp; Info Paket
                  </button>
                )}
              </div>
            </div>
          </footer>
        </div>
      )}

      {showEnrollModal && (
        <Suspense fallback={null}>
          <MembershipModal
            isOpen={showEnrollModal}
            defaultTrack={activeTrack}
            firebaseUser={firebaseUser}
            isMember={isMember}
            isAdmin={isAdmin}
            licenseExpiresAt={entitlement.expiresAt}
            pendingRequest={pendingRequest}
            scalevSettings={scalevSettings}
            authError={authError}
            onClose={() => setShowEnrollModal(false)}
            onGoogleSignIn={handleGoogleSignIn}
            onSubmitUpgradeRequest={handleSubmitUpgradeRequest}
            onAdminSelfActivate={handleAdminSelfActivate}
            onStartFullSimulation={(track) => startExamPackage(getFullPackageId(track), 'cat')}
          />
        </Suspense>
      )}

      <OfflineIndicator />
    </>
  );
}
