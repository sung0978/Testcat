import { Maximize2, Minimize2 } from 'lucide-react';
import { useEffect, useState } from 'react';

interface FullscreenButtonProps {
  variant?: 'header' | 'surface';
}

export function FullscreenButton({ variant = 'surface' }: FullscreenButtonProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const onChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Gracefully ignore if browser/iframe restricts fullscreen API
    }
  };

  if (variant === 'header') {
    return (
      <button
        type="button"
        onClick={toggleFullscreen}
        className="min-h-[40px] min-w-[40px] px-2.5 py-2 inline-flex items-center justify-center gap-1.5 text-xs font-medium text-[#E8DFCE] hover:text-white hover:bg-[#4D3426] rounded-lg transition-colors whitespace-nowrap shrink-0"
        title={isFullscreen ? 'Keluar Layar Penuh' : 'Mode Layar Penuh'}
        aria-label={isFullscreen ? 'Keluar Layar Penuh' : 'Mode Layar Penuh'}
      >
        {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
        <span className="hidden xl:inline">{isFullscreen ? 'Keluar Penuh' : 'Layar Penuh'}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleFullscreen}
      className="min-h-[40px] px-3 py-2 inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#3A261B] bg-[#EFEAE0] hover:bg-[#E4DDD0] border border-[#D8CEBC] rounded-lg transition-colors whitespace-nowrap shrink-0"
      title={isFullscreen ? 'Keluar Layar Penuh' : 'Mode Layar Penuh'}
    >
      {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
      <span>{isFullscreen ? 'Keluar Penuh' : 'Layar Penuh'}</span>
    </button>
  );
}
