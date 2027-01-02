import { WifiOff } from 'lucide-react';
import { useEffect, useState } from 'react';

export function OfflineIndicator() {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-16 md:bottom-4 left-3 right-3 sm:right-auto sm:left-4 z-50 inline-flex items-center gap-2 rounded-xl bg-[#3A261B] border border-[#E0A73A] px-3.5 py-2.5 text-xs font-semibold text-[#F4F1EA] shadow-lg"
    >
      <WifiOff className="w-4 h-4 text-[#F2C363] shrink-0" />
      <span>Mode Offline — Koneksi terputus. Login &amp; sinkronisasi lisensi memerlukan internet.</span>
    </div>
  );
}
