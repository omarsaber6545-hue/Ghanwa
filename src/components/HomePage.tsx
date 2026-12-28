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
import { THEMES, type ThemeId } from '../theme/themes';
import { matchesSearchQuery, normalizeArabic } from '../utils/arabicSearch';
import { SongCover } from './SongCover';
import { StyleSwitcher } from './StyleSwitcher';

interface HomePageProps {
  songs: Song[];
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSelectSong: (songId: string) => void;
  activeTheme: ThemeId;
  onSelectTheme: (themeId: ThemeId) => void;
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
  { id: 'tamer-ashour', label: 'تامر عاشور', matchers: ['تامر عاشور', 'tamer ashour'] },
  { id: 'elissa', label: 'إليسا', matchers: ['إليسا', 'elissa'] },
  { id: 'cairokee', label: 'كايروكي', matchers: ['كايروكي', 'cairokee'] },
  { id: 'bahaa-sultan', label: 'بهاء سلطان', matchers: ['بهاء سلطان', 'bahaa sultan'] },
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
  activeTheme,
  onSelectTheme,
}: HomePageProps) {
  const theme = THEMES[activeTheme];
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
      if (!matchesQuery) return false;

      if (!selectedFilter || selectedFilter.id === 'all') return true;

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

  const prevSpotlight = () =>
    setSpotlightIndex(
      (current) =>
        (current - 1 + spotlightSongs.length) % spotlightSongs.length,
    );
  const nextSpotlight = () =>
    setSpotlightIndex((current) => (current + 1) % spotlightSongs.length);

  const visibleSongs = filteredSongs.slice(0, visibleCount);

  return (
    <div className="flex flex-1 flex-col">
      <header className={`sticky top-0 z-30 ${theme.headerClass}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:gap-8 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={handleResetAll}
            className="flex shrink-0 flex-col items-start text-right focus-visible:ring-2 focus-visible:ring-[#6BABE9] focus-visible:outline-none"
          >
            <h1
              dir="ltr"
              className={`text-2xl leading-none font-extrabold tracking-[-0.03em] whitespace-nowrap sm:text-3xl ${theme.brandTitleClass} ${
                activeTheme === 'editorial'
                  ? 'font-[var(--font-serif-ar)] tracking-normal'
                  : ''
              }`}
            >
              Ghanwa
            </h1>
            <span
              className={`mt-0.5 font-lyrics text-xs leading-none ${theme.brandSubClass}`}
            >
              غنوة
            </span>
          </button>

          <div className="relative flex-1 max-w-xl">
            <label htmlFor="song-search" className="sr-only">
              ابحث باسم الأغنية أو الفنان
            </label>
            <Search
              aria-hidden="true"
              className={`pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 sm:h-5 sm:w-5 ${theme.searchIconClass}`}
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
              className={`h-11 w-full pr-11 pl-11 text-sm transition-all duration-150 focus:outline-none sm:h-12 sm:pr-12 sm:text-[15px] ${theme.searchInputClass}`}
            />
            {hasSearchQuery && (
              <button
                type="button"
                onClick={() => {
                  onSearchChange('');
                  inputRef.current?.focus();
                }}
                aria-label="مسح نص البحث"
                className={`absolute top-1/2 left-1.5 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full transition-colors focus-visible:ring-2 focus-visible:outline-none ${
                  theme.isLight
                    ? 'text-[#57534E] hover:bg-black/[0.06] hover:text-[#1C1917]'
                    : 'text-slate-400 hover:bg-white/[0.08] hover:text-white'
                }`}
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div
            className={`hidden shrink-0 text-sm tabular-nums whitespace-nowrap md:block ${theme.textMuted}`}
          >
            {formatSongCount(songs.length)}
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 pt-6 pb-20 sm:px-6 sm:pt-8 lg:px-8">
        <StyleSwitcher
          activeTheme={activeTheme}
          onSelectTheme={onSelectTheme}
        />

        {showSpotlight && spotlightSong && spotlightPreview && (
          <>
            {activeTheme === 'vinyl' && (
              <section
                aria-label="أغنية مميزة"
                className="relative mb-10 overflow-hidden rounded-2xl border border-white/[0.09] bg-[#111116]"
              >
                <div className="grid items-center gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:p-10">
                  <div className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-right">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#E3B355]">
                      <span>اختيار الاستوديو</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums text-zinc-400">
                        0{safeSpotlightIndex + 1} / 0{spotlightSongs.length}
                      </span>
                    </div>

                    <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white [text-wrap:balance] sm:text-4xl lg:text-5xl">
                      {spotlightSong.title}
                    </h2>
                    <p
                      dir="auto"
                      className="mt-2 text-sm font-medium text-zinc-300 sm:text-base"
                    >
                      {spotlightSong.artist}
                    </p>

                    {spotlightPreview.chorus && (
                      <div className="mt-5 space-y-1.5 border-y border-white/[0.08] py-4 font-lyrics text-base font-medium sm:text-lg">
                        <p className={theme.lyricChorusClass}>
                          {spotlightPreview.chorus}
                        </p>
                        {spotlightPreview.nextLine && (
                          <p className={theme.lyricVerseClass}>
                            {spotlightPreview.nextLine}
                          </p>
                        )}
                      </div>
                    )}

                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                      <button
                        type="button"
                        onClick={() => onSelectSong(spotlightSong.id)}
                        className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-bold whitespace-nowrap transition-colors duration-150 focus-visible:ring-2 focus-visible:outline-none ${theme.primaryButton}`}
                      >
                        <span>اقرأ الكلمات</span>
                        <ArrowLeft
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                      </button>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={prevSpotlight}
                          aria-label="الأغنية المميزة السابقة"
                          className={`flex h-11 w-11 items-center justify-center rounded-xl transition-colors focus-visible:ring-2 focus-visible:outline-none ${theme.secondaryButton}`}
                        >
                          <ChevronRight className="h-5 w-5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={nextSpotlight}
                          aria-label="الأغنية المميزة التالية"
                          className={`flex h-11 w-11 items-center justify-center rounded-xl transition-colors focus-visible:ring-2 focus-visible:outline-none ${theme.secondaryButton}`}
                        >
                          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-center lg:col-span-5 lg:justify-end">
                    <button
                      type="button"
                      onClick={() => onSelectSong(spotlightSong.id)}
                      className="group relative flex items-center pl-10 sm:pl-14 focus-visible:outline-none"
                    >
                      <div
                        aria-hidden="true"
                        className="vinyl-grooves absolute left-0 flex h-40 w-40 items-center justify-center rounded-full border border-white/10 shadow-[0_18px_40px_rgba(0,0,0,0.85)] transition-transform duration-300 group-hover:-translate-x-2 sm:h-52 sm:w-52"
                      >
                        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#E3B355] sm:h-16 sm:w-16">
                          <div className="h-3.5 w-3.5 rounded-full bg-[#09090B]" />
                        </div>
                      </div>
                      <div className="relative z-10 w-44 overflow-hidden rounded-xl shadow-[0_24px_56px_rgba(0,0,0,0.85)] ring-1 ring-white/15 transition-transform duration-200 group-hover:scale-[1.02] sm:w-56">
                        <SongCover
                          src={spotlightSong.coverImage}
                          title={spotlightSong.title}
                          eager
                        />
                      </div>
                    </button>
                  </div>
                </div>
              </section>
            )}

            {activeTheme === 'editorial' && (
              <section
                aria-label="أغنية مميزة"
                className="mb-10 border-y-2 border-[#1C1917] bg-[#FCFBF8] px-5 py-7 sm:px-8 sm:py-10"
              >
                <div className="grid items-center gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-4">
                    <button
                      type="button"
                      onClick={() => onSelectSong(spotlightSong.id)}
                      className="mx-auto block w-52 overflow-hidden border border-[#1C1917]/20 bg-[#EFEAE0] p-2 transition-transform duration-200 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[#1C1917] focus-visible:outline-none sm:w-64 lg:mx-0"
                    >
                      <SongCover
                        src={spotlightSong.coverImage}
                        title={spotlightSong.title}
                        eager
                      />
                    </button>
                  </div>

                  <div className="flex flex-col items-center text-center lg:col-span-8 lg:items-start lg:text-right">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#6B655E]">
                      <span className="text-[#9A2C25]">المختارة الأولى</span>
                      <span aria-hidden="true">/</span>
                      <span className="tabular-nums">
                        العدد 0{safeSpotlightIndex + 1} من 0
                        {spotlightSongs.length}
                      </span>
                    </div>

                    <h2 className="mt-3 font-[var(--font-serif-ar)] text-4xl font-bold leading-tight text-[#1C1917] [text-wrap:balance] sm:text-5xl lg:text-6xl">
                      {spotlightSong.title}
                    </h2>
                    <p
                      dir="auto"
                      className="mt-2 text-base font-semibold text-[#57534E]"
                    >
                      {spotlightSong.artist}
                    </p>

                    {spotlightPreview.chorus && (
                      <blockquote className="mt-5 w-full border-y border-[#1C1917]/15 py-4 font-[var(--font-serif-ar)] text-xl leading-relaxed sm:text-2xl">
                        <p className="font-bold text-[#B91C1C]">
                          «{spotlightPreview.chorus}»
                        </p>
                        {spotlightPreview.nextLine && (
                          <p className="mt-1 text-[#1E4B7A]">
                            {spotlightPreview.nextLine}
                          </p>
                        )}
                      </blockquote>
                    )}

                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                      <button
                        type="button"
                        onClick={() => onSelectSong(spotlightSong.id)}
                        className={`inline-flex min-h-[44px] items-center gap-2 rounded-none px-6 py-2.5 text-sm font-bold whitespace-nowrap transition-colors duration-150 focus-visible:ring-2 focus-visible:outline-none ${theme.primaryButton}`}
                      >
                        <span>قراءة النص الكامل</span>
                        <ArrowLeft
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                      </button>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={prevSpotlight}
                          aria-label="الأغنية المميزة السابقة"
                          className={`flex h-11 w-11 items-center justify-center rounded-none transition-colors focus-visible:ring-2 focus-visible:outline-none ${theme.secondaryButton}`}
                        >
                          <ChevronRight className="h-5 w-5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={nextSpotlight}
                          aria-label="الأغنية المميزة التالية"
                          className={`flex h-11 w-11 items-center justify-center rounded-none transition-colors focus-visible:ring-2 focus-visible:outline-none ${theme.secondaryButton}`}
                        >
                          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {(activeTheme === 'cinema' || activeTheme === 'midnight') && (
              <section
                aria-label="أغنية مميزة"
                className={`relative mb-10 overflow-hidden rounded-3xl ${
                  activeTheme === 'cinema'
                    ? 'border border-white/[0.1] bg-[#130F1B]'
                    : 'border border-white/[0.08] bg-[#101117]'
                }`}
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
                      className={`h-full w-full scale-125 object-cover blur-3xl saturate-125 ${
                        activeTheme === 'cinema' ? 'opacity-40' : 'opacity-30'
                      }`}
                    />
                    <div
                      className={`absolute inset-0 ${
                        activeTheme === 'cinema'
                          ? 'bg-gradient-to-l from-[#0B0910]/95 via-[#0B0910]/75 to-[#0B0910]/35'
                          : 'bg-gradient-to-l from-[#0a0b10]/95 via-[#0a0b10]/80 to-[#0a0b10]/45'
                      }`}
                    />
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
                    <span
                      className={`text-xs font-semibold tracking-wide ${theme.accentText}`}
                    >
                      {activeTheme === 'cinema' ? 'العرض الرئيسي' : 'اختيار مميز'}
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
                        <p className={theme.lyricChorusClass}>
                          {spotlightPreview.chorus}
                        </p>
                        {spotlightPreview.nextLine && (
                          <p className={theme.lyricVerseClass}>
                            {spotlightPreview.nextLine}
                          </p>
                        )}
                      </div>
                    )}

                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:justify-start">
                      <button
                        type="button"
                        onClick={() => onSelectSong(spotlightSong.id)}
                        className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 py-2.5 text-sm font-bold whitespace-nowrap transition-colors duration-150 focus-visible:ring-2 focus-visible:outline-none ${theme.primaryButton}`}
                      >
                        <span>اقرأ الكلمات</span>
                        <ArrowLeft
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                      </button>

                      {spotlightSongs.length > 1 && (
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={prevSpotlight}
                            aria-label="الأغنية المميزة السابقة"
                            className={`flex h-11 w-11 items-center justify-center rounded-full backdrop-blur-sm transition-colors focus-visible:ring-2 focus-visible:outline-none ${theme.secondaryButton}`}
                          >
                            <ChevronRight
                              className="h-5 w-5"
                              aria-hidden="true"
                            />
                          </button>
                          <button
                            type="button"
                            onClick={nextSpotlight}
                            aria-label="الأغنية المميزة التالية"
                            className={`flex h-11 w-11 items-center justify-center rounded-full backdrop-blur-sm transition-colors focus-visible:ring-2 focus-visible:outline-none ${theme.secondaryButton}`}
                          >
                            <ChevronLeft
                              className="h-5 w-5"
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </section>
            )}
          </>
        )}

        {!isLibraryEmpty && visibleArtistFilters.length > 1 && (
          <div
            role="tablist"
            aria-label="تصفية حسب الفنان"
            className="no-scrollbar mb-7 flex items-center gap-2 overflow-x-auto pb-1"
          >
            {visibleArtistFilters.map((filter) => {
              const isSelected = activeArtist === filter.id;
              const radius =
                activeTheme === 'editorial'
                  ? 'rounded-none'
                  : activeTheme === 'vinyl'
                    ? 'rounded-lg'
                    : 'rounded-full';
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveArtist(filter.id)}
                  className={`min-h-[40px] shrink-0 px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:ring-2 focus-visible:outline-none ${radius} ${
                    isSelected ? theme.tabActive : theme.tabInactive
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
            <div
              className={`mx-auto my-8 max-w-md px-8 py-14 text-center ${
                activeTheme === 'editorial' ? 'rounded-none' : 'rounded-3xl'
              } ${theme.surfaceClass}`}
            >
              <SearchX
                className={`mx-auto h-9 w-9 stroke-[1.5] ${theme.accentText}`}
                aria-hidden="true"
              />
              <h2 className={`mt-5 text-2xl font-bold ${theme.textPrimary}`}>
                لا توجد نتائج مطابقة
              </h2>
              <p
                className={`mt-2.5 text-base leading-relaxed ${theme.textMuted}`}
              >
                {hasSearchQuery
                  ? `لم نجد أي أغنية أو فنان يطابق «${trimmedQuery}». جرّب البحث بكلمات أخرى.`
                  : 'لا توجد أغانٍ مطابقة لهذا التصنيف حالياً.'}
              </p>
              <button
                type="button"
                onClick={handleResetAll}
                className={`mt-7 inline-flex min-h-[44px] items-center justify-center px-6 py-2.5 text-sm font-bold whitespace-nowrap transition-colors duration-150 focus-visible:ring-2 focus-visible:outline-none ${
                  activeTheme === 'editorial' ? 'rounded-none' : 'rounded-full'
                } ${theme.primaryButton}`}
              >
                عرض كل الأغاني
              </button>
            </div>
          ) : isLibraryEmpty ? (
            <div
              className={`mx-auto my-12 max-w-md px-8 py-16 text-center ${
                activeTheme === 'editorial' ? 'rounded-none' : 'rounded-3xl'
              } ${theme.surfaceClass}`}
            >
              <Music2
                className={`mx-auto h-9 w-9 stroke-[1.5] ${theme.accentText}`}
                aria-hidden="true"
              />
              <h2 className={`mt-5 text-2xl font-bold ${theme.textPrimary}`}>
                لا توجد أغاني مضافة بعد
              </h2>
              <p
                className={`mt-2.5 text-base leading-relaxed ${theme.textMuted}`}
              >
                لم تتم إضافة أي أغاني حتى الآن. ستظهر الأغاني وكلماتها هنا فور
                إضافتها.
              </p>
            </div>
          ) : (
            <>
              <div className="mb-5 flex items-baseline justify-between">
                <h2
                  className={`text-xl font-bold sm:text-2xl ${theme.textPrimary} ${
                    activeTheme === 'editorial'
                      ? 'font-[var(--font-serif-ar)] text-2xl sm:text-3xl'
                      : ''
                  }`}
                >
                  {hasSearchQuery ? 'نتائج البحث' : 'مكتبة الأغاني'}
                </h2>
                <span className={`text-sm tabular-nums ${theme.textMuted}`}>
                  {formatSongCount(filteredSongs.length)}
                </span>
              </div>

              {/* STYLE 1: VINYL SLEEVE GRID */}
              {activeTheme === 'vinyl' && (
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 sm:gap-5 xl:grid-cols-5">
                  {visibleSongs.map((song) => (
                    <button
                      key={song.id}
                      type="button"
                      onClick={() => onSelectSong(song.id)}
                      className="group flex flex-col rounded-xl border border-white/[0.07] bg-[#121216] p-3 text-right transition-all duration-200 hover:border-[#E3B355]/45 hover:bg-[#17171D] focus-visible:ring-2 focus-visible:ring-[#E3B355] focus-visible:outline-none"
                    >
                      <div className="relative pl-3">
                        <div
                          aria-hidden="true"
                          className="vinyl-grooves absolute top-2 bottom-2 left-0 w-10 rounded-full border border-white/10 transition-transform duration-200 group-hover:-translate-x-1.5"
                        >
                          <div className="absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 rounded-full bg-[#E3B355]/85" />
                        </div>
                        <div className="relative z-10 overflow-hidden rounded-lg shadow-[0_12px_28px_rgba(0,0,0,0.65)] ring-1 ring-white/[0.08]">
                          <SongCover src={song.coverImage} title={song.title} />
                        </div>
                      </div>

                      <div className="mt-3.5 min-w-0">
                        <h3 className="truncate text-[15px] font-bold text-zinc-50 transition-colors duration-150 group-hover:text-[#E3B355] sm:text-base">
                          {song.title}
                        </h3>
                        <p
                          dir="auto"
                          className="mt-0.5 truncate text-xs text-zinc-400 sm:text-[13px]"
                        >
                          {song.artist}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {/* STYLE 2: EDITORIAL ARCHIVAL 2-COLUMN DIRECTORY */}
              {activeTheme === 'editorial' && (
                <div className="grid grid-cols-1 border-t border-[#1C1917]/20 lg:grid-cols-2 lg:gap-x-8">
                  {visibleSongs.map((song, idx) => {
                    const chorus = Array.isArray(song.chorusLine)
                      ? song.chorusLine[0]
                      : song.chorusLine;
                    return (
                      <button
                        key={song.id}
                        type="button"
                        onClick={() => onSelectSong(song.id)}
                        className="group flex items-center gap-4 border-b border-[#1C1917]/15 py-4 text-right transition-colors duration-150 hover:bg-[#EFEAE0]/70 focus-visible:ring-2 focus-visible:ring-[#1C1917] focus-visible:outline-none sm:px-2"
                      >
                        <span className="w-8 shrink-0 text-xs font-bold tabular-nums text-[#78716C]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <div className="h-16 w-16 shrink-0 overflow-hidden border border-[#1C1917]/15 bg-[#EFEAE0]">
                          <SongCover src={song.coverImage} title={song.title} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-baseline gap-2">
                            <h3 className="truncate font-[var(--font-serif-ar)] text-xl font-bold text-[#1C1917] transition-colors group-hover:text-[#9A2C25]">
                              {song.title}
                            </h3>
                            {song.englishTitle && (
                              <span
                                dir="ltr"
                                className="hidden truncate text-xs text-[#78716C] sm:inline"
                              >
                                {song.englishTitle}
                              </span>
                            )}
                          </div>
                          <p
                            dir="auto"
                            className="mt-0.5 truncate text-xs font-semibold text-[#57534E]"
                          >
                            {song.artist}
                          </p>
                          {chorus && (
                            <p className="mt-1 truncate font-lyrics text-xs text-[#9A2C25]/85">
                              {chorus}
                            </p>
                          )}
                        </div>
                        <ArrowLeft
                          className="h-4 w-4 shrink-0 text-[#78716C] transition-transform duration-150 group-hover:-translate-x-1 group-hover:text-[#1C1917]"
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>
              )}

              {/* STYLE 3: CINEMA FULL-BLEED POSTER GRID */}
              {activeTheme === 'cinema' && (
                <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 sm:gap-5 xl:grid-cols-5">
                  {visibleSongs.map((song) => (
                    <button
                      key={song.id}
                      type="button"
                      onClick={() => onSelectSong(song.id)}
                      className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#161320] text-right shadow-[0_14px_34px_rgba(0,0,0,0.6)] transition-all duration-200 hover:-translate-y-1 hover:border-[#F0524B]/50 focus-visible:ring-2 focus-visible:ring-[#E4322B] focus-visible:outline-none"
                    >
                      {song.coverImage ? (
                        <img
                          src={song.coverImage}
                          alt={`غلاف أغنية ${song.title}`}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-[#1A1626] text-slate-400">
                          <Music2 className="h-10 w-10" aria-hidden="true" />
                        </div>
                      )}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/35 to-transparent"
                      />
                      <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4">
                        <h3 className="truncate text-[15px] font-extrabold text-white transition-colors group-hover:text-[#F87171] sm:text-base">
                          {song.title}
                        </h3>
                        <p
                          dir="auto"
                          className="mt-0.5 truncate text-xs font-medium text-slate-300"
                        >
                          {song.artist}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {/* STYLE 4: REFINED MIDNIGHT STARRY GRID */}
              {activeTheme === 'midnight' && (
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 sm:gap-5 xl:grid-cols-5">
                  {visibleSongs.map((song) => (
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
              )}

              {filteredSongs.length > visibleCount && (
                <div className="mt-10 flex flex-col items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + 60)}
                    className={`inline-flex min-h-[44px] items-center justify-center px-8 py-2.5 text-sm font-bold transition-colors duration-150 focus-visible:ring-2 focus-visible:outline-none ${
                      activeTheme === 'editorial'
                        ? 'rounded-none'
                        : activeTheme === 'vinyl'
                          ? 'rounded-xl'
                          : 'rounded-full'
                    } ${theme.secondaryButton}`}
                  >
                    عرض المزيد ({filteredSongs.length - visibleCount} أغنية
                    متبقية)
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
