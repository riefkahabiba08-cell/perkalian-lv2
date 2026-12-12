import React from 'react';
import { RotateCcw, Sparkles, Star, Volume2, VolumeX } from 'lucide-react';

interface TopNavProps {
  totalStars: number;
  maxStars: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onGoHome: () => void;
  onJumpToGuide: () => void;
  onRequestReset: () => void;
  isPracticing: boolean;
}

export const TopNav: React.FC<TopNavProps> = ({
  totalStars,
  maxStars,
  soundEnabled,
  onToggleSound,
  onGoHome,
  onJumpToGuide,
  onRequestReset,
  isPracticing,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand wordmark (single-line) */}
        <button
          type="button"
          onClick={onGoHome}
          className="flex items-center gap-2 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 rounded-lg"
        >
          <span className="w-8 h-8 rounded-xl bg-sky-600 text-white flex items-center justify-center shadow-xs shrink-0">
            <Sparkles className="w-4 h-4" />
          </span>
          <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-slate-900">
            Perkalian GASING
          </span>
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600">
          <button
            type="button"
            onClick={onGoHome}
            className="hover:text-sky-700 transition-colors whitespace-nowrap shrink-0 py-1 cursor-pointer"
          >
            Peta 6 Level
          </button>
          {!isPracticing && (
            <button
              type="button"
              onClick={onJumpToGuide}
              className="hover:text-sky-700 transition-colors whitespace-nowrap shrink-0 py-1 cursor-pointer"
            >
              Metode GASING
            </button>
          )}
          <button
            type="button"
            onClick={onRequestReset}
            className="inline-flex items-center gap-1.5 hover:text-rose-600 transition-colors whitespace-nowrap shrink-0 py-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Progres</span>
          </button>
        </nav>

        {/* Zone 3: Star summary & Sound toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <div
            className="flex items-center gap-1.5 text-sm font-bold text-slate-800 whitespace-nowrap tabular-nums"
            aria-label={`Total bintang: ${totalStars} dari ${maxStars}`}
          >
            <Star className="w-4 h-4 text-amber-500 fill-amber-400 shrink-0" />
            <span>
              {totalStars}/{maxStars}
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Matikan efek suara' : 'Nyalakan efek suara'}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
              soundEnabled
                ? 'bg-sky-600 text-white hover:bg-sky-700'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4 shrink-0" />
            ) : (
              <VolumeX className="w-4 h-4 shrink-0" />
            )}
            <span className="hidden sm:inline">
              {soundEnabled ? 'Suara Aktif' : 'Suara Mati'}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
