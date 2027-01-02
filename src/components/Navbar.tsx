import { Award, BookOpen, Compass, History, KeyRound, Menu, Shield, X } from 'lucide-react';
import { useState } from 'react';
import { PWAInstallButton } from './PWAInstallButton';

export type AppView =
  | 'skd_select'
  | 'polri_select'
  | 'tni_select'
  | 'cat_runner'
  | 'exam_review'
  | 'psikotes'
  | 'history'
  | 'admin_licenses';

interface NavbarProps {
  activeView: AppView;
  isAdmin: boolean;
  onNavigate: (view: AppView) => void;
  onQuickStartCat: () => void;
  onGoToLanding: () => void;
  showBackToLanding?: boolean;
  isExamActive: boolean;
}

export function Navbar({
  activeView,
  isAdmin,
  onNavigate,
  onQuickStartCat,
  onGoToLanding,
  showBackToLanding = true,
  isExamActive,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: AppView; label: string; shortLabel: string; icon: typeof BookOpen }[] = [
    { id: 'skd_select', label: 'CPNS', shortLabel: 'CPNS', icon: BookOpen },
    { id: 'polri_select', label: 'Polri', shortLabel: 'Polri', icon: Shield },
    { id: 'tni_select', label: 'TNI', shortLabel: 'TNI', icon: Award },
    { id: 'psikotes', label: 'Psikotes', shortLabel: 'Psiko', icon: Compass },
    { id: 'history', label: 'Riwayat', shortLabel: 'Riwayat', icon: History },
    ...(isAdmin
      ? [{ id: 'admin_licenses' as AppView, label: 'Admin Lisensi', shortLabel: 'Lisensi', icon: KeyRound }]
      : []),
  ];

  const handleNavClick = (view: AppView) => {
    setMobileMenuOpen(false);
    onNavigate(view);
  };

  return (
    <>
      <header className="sticky top-0 z-30 bg-[#3A261B] text-white border-b border-[#533829]">
        <div className="w-full px-3 sm:px-6 lg:px-10 h-12 sm:h-16 flex items-center justify-between gap-3 sm:gap-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => handleNavClick('skd_select')}
            className="text-base sm:text-xl font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E0A73A]"
          >
            Win <span className="text-[#F2C363]">Seleksi</span>
          </button>

          {/* Zone 2: Concise single-line App Workspace navigation links */}
          <nav className="hidden md:flex items-center gap-5 lg:gap-6" aria-label="Navigasi ruang aplikasi">
            {navItems.map((item) => {
              const isActive =
                activeView === item.id ||
                (item.id === 'skd_select' && (activeView === 'cat_runner' || activeView === 'exam_review'));
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E0A73A] ${
                    isActive
                      ? 'text-[#F2C363] border-[#F2C363]'
                      : 'text-[#E7DEC9] border-transparent hover:text-white hover:border-[#8D6E59]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="hidden sm:inline-flex">
              <PWAInstallButton />
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onQuickStartCat();
              }}
              className="min-h-[36px] sm:min-h-[40px] px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-[#241811] bg-[#E0A73A] hover:bg-[#EBB64E] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2C363]"
            >
              {isExamActive ? 'Lanjut Ujian' : 'Mulai Tryout'}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden min-h-[36px] min-w-[36px] p-1.5 flex items-center justify-center text-[#F4ECE0] hover:text-white rounded-lg border border-[#5B3E2E]"
              aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <nav
            className="md:hidden border-t border-[#533829] bg-[#322016] px-3 py-2.5 space-y-1"
            aria-label="Menu aplikasi mobile"
          >
            {navItems.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`block w-full text-left px-3.5 py-2.5 min-h-[44px] rounded-lg text-sm font-medium ${
                    isActive ? 'bg-[#4B3224] text-[#F2C363]' : 'text-[#E7DEC9] hover:bg-[#432C20]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            {showBackToLanding && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onGoToLanding();
                }}
                className="block w-full text-left px-3.5 py-2.5 min-h-[44px] rounded-lg text-sm font-medium text-[#F2C363] border-t border-[#533829] mt-1 pt-2.5 hover:bg-[#432C20]"
              >
                Kembali ke Halaman Depan
              </button>
            )}
            <div className="pt-1.5">
              <PWAInstallButton variant="drawer" />
            </div>
          </nav>
        )}
      </header>

      {/* Mobile Bottom Thumb Bar (hidden during active CAT runner) */}
      {activeView !== 'cat_runner' && (
        <nav
          className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#3A261B]/95 backdrop-blur-md border-t border-[#533829] pb-safe"
          aria-label="Navigasi bawah mobile"
        >
          <div className={`grid ${isAdmin ? 'grid-cols-6' : 'grid-cols-5'} h-13`}>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium transition-colors ${
                    isActive ? 'text-[#F2C363]' : 'text-[#D6C9B8] hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="truncate max-w-full px-0.5">{item.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </>
  );
}
