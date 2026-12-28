import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  FileText,
  Music2,
  Search,
  SearchX,
  X,
} from 'lucide-react';
import type { Song } from '../data/songs';
import { matchesSearchQuery, normalizeArabic } from '../utils/arabicSearch';
import { SongCover } from './SongCover';

interface HomePageProps {
  songs: Song[];
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSelectSong: (songId: string) => void;
}

interface ArtistFilter {
  id: string;
  label: string;
  matchers: string[];
}

const ARTIST_FILTERS: ArtistFilter[] = [
  { id: 'all', label: 'الكل', matchers: [] },
  { id: 'mousv', label: 'موسى سام', matchers: ['موسى سام', 'mousv'] },
  { id: 'marwan-pablo', label: 'مروان بابلو', matchers: ['مروان بابلو', 'marwan pablo'] },
  { id: 'lege-cy', label: 'ليجي-سي', matchers: ['ليجي-سي', 'lege-cy'] },
  { id: 'wegz', label: 'ويجز', matchers: ['ويجز', 'wegz'] },
  { id: 'marwan-moussa', label: 'مروان موسى', matchers: ['مروان موسى', 'marwan moussa'] },
  { id: 'afroto', label: 'عفروتو', matchers: ['عفروتو', 'afroto'] },
  { id: 'ziad-zaza', label: 'زياد ظاظا', matchers: ['زياد ظاظا', 'ziad zaza'] },
  { id: 'tul8te', label: 'تووليت', matchers: ['تووليت', 'tul8te'] },
  { id: 'amr-diab', label: 'عمرو دياب', matchers: ['عمرو دياب', 'amr diab'] },
  { id: 'ahmed-saad', label: 'أحمد سعد', matchers: ['أحمد سعد', 'ahmed saad'] },
  { id: 'ramy-sabry', label: 'رامي صبري', matchers: ['رامي صبري', 'ramy sabry'] },
  { id: 'elissa', label: 'إليسا', matchers: ['إليسا', 'elissa'] },
  { id: 'cairokee', label: 'كايروكي', matchers: ['كايروكي', 'cairokee'] },
  { id: 'bahaa-sultan', label: 'بهاء سلطان', matchers: ['بهاء سلطان', 'bahaa sultan'] },
  { id: 'tamer-ashour', label: 'تامر عاشور', matchers: ['تامر عاشور', 'tamer ashour'] },
  { id: 'mohamed-mounir', label: 'محمد منير', matchers: ['محمد منير', 'mohamed mounir'] },
  { id: 'al-shami', label: 'الشامي', matchers: ['الشامي', 'al shami'] },
  { id: 'fadel-chaker', label: 'فضل شاكر', matchers: ['فضل شاكر', 'fadel chaker'] },
  { id: 'mohamed-hamaki', label: 'محمد حماقي', matchers: ['محمد حماقي', 'mohamed hamaki'] },
  { id: 'tamer-hosny', label: 'تامر حسني', matchers: ['تامر حسني', 'tamer hosny'] },
  { id: 'nancy-ajram', label: 'نانسي عجرم', matchers: ['نانسي عجرم', 'nancy ajram'] },
  { id: 'abyusif', label: 'أبيوسف', matchers: ['أبيوسف', 'abyusif'] },
  { id: 'el-joker', label: 'الجوكر', matchers: ['الجوكر', 'el joker'] },
  { id: 'assala', label: 'أصالة', matchers: ['أصالة', 'assala'] },
  { id: 'george-wassouf', label: 'جورج وسوف', matchers: ['جورج وسوف', 'george wassouf'] },
  { id: 'hamza-namira', label: 'حمزة نمرة', matchers: ['حمزة نمرة', 'hamza namira'] },
  { id: 'ruby', label: 'روبي', matchers: ['روبي', 'ruby'] },
  { id: 'ramy-gamal', label: 'رامي جمال', matchers: ['رامي جمال', 'ramy gamal'] },
  { id: 'angham', label: 'أنغام', matchers: ['أنغام', 'angham'] },
  { id: 'fairuz', label: 'فيروز', matchers: ['فيروز', 'fairuz'] },
  { id: 'abdel-halim', label: 'عبد الحليم حافظ', matchers: ['عبد الحليم حافظ', 'abdel halim'] },
  { id: 'ragheb-alama', label: 'راغب علامة', matchers: ['راغب علامة', 'ragheb alama'] },
  { id: 'ahmed-mekky', label: 'أحمد مكي', matchers: ['أحمد مكي', 'ahmed mekky'] },
  { id: 'massar-egbari', label: 'مسار إجباري', matchers: ['مسار إجباري', 'massar egbari'] },
];

function formatSongCount(count: number): string {
  if (count === 1) return 'أغنية واحدة';
  if (count === 2) return 'أغنيتان';
  if (count <= 10) return `${count} أغاني`;
  return `${count} أغنية`;
}

function getChorusPreview(song: Song): { chorus: string; nextLine: string } {
  const firstChorus = Array.isArray(song.chorusLine)
    ? song.chorusLine[0]
    : song.chorusLine;

  if (firstChorus) {
    const normalizedChorus = normalizeArabic(firstChorus);
    const chorusIndex = song.lyrics.findIndex((entry) => {
      const text = typeof entry === 'string' ? entry : entry.text;
      return normalizeArabic(text).includes(normalizedChorus);
    });
    if (chorusIndex !== -1) {
      const chorusEntry = song.lyrics[chorusIndex];
      const nextEntry = song.lyrics[chorusIndex + 1];
      return {
        chorus: typeof chorusEntry === 'string' ? chorusEntry : chorusEntry.text,
        nextLine:
          nextEntry !== undefined
            ? typeof nextEntry === 'string'
              ? nextEntry
              : nextEntry.text
            : '',
      };
    }
  }

  const first = song.lyrics[0];
  const second = song.lyrics[1];
  return {
    chorus: first ? (typeof first === 'string' ? first : first.text) : '',
    nextLine: second ? (typeof second === 'string' ? second : second.text) : '',
  };
}

export function HomePage({
  songs,
  searchQuery,
  onSearchChange,
  onSelectSong,
}: HomePageProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [activeArtist, setActiveArtist] = useState('all');
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(60);

  const trimmedQuery = searchQuery.trim();
  const hasSearchQuery = trimmedQuery.length > 0;
  const isLibraryEmpty = songs.length === 0;

  useEffect(() => {
    setVisibleCount(60);
  }, [searchQuery, activeArtist]);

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

  const visibleArtistFilters = useMemo(() => {
    return ARTIST_FILTERS.filter((filter) => {
      if (filter.id === 'all') return true;
      return songs.some((song) => {
        const normalizedArtist = normalizeArabic(song.artist);
        return filter.matchers.some((matcher) =>
          normalizedArtist.includes(normalizeArabic(matcher)),
        );
      });
    });
  }, [songs]);

  const filteredSongs = useMemo(() => {
    const selectedFilter = ARTIST_FILTERS.find(
      (filter) => filter.id === activeArtist,
    );

    return songs.filter((song) => {
      const matchesQuery = matchesSearchQuery(
        song.title,
        song.artist,
        searchQuery,
        song.englishTitle,
      );
      if (!matchesQuery) {
        return false;
      }

      if (!selectedFilter || selectedFilter.id === 'all') {
        return true;
      }

      const normalizedArtist = normalizeArabic(song.artist);
      return selectedFilter.matchers.some((matcher) =>
        normalizedArtist.includes(normalizeArabic(matcher)),
      );
    });
  }, [songs, searchQuery, activeArtist]);

  const spotlightSongs = useMemo(() => songs.slice(0, 6), [songs]);
  const safeSpotlightIndex =
    spotlightSongs.length > 0 ? spotlightIndex % spotlightSongs.length : 0;
  const spotlightSong = spotlightSongs[safeSpotlightIndex] ?? null;
  const spotlightPreview = spotlightSong
    ? getChorusPreview(spotlightSong)
    : null;

  const showSpotlight =
    !isLibraryEmpty &&
    !hasSearchQuery &&
    activeArtist === 'all' &&
    spotlightSong !== null;

  const handleResetAll = () => {
    onSearchChange('');
    setActiveArtist('all');
  };

  return (
    <div className="flex flex-1 flex-col">
      <header className="sticky top-0 z-30 border-b border-white/[0.06] bg-[#070709]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:gap-8 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={handleResetAll}
            className="flex shrink-0 flex-col items-start text-right focus-visible:ring-2 focus-visible:ring-[#6BABE9] focus-visible:outline-none"
          >
            <h1
              dir="ltr"
              className="text-2xl leading-none font-extrabold tracking-[-0.03em] whitespace-nowrap text-white sm:text-3xl"
            >
              Ghanwa
            </h1>
            <span className="mt-0.5 font-lyrics text-xs leading-none text-[#6BABE9]/85">
              غنوة
            </span>
          </button>

          <div className="relative flex-1 max-w-xl">
            <label htmlFor="song-search" className="sr-only">
              ابحث باسم الأغنية أو الفنان
            </label>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-slate-400 sm:h-5 sm:w-5"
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
              className="h-11 w-full rounded-full border border-white/[0.09] bg-[#13141a]/95 pr-11 pl-11 text-sm text-white placeholder:text-slate-400 transition-all duration-150 focus:border-[#6BABE9]/65 focus:bg-[#171923] focus:ring-2 focus:ring-[#6BABE9]/20 focus:outline-none sm:h-12 sm:pr-12 sm:text-[15px]"
            />
            {hasSearchQuery && (
              <button
                type="button"
                onClick={() => {
                  onSearchChange('');
                  inputRef.current?.focus();
                }}
                aria-label="مسح نص البحث"
                className="absolute top-1/2 left-1.5 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-white/[0.08] hover:text-white focus-visible:ring-2 focus-visible:ring-[#6BABE9] focus-visible:outline-none"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="hidden shrink-0 text-sm tabular-nums whitespace-nowrap text-slate-400 md:block">
            {formatSongCount(songs.length)}
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 pt-6 pb-20 sm:px-6 sm:pt-8 lg:px-8">
        {showSpotlight && spotlightSong && spotlightPreview && (
          <section
            aria-label="أغنية مميزة"
            className="relative mb-10 overflow-hidden rounded-3xl border border-white/[0.08] bg-[#101117]"
          >
            {spotlightSong.coverImage && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden"
              >
                <img
                  src={spotlightSong.coverImage}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="h-full w-full scale-125 object-cover opacity-30 blur-3xl saturate-125"
                />
                <div className="absolute inset-0 bg-gradient-to-l from-[#0a0b10]/95 via-[#0a0b10]/80 to-[#0a0b10]/45" />
              </div>
            )}

            <div className="relative flex flex-col items-center gap-6 p-6 sm:flex-row sm:items-center sm:gap-8 sm:p-8 lg:p-10">
              <button
                type="button"
                onClick={() => onSelectSong(spotlightSong.id)}
                className="group w-40 shrink-0 overflow-hidden rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.75)] ring-1 ring-white/[0.14] focus-visible:ring-2 focus-visible:ring-[#6BABE9] focus-visible:outline-none sm:w-48 lg:w-52"
              >
                <SongCover
                  src={spotlightSong.coverImage}
                  title={spotlightSong.title}
                  eager
                />
              </button>

              <div className="flex min-w-0 flex-1 flex-col items-center text-center sm:items-start sm:text-right">
                <span className="text-xs font-semibold tracking-wide text-[#6BABE9]">
                  اختيار مميز
                </span>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white [text-wrap:balance] sm:text-4xl lg:text-5xl">
                  {spotlightSong.title}
                </h2>
                <p
                  dir="auto"
                  className="mt-2 text-sm font-medium text-slate-300 sm:text-base"
                >
                  {spotlightSong.artist}
                </p>

                {spotlightPreview.chorus && (
                  <div className="mt-4 space-y-1 font-lyrics text-base font-medium sm:text-lg">
                    <p className="font-bold text-[#E4322B]">
                      {spotlightPreview.chorus}
                    </p>
                    {spotlightPreview.nextLine && (
                      <p className="text-[#6BABE9]">
                        {spotlightPreview.nextLine}
                      </p>
                    )}
                  </div>
                )}

                <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:justify-start">
                  <button
                    type="button"
                    onClick={() => onSelectSong(spotlightSong.id)}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-bold whitespace-nowrap text-[#070709] transition-colors duration-150 hover:bg-slate-200 focus-visible:ring-2 focus-visible:ring-[#6BABE9] focus-visible:outline-none"
                  >
                    <span>اقرأ الكلمات</span>
                    <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>

                  {spotlightSongs.length > 1 && (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          setSpotlightIndex(
                            (current) =>
                              (current - 1 + spotlightSongs.length) %
                              spotlightSongs.length,
                          )
                        }
                        aria-label="الأغنية المميزة السابقة"
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.14] bg-black/35 text-slate-200 backdrop-blur-sm transition-colors hover:border-white/30 hover:bg-white/[0.1] hover:text-white focus-visible:ring-2 focus-visible:ring-[#6BABE9] focus-visible:outline-none"
                      >
                        <ChevronRight className="h-5 w-5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setSpotlightIndex(
                            (current) => (current + 1) % spotlightSongs.length,
                          )
                        }
                        aria-label="الأغنية المميزة التالية"
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.14] bg-black/35 text-slate-200 backdrop-blur-sm transition-colors hover:border-white/30 hover:bg-white/[0.1] hover:text-white focus-visible:ring-2 focus-visible:ring-[#6BABE9] focus-visible:outline-none"
                      >
                        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {!isLibraryEmpty && visibleArtistFilters.length > 1 && (
          <div
            role="tablist"
            aria-label="تصفية حسب الفنان"
            className="no-scrollbar mb-7 flex items-center gap-2 overflow-x-auto pb-1"
          >
            {visibleArtistFilters.map((filter) => {
              const isSelected = activeArtist === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveArtist(filter.id)}
                  className={`min-h-[40px] shrink-0 rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-[#6BABE9] focus-visible:outline-none ${
                    isSelected
                      ? 'bg-white text-[#070709]'
                      : 'bg-[#14151c] text-slate-300 hover:bg-[#1c1e28] hover:text-white'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        )}

        <section aria-label="قائمة الأغاني">
          {(hasSearchQuery || activeArtist !== 'all') &&
          filteredSongs.length === 0 ? (
            <div className="mx-auto my-8 max-w-md rounded-3xl border border-white/[0.08] bg-[#111218]/90 px-8 py-14 text-center">
              <SearchX
                className="mx-auto h-9 w-9 stroke-[1.5] text-[#6BABE9]"
                aria-hidden="true"
              />
              <h2 className="mt-5 text-2xl font-bold text-white">
                لا توجد نتائج مطابقة
              </h2>
              <p className="mt-2.5 text-base leading-relaxed text-slate-400">
                {hasSearchQuery
                  ? `لم نجد أي أغنية أو فنان يطابق «${trimmedQuery}». جرّب البحث بكلمات أخرى.`
                  : 'لا توجد أغانٍ مطابقة لهذا التصنيف حالياً.'}
              </p>
              <button
                type="button"
                onClick={handleResetAll}
                className="mt-7 inline-flex min-h-[44px] items-center justify-center rounded-full bg-white px-6 py-2.5 text-sm font-bold whitespace-nowrap text-[#070709] transition-colors duration-150 hover:bg-slate-200 focus-visible:ring-2 focus-visible:ring-[#6BABE9] focus-visible:outline-none"
              >
                عرض كل الأغاني
              </button>
            </div>
          ) : isLibraryEmpty ? (
            <div className="mx-auto my-12 max-w-md rounded-3xl border border-white/[0.08] bg-[#111218]/90 px-8 py-16 text-center">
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
            <>
              <div className="mb-5 flex items-baseline justify-between">
                <h2 className="text-xl font-bold text-white sm:text-2xl">
                  {hasSearchQuery ? 'نتائج البحث' : 'مكتبة الأغاني'}
                </h2>
                <span className="text-sm tabular-nums text-slate-400">
                  {formatSongCount(filteredSongs.length)}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 sm:gap-5 xl:grid-cols-5">
                {filteredSongs.slice(0, visibleCount).map((song) => (
                  <button
                    key={song.id}
                    type="button"
                    onClick={() => onSelectSong(song.id)}
                    className="group flex flex-col rounded-2xl border border-white/[0.05] bg-[#111218]/90 p-3 text-right transition-all duration-200 hover:border-white/[0.13] hover:bg-[#191b24] focus-visible:ring-2 focus-visible:ring-[#6BABE9] focus-visible:outline-none"
                  >
                    <div className="relative overflow-hidden rounded-xl shadow-[0_10px_28px_rgba(0,0,0,0.55)]">
                      <SongCover src={song.coverImage} title={song.title} />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-2.5 left-2.5 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-[#6BABE9] text-[#070709] opacity-0 shadow-lg shadow-black/60 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100"
                      >
                        <FileText className="h-4 w-4 stroke-[2.2]" />
                      </div>
                    </div>

                    <div className="mt-3 min-w-0">
                      <h3 className="truncate text-[15px] font-bold text-white transition-colors duration-150 group-hover:text-[#6BABE9] sm:text-base">
                        {song.title}
                      </h3>
                      <p
                        dir="auto"
                        className="mt-0.5 truncate text-xs text-slate-400 sm:text-[13px]"
                      >
                        {song.artist}
                      </p>
                    </div>
                  </button>
                ))}
              </div>

              {filteredSongs.length > visibleCount && (
                <div className="mt-10 flex flex-col items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + 60)}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-white/[0.14] bg-[#14151c] px-8 py-2.5 text-sm font-bold text-white transition-colors duration-150 hover:border-white/30 hover:bg-[#1d1f2a] focus-visible:ring-2 focus-visible:ring-[#6BABE9] focus-visible:outline-none"
                  >
                    عرض المزيد ({filteredSongs.length - visibleCount} أغنية متبقية)
                  </button>
                </div>
              )}
            </>
          )}
        </section>
      </main>
    </div>
  );
}
