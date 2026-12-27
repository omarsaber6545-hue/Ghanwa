import { useMemo } from 'react';
import { Music2, Search, SearchX, X } from 'lucide-react';
import type { Song } from '../data/songs';
import { matchesSearchQuery } from '../utils/arabicSearch';
import { SongCover } from './SongCover';

interface HomePageProps {
  songs: Song[];
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSelectSong: (songId: string) => void;
}

export function HomePage({
  songs,
  searchQuery,
  onSearchChange,
  onSelectSong,
}: HomePageProps) {
  const trimmedQuery = searchQuery.trim();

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

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-10 pb-16 sm:px-6 lg:px-8">
      <section
        aria-label="البحث عن الأغاني"
        className="mx-auto max-w-2xl text-center"
      >
        <h1
          dir="ltr"
          className="font-serif-ar text-4xl font-bold tracking-tight text-slate-50 [text-wrap:balance] sm:text-5xl"
        >
          Ghanwa
        </h1>
        <p className="mt-2 font-serif-ar text-base tracking-wide text-slate-400">
          غنوة
        </p>

        <div className="relative mt-8">
          <label htmlFor="song-search" className="sr-only">
            ابحث باسم الأغنية أو الفنان
          </label>
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-5 h-5 w-5 -translate-y-1/2 text-slate-400"
          />
          <input
            id="song-search"
            type="text"
            role="searchbox"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="ابحث باسم الأغنية أو الفنان..."
            autoComplete="off"
            className="h-14 w-full rounded-xl border border-slate-400/20 bg-[#0c1322]/90 pr-14 pl-14 text-base text-slate-100 placeholder:text-slate-400 transition-colors duration-150 focus:border-[#6BABE9] focus:bg-[#0e172a] focus:ring-2 focus:ring-[#6BABE9]/25 focus:outline-none sm:h-16 sm:text-lg"
          />
          {hasSearchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="مسح نص البحث"
              className="absolute top-1/2 left-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 transition-colors duration-150 hover:bg-slate-800/70 hover:text-slate-100 focus-visible:ring-2 focus-visible:ring-[#6BABE9] focus-visible:outline-none"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>
      </section>

      <section aria-label="قائمة الأغاني" className="mt-14">
        {hasSearchQuery && filteredSongs.length === 0 ? (
          <div className="mx-auto max-w-md rounded-2xl border border-slate-400/15 bg-[#0c1322]/75 px-6 py-14 text-center">
            <SearchX
              className="mx-auto h-9 w-9 stroke-[1.5] text-[#6BABE9]"
              aria-hidden="true"
            />
            <h2 className="mt-5 font-serif-ar text-2xl font-bold text-slate-100">
              لا توجد نتائج مطابقة
            </h2>
            <p className="mt-2 text-base leading-relaxed text-slate-400">
              لم نجد أي أغنية أو فنان يطابق «{trimmedQuery}». جرّب البحث بكلمات
              أخرى.
            </p>
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#6BABE9]/35 bg-[#6BABE9]/10 px-6 py-2.5 text-sm font-medium whitespace-nowrap text-[#6BABE9] transition-colors duration-150 hover:bg-[#6BABE9]/20 focus-visible:ring-2 focus-visible:ring-[#6BABE9] focus-visible:outline-none"
            >
              مسح البحث
            </button>
          </div>
        ) : isLibraryEmpty ? (
          <div className="mx-auto max-w-md rounded-2xl border border-slate-400/15 bg-[#0c1322]/75 px-6 py-16 text-center">
            <Music2
              className="mx-auto h-9 w-9 stroke-[1.5] text-[#6BABE9]"
              aria-hidden="true"
            />
            <h2 className="mt-5 font-serif-ar text-2xl font-bold text-slate-100">
              لا توجد أغاني مضافة بعد
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-slate-400">
              لم تتم إضافة أي أغاني حتى الآن. ستظهر الأغاني وكلماتها هنا فور
              إضافتها.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredSongs.map((song) => (
              <button
                key={song.id}
                type="button"
                onClick={() => onSelectSong(song.id)}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-400/15 bg-[#0c1322]/85 text-right transition-all duration-200 hover:-translate-y-0.5 hover:border-[#6BABE9]/45 focus-visible:ring-2 focus-visible:ring-[#6BABE9] focus-visible:outline-none"
              >
                <SongCover src={song.coverImage} title={song.title} />
                <div className="flex flex-1 flex-col justify-start p-5">
                  <h2 className="font-serif-ar text-xl font-bold text-slate-100 transition-colors duration-150 group-hover:text-[#6BABE9]">
                    {song.title}
                  </h2>
                  <p className="mt-1.5 text-sm text-slate-400">{song.artist}</p>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
