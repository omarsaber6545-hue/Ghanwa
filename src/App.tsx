import { useEffect, useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { songs } from './data/songs';
import { HomePage } from './components/HomePage';
import { SongPage } from './components/SongPage';
import { ThemeBackdrop } from './components/ThemeBackdrop';
import {
  loadSavedTheme,
  saveTheme,
  THEMES,
  type ThemeId,
} from './theme/themes';

function parseSongIdFromHash(): string | null {
  const hash = window.location.hash;
  if (!hash.startsWith('#/song/')) {
    return null;
  }

  const rawId = hash.slice('#/song/'.length);
  if (!rawId) {
    return null;
  }

  try {
    return decodeURIComponent(rawId);
  } catch {
    return rawId;
  }
}

export default function App() {
  const [selectedSongId, setSelectedSongId] = useState<string | null>(() =>
    parseSongIdFromHash(),
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTheme, setActiveTheme] = useState<ThemeId>(() =>
    loadSavedTheme(),
  );

  const theme = THEMES[activeTheme];

  useEffect(() => {
    saveTheme(activeTheme);
    document.documentElement.style.backgroundColor = theme.bodyBg;
    document.body.style.backgroundColor = theme.bodyBg;
    document.documentElement.style.colorScheme = theme.isLight
      ? 'light'
      : 'dark';
  }, [activeTheme, theme]);

  useEffect(() => {
    const handleHashChange = () => {
      setSelectedSongId(parseSongIdFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const selectedSong = useMemo(() => {
    if (!selectedSongId) {
      return null;
    }
    return songs.find((song) => song.id === selectedSongId) ?? null;
  }, [selectedSongId]);

  const handleSelectSong = (songId: string) => {
    const encodedId = encodeURIComponent(songId);
    window.location.hash = `#/song/${encodedId}`;
    setSelectedSongId(songId);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleBackHome = () => {
    if (window.location.hash) {
      window.location.hash = '';
    }
    setSelectedSongId(null);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <div
      dir="rtl"
      className={`relative flex min-h-screen flex-col transition-colors duration-200 ${theme.canvasClass}`}
    >
      <ThemeBackdrop themeId={activeTheme} />

      <div className="relative z-10 flex min-h-screen flex-1 flex-col">
        {selectedSongId === null ? (
          <HomePage
            songs={songs}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onSelectSong={handleSelectSong}
            activeTheme={activeTheme}
            onSelectTheme={setActiveTheme}
          />
        ) : selectedSong ? (
          <SongPage
            song={selectedSong}
            onBack={handleBackHome}
            activeTheme={activeTheme}
            onSelectTheme={setActiveTheme}
          />
        ) : (
          <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-4 py-20 text-center">
            <h1 className={`text-3xl font-bold ${theme.textPrimary}`}>
              الأغنية غير موجودة
            </h1>
            <p className={`mt-3 text-base ${theme.textMuted}`}>
              لم نتمكن من العثور على هذه الأغنية في القائمة الحالية.
            </p>
            <button
              type="button"
              onClick={handleBackHome}
              className={`mt-8 inline-flex min-h-[44px] items-center gap-2 rounded-lg px-6 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:ring-2 focus-visible:outline-none ${theme.primaryButton}`}
            >
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>العودة إلى الرئيسية</span>
            </button>
          </main>
        )}

        <footer className="mt-auto py-8 text-center">
          <span className={`text-xs tracking-wide ${theme.footerTextClass}`}>
            dark
          </span>
        </footer>
      </div>
    </div>
  );
}
