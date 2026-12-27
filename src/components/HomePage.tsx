import { useEffect, useMemo, useRef } from 'react';
import { ArrowLeft, Music2, Search, SearchX, X } from 'lucide-react';
import type { Song } from '../data/songs';
import { matchesSearchQuery } from '../utils/arabicSearch';
import { SongCover } from './SongCover';

interface HomePageProps {
  songs: Song[];
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSelectSong: (songId: string) => void;
}

function formatSongCount(count: number): string {
  if (count === 1) return 'أغنية واحدة';
  if (count === 2) return 'أغنيتان';
  if (count <= 10) return `${count} أغاني`;
  return `${count} أغنية`;
}

export function HomePage({
  songs,
  searchQuery,
  onSearchChange,
  onSelectSong,
}: HomePageProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const trimmedQuery = searchQuery.trim();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === '/' &&
        document.activeElement !== inputRef.current &&
        !(document.activeElement instanceof HTMLInputElement) &&
        !(document.activeElement instanceof HTMLTextAreaElement)
      ) {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const filteredSongs = useMemo(
    () =>
      songs.filter((song) =>
        matchesSearchQuery(
          song.title,
          song.artist,
          searchQuery,
          song.englishTitle,
        ),
      ),
    [songs, searchQuery],
  );

  const isLibraryEmpty = songs.length === 0;
  const hasSearchQuery = trimmedQuery.length > 0;
  const isCompactShowcase = filteredSongs.length <= 2;

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-12 pb-20 sm:px-6 sm:pt-16 lg:px-8">
      <section
        aria-label="البحث عن الأغاني"
        className="mx-auto max-w-2xl text-center"
      >
        <h1
          dir="ltr"
          className="text-5xl font-extrabold tracking-[-0.03em] text-white [text-wrap:balance] sm:text-7xl"
        >
          Ghanwa
        </h1>
        <p className="mt-2 font-serif-ar text-xl text-[#6BABE9]/90 sm:text-2xl">
          غنوة
        </p>

        <div className="relative mt-9">
          <label htmlFor="song-search" className="sr-only">
            ابحث باسم الأغنية أو الفنان
          </label>
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-5 h-5 w-5 -translate-y-1/2 text-slate-400"
          />
          <input
            ref={inputRef}
            id="song-search"
            type="text"
            role="searchbox"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="ابحث باسم الأغنية أو الفنان..."
            autoComplete="off"
            className="h-14 w-full rounded-2xl border border-white/[0.12] bg-[#0b1120]/80 pr-14 pl-14 text-base text-slate-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_16px_40px_rgba(0,0,0,0.45)] backdrop-blur-md placeholder:text-slate-400 transition-all duration-200 focus:border-[#6BABE9]/75 focus:bg-[#0e1629]/95 focus:ring-4 focus:ring-[#6BABE9]/15 focus:outline-none sm:h-16 sm:text-lg"
          />
          {hasSearchQuery && (
            <button
              type="button"
              onClick={() => {
                onSearchChange('');
                inputRef.current?.focus();
              }}
              aria-label="مسح نص البحث"
              className="absolute top-1/2 left-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-xl text-slate-400 transition-colors duration-150 hover:bg-white/[0.08] hover:text-white focus-visible:ring-2 focus-visible:ring-[#6BABE9] focus-visible:outline-none"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>
      </section>

      <section aria-label="قائمة الأغاني" className="mt-16">
        {hasSearchQuery && filteredSongs.length === 0 ? (
          <div className="mx-auto max-w-md rounded-3xl border border-white/[0.09] bg-[#0b101d]/80 px-8 py-14 text-center backdrop-blur-sm">
            <SearchX
              className="mx-auto h-9 w-9 stroke-[1.5] text-[#6BABE9]"
              aria-hidden="true"
            />
            <h2 className="mt-5 text-2xl font-bold text-white">
              لا توجد نتائج مطابقة
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-slate-400">
              لم نجد أي أغنية أو فنان يطابق «{trimmedQuery}». جرّب البحث بكلمات
              أخرى.
            </p>
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="mt-7 inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#6BABE9]/40 bg-[#6BABE9]/12 px-6 py-2.5 text-sm font-semibold whitespace-nowrap text-[#6BABE9] transition-colors duration-150 hover:bg-[#6BABE9]/22 focus-visible:ring-2 focus-visible:ring-[#6BABE9] focus-visible:outline-none"
            >
              مسح البحث
            </button>
          </div>
        ) : isLibraryEmpty ? (
          <div className="mx-auto max-w-md rounded-3xl border border-white/[0.09] bg-[#0b101d]/80 px-8 py-16 text-center backdrop-blur-sm">
            <Music2
              className="mx-auto h-9 w-9 stroke-[1.5] text-[#6BABE9]"
              aria-hidden="true"
            />
            <h2 className="mt-5 text-2xl font-bold text-white">
              لا توجد أغاني مضافة بعد
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-slate-400">
              لم تتم إضافة أي أغاني حتى الآن. ستظهر الأغاني وكلماتها هنا فور
              إضافتها.
            </p>
          </div>
        ) : (
          <div className={isCompactShowcase ? 'mx-auto max-w-4xl' : 'mx-auto max-w-6xl'}>
            <div className="mb-8 flex items-baseline justify-between border-b border-white/[0.08] pb-4">
              <h2 className="text-lg font-bold text-slate-100">
                {hasSearchQuery ? 'نتائج البحث' : 'الأغاني'}
              </h2>
              <span className="text-sm tabular-nums text-slate-400">
                {formatSongCount(filteredSongs.length)}
              </span>
            </div>

            <div
              className={
                isCompactShowcase
                  ? 'grid grid-cols-1 gap-7 sm:grid-cols-2'
                  : filteredSongs.length === 3
                    ? 'grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3'
                    : 'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4'
              }
            >
              {filteredSongs.map((song) => {
                const platforms = [
                  song.youtubeUrl ? 'YouTube' : null,
                  song.spotifyUrl ? 'Spotify' : null,
                ].filter(Boolean);

                return (
                  <button
                    key={song.id}
                    type="button"
                    onClick={() => onSelectSong(song.id)}
                    className="group flex flex-col overflow-hidden rounded-3xl border border-white/[0.09] bg-[#0b101d]/85 text-right shadow-[0_16px_42px_rgba(0,0,0,0.45)] backdrop-blur-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#6BABE9]/45 hover:bg-[#0e1526]/95 hover:shadow-[0_24px_56px_rgba(0,0,0,0.65)] focus-visible:ring-2 focus-visible:ring-[#6BABE9] focus-visible:outline-none"
                  >
                    <div className="p-3 pb-0">
                      <div className="relative overflow-hidden rounded-xl ring-1 ring-white/[0.08]">
                        <SongCover src={song.coverImage} title={song.title} />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/65 via-black/20 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                        />
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col justify-between px-5 pt-4 pb-5">
                      <div>
                        <div className="flex items-baseline justify-between gap-3">
                          <h3 className="text-2xl font-bold text-white transition-colors duration-150 group-hover:text-[#6BABE9]">
                            {song.title}
                          </h3>
                          {song.englishTitle && (
                            <span
                              dir="ltr"
                              className="shrink-0 text-xs font-medium text-slate-400"
                            >
                              {song.englishTitle}
                            </span>
                          )}
                        </div>
                        <p
                          dir="auto"
                          className="mt-1.5 text-sm font-medium text-slate-300/90"
                        >
                          {song.artist}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-3.5 text-xs text-slate-400">
                        <span dir="ltr" className="truncate">
                          {platforms.length > 0 ? platforms.join(' · ') : 'كلمات'}
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-[#6BABE9]/90 transition-transform duration-200 group-hover:-translate-x-1 group-hover:text-[#6BABE9]">
                          <span>اقرأ الكلمات</span>
                          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
