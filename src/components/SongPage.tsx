import { useState } from 'react';
import { ArrowRight, Check, Copy, Minus, Plus } from 'lucide-react';
import type { LyricLine, Song } from '../data/songs';
import { THEMES, type ThemeId } from '../theme/themes';
import { normalizeArabic } from '../utils/arabicSearch';
import { SongCover } from './SongCover';
import { StyleSwitcher } from './StyleSwitcher';

interface SongPageProps {
  song: Song;
  onBack: () => void;
  activeTheme: ThemeId;
  onSelectTheme: (themeId: ThemeId) => void;
}

const FONT_SCALES = [
  'text-lg leading-[1.95] sm:text-xl sm:leading-[2]',
  'text-xl leading-[1.95] sm:text-2xl sm:leading-[2] md:text-[1.75rem]',
  'text-2xl leading-[2] sm:text-3xl sm:leading-[2.05] md:text-[2.15rem]',
] as const;

function matchesAnyChorus(text: string, normalizedChoruses: string[]): boolean {
  if (normalizedChoruses.length === 0) return false;
  const normalizedLine = normalizeArabic(text);
  return normalizedChoruses.some((chorus) => normalizedLine.includes(chorus));
}

function resolveLine(
  entry: string | LyricLine,
  normalizedChoruses: string[],
): { text: string; isChorus: boolean } {
  if (typeof entry === 'string') {
    return {
      text: entry,
      isChorus: matchesAnyChorus(entry, normalizedChoruses),
    };
  }
  return {
    text: entry.text,
    isChorus: Boolean(
      entry.isChorus || matchesAnyChorus(entry.text, normalizedChoruses),
    ),
  };
}

export function SongPage({
  song,
  onBack,
  activeTheme,
  onSelectTheme,
}: SongPageProps) {
  const theme = THEMES[activeTheme];
  const [fontScaleIndex, setFontScaleIndex] = useState(1);
  const [copied, setCopied] = useState(false);

  const normalizedChoruses = (
    Array.isArray(song.chorusLine)
      ? song.chorusLine
      : song.chorusLine
        ? [song.chorusLine]
        : []
  )
    .map((line) => normalizeArabic(line))
    .filter((line) => line.length > 0);

  const handleCopyLyrics = async () => {
    const plainLyrics = song.lyrics
      .map((entry) => (typeof entry === 'string' ? entry : entry.text))
      .join('\n');

    try {
      await navigator.clipboard.writeText(plainLyrics);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const buttonRadius =
    activeTheme === 'editorial'
      ? 'rounded-none'
      : activeTheme === 'vinyl'
        ? 'rounded-xl'
        : 'rounded-full';

  const renderListenLinks = (alignClass: string) =>
    (song.youtubeUrl || song.spotifyUrl) && (
      <div className={`mt-6 flex flex-wrap items-center gap-3 ${alignClass}`}>
        {song.youtubeUrl && (
          <a
            href={song.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            dir="ltr"
            className={`inline-flex min-h-[44px] items-center gap-2.5 px-5 py-2.5 text-sm font-semibold whitespace-nowrap transition-all duration-150 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[#E4322B] focus-visible:outline-none ${buttonRadius} ${
              theme.isLight
                ? 'border border-[#B91C1C]/35 bg-[#B91C1C]/10 text-[#1C1917] hover:bg-[#B91C1C]/15'
                : 'border border-[#E4322B]/45 bg-[#E4322B]/14 text-white backdrop-blur-sm hover:border-[#E4322B]/80 hover:bg-[#E4322B]/25'
            }`}
          >
            <svg
              className="h-4 w-4 shrink-0 text-[#E4322B]"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
            </svg>
            <span>Listen on YouTube</span>
          </a>
        )}
        {song.spotifyUrl && (
          <a
            href={song.spotifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            dir="ltr"
            className={`inline-flex min-h-[44px] items-center gap-2.5 px-5 py-2.5 text-sm font-semibold whitespace-nowrap transition-all duration-150 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[#1DB954] focus-visible:outline-none ${buttonRadius} ${
              theme.isLight
                ? 'border border-[#15803D]/35 bg-[#15803D]/10 text-[#1C1917] hover:bg-[#15803D]/15'
                : 'border border-[#1DB954]/45 bg-[#1DB954]/14 text-white backdrop-blur-sm hover:border-[#1DB954]/80 hover:bg-[#1DB954]/25'
            }`}
          >
            <svg
              className="h-4 w-4 shrink-0 text-[#1DB954]"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0Zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02Zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2Zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.72 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3Z" />
            </svg>
            <span>Listen on Spotify</span>
          </a>
        )}
      </div>
    );

  const renderLyricsToolbar = () => (
    <div
      className={`my-8 flex flex-wrap items-center justify-between gap-4 border-y py-3 ${theme.borderSubtle}`}
    >
      <h2 className={`text-sm font-bold ${theme.textSecondary}`}>
        كلمات الأغنية
      </h2>

      {song.lyrics.length > 0 && (
        <div className="flex items-center gap-2">
          <div
            className={`flex items-center p-1 ${buttonRadius} ${theme.surfaceClass}`}
            role="group"
            aria-label="حجم خط الكلمات"
          >
            <button
              type="button"
              onClick={() =>
                setFontScaleIndex((current) => Math.max(0, current - 1))
              }
              disabled={fontScaleIndex === 0}
              aria-label="تصغير خط الكلمات"
              className={`flex h-9 w-9 items-center justify-center transition-colors disabled:cursor-not-allowed disabled:opacity-35 focus-visible:ring-2 focus-visible:outline-none ${buttonRadius} ${
                theme.isLight
                  ? 'text-[#44403C] hover:bg-black/[0.06] hover:text-[#1C1917]'
                  : 'text-slate-300 hover:bg-white/[0.08] hover:text-white'
              }`}
            >
              <Minus className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() =>
                setFontScaleIndex((current) =>
                  Math.min(FONT_SCALES.length - 1, current + 1),
                )
              }
              disabled={fontScaleIndex === FONT_SCALES.length - 1}
              aria-label="تكبير خط الكلمات"
              className={`flex h-9 w-9 items-center justify-center transition-colors disabled:cursor-not-allowed disabled:opacity-35 focus-visible:ring-2 focus-visible:outline-none ${buttonRadius} ${
                theme.isLight
                  ? 'text-[#44403C] hover:bg-black/[0.06] hover:text-[#1C1917]'
                  : 'text-slate-300 hover:bg-white/[0.08] hover:text-white'
              }`}
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleCopyLyrics}
            className={`inline-flex min-h-[44px] items-center gap-2 px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:ring-2 focus-visible:outline-none ${buttonRadius} ${theme.secondaryButton}`}
          >
            {copied ? (
              <>
                <Check
                  className={`h-4 w-4 shrink-0 ${theme.accentText}`}
                  aria-hidden="true"
                />
                <span>تم النسخ</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>نسخ الكلمات</span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );

  const renderLyricsBody = (alignClass: string) => (
    <section aria-label="كلمات الأغنية" className={`py-2 ${alignClass}`}>
      {song.lyrics.length === 0 ? (
        <p className={`py-10 text-base ${theme.textMuted}`}>
          لا تتوفر كلمات لهذه الأغنية بعد.
        </p>
      ) : (
        <div
          className={`space-y-3 font-medium tracking-[0.005em] transition-all duration-150 ${
            activeTheme === 'editorial'
              ? 'font-[var(--font-serif-ar)]'
              : 'font-lyrics'
          } ${FONT_SCALES[fontScaleIndex]}`}
        >
          {song.lyrics.map((entry, index) => {
            const { text, isChorus } = resolveLine(entry, normalizedChoruses);

            if (text.trim().length === 0) {
              return <div key={index} className="h-6" aria-hidden="true" />;
            }

            return (
              <p
                key={index}
                className={
                  isChorus ? theme.lyricChorusClass : theme.lyricVerseClass
                }
              >
                {text}
              </p>
            );
          })}
        </div>
      )}
    </section>
  );

  return (
    <div className="relative flex flex-1 flex-col">
      <header className={`sticky top-0 z-30 ${theme.headerClass}`}>
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onBack}
            className={`inline-flex min-h-[42px] items-center gap-2 px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:ring-2 focus-visible:outline-none ${buttonRadius} ${theme.secondaryButton}`}
          >
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>الرئيسية</span>
          </button>

          <StyleSwitcher
            activeTheme={activeTheme}
            onSelectTheme={onSelectTheme}
            compact
          />

          <button
            type="button"
            onClick={onBack}
            className="hidden shrink-0 flex-col items-end focus-visible:ring-2 focus-visible:outline-none sm:flex"
          >
            <span
              dir="ltr"
              className={`text-xl leading-none font-extrabold tracking-[-0.03em] whitespace-nowrap ${theme.brandTitleClass} ${
                activeTheme === 'editorial'
                  ? 'font-[var(--font-serif-ar)] tracking-normal'
                  : ''
              }`}
            >
              Ghanwa
            </span>
            <span
              className={`mt-0.5 font-lyrics text-[11px] leading-none ${theme.brandSubClass}`}
            >
              غنوة
            </span>
          </button>
        </div>
      </header>

      <div className="relative flex-1">
        {song.coverImage &&
          (activeTheme === 'cinema' || activeTheme === 'midnight') && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[440px] overflow-hidden"
            >
              <img
                src={song.coverImage}
                alt=""
                referrerPolicy="no-referrer"
                className={`h-full w-full scale-125 object-cover blur-3xl saturate-125 ${
                  activeTheme === 'cinema' ? 'opacity-35' : 'opacity-22'
                }`}
              />
              <div
                className={`absolute inset-0 ${
                  activeTheme === 'cinema'
                    ? 'bg-gradient-to-b from-[#0B0910]/25 via-[#0B0910]/75 to-[#0B0910]'
                    : 'bg-gradient-to-b from-[#070709]/30 via-[#070709]/75 to-[#070709]'
                }`}
              />
            </div>
          )}

        {/* VINYL STYLE: Split Studio Layout (Sticky Artwork Sidebar + Wide Manuscript) */}
        {activeTheme === 'vinyl' ? (
          <main className="relative mx-auto w-full max-w-6xl flex-1 px-4 pt-8 pb-20 sm:px-6 lg:px-8">
            <div className="grid items-start gap-10 lg:grid-cols-12">
              <aside className="flex flex-col items-center text-center lg:sticky lg:top-24 lg:col-span-5 lg:items-start lg:text-right">
                <div className="relative flex items-center pl-10">
                  <div
                    aria-hidden="true"
                    className="vinyl-grooves absolute left-0 flex h-44 w-44 items-center justify-center rounded-full border border-white/10 shadow-[0_18px_40px_rgba(0,0,0,0.85)] sm:h-52 sm:w-52"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#E3B355]">
                      <div className="h-3.5 w-3.5 rounded-full bg-[#09090B]" />
                    </div>
                  </div>
                  <div className="relative z-10 w-48 overflow-hidden rounded-xl shadow-[0_24px_64px_rgba(0,0,0,0.85)] ring-1 ring-white/15 sm:w-56">
                    <SongCover src={song.coverImage} title={song.title} eager />
                  </div>
                </div>

                <h1 className="mt-7 text-3xl font-extrabold tracking-tight text-white [text-wrap:balance] sm:text-4xl lg:text-5xl">
                  {song.title}
                </h1>
                {song.englishTitle && (
                  <p
                    className="mt-2 text-sm font-medium tracking-wide text-zinc-400"
                    dir="ltr"
                  >
                    {song.englishTitle}
                  </p>
                )}
                <p
                  className="mt-2.5 text-lg font-semibold text-[#E3B355]"
                  dir="auto"
                >
                  {song.artist}
                </p>

                {renderListenLinks('justify-center lg:justify-start')}
              </aside>

              <div className="lg:col-span-7">
                {renderLyricsToolbar()}
                {renderLyricsBody('text-center lg:text-right')}
              </div>
            </div>
          </main>
        ) : activeTheme === 'editorial' ? (
          /* EDITORIAL STYLE: Archival Literary Book Monograph */
          <main className="relative mx-auto w-full max-w-4xl flex-1 px-4 pt-8 pb-20 sm:px-6 lg:px-8">
            <section className="border-y-2 border-[#1C1917] bg-[#FCFBF8] px-5 py-8 sm:px-10 sm:py-10">
              <div className="flex flex-col items-center gap-7 text-center md:flex-row md:items-center md:text-right">
                <div className="w-48 shrink-0 overflow-hidden border border-[#1C1917]/20 bg-[#EFEAE0] p-2 sm:w-52">
                  <SongCover src={song.coverImage} title={song.title} eager />
                </div>

                <div className="flex flex-1 flex-col items-center md:items-start">
                  <h1 className="font-[var(--font-serif-ar)] text-4xl font-bold leading-tight text-[#1C1917] [text-wrap:balance] sm:text-5xl">
                    {song.title}
                  </h1>
                  {song.englishTitle && (
                    <p
                      className="mt-2 text-sm font-medium tracking-wide text-[#78716C]"
                      dir="ltr"
                    >
                      {song.englishTitle}
                    </p>
                  )}
                  <p
                    className="mt-2.5 text-lg font-bold text-[#9A2C25]"
                    dir="auto"
                  >
                    {song.artist}
                  </p>
                  {renderListenLinks('justify-center md:justify-start')}
                </div>
              </div>
            </section>

            {renderLyricsToolbar()}
            <div className="mx-auto max-w-2xl">
              {renderLyricsBody('text-center')}
            </div>
          </main>
        ) : (
          /* CINEMA & MIDNIGHT STYLES: Centered Stage Showcase */
          <main className="relative mx-auto w-full max-w-4xl flex-1 px-4 pt-10 pb-20 sm:px-6 lg:px-8">
            <section className="flex flex-col items-center gap-8 text-center md:flex-row md:items-end md:gap-10 md:text-right">
              <div className="w-56 shrink-0 overflow-hidden rounded-2xl shadow-[0_24px_64px_rgba(0,0,0,0.8)] ring-1 ring-white/[0.14] sm:w-64">
                <SongCover src={song.coverImage} title={song.title} eager />
              </div>

              <div className="flex flex-1 flex-col items-center md:items-start">
                <h1 className="text-4xl font-extrabold tracking-tight text-white [text-wrap:balance] sm:text-5xl md:text-6xl">
                  {song.title}
                </h1>
                {song.englishTitle && (
                  <p
                    className="mt-2 text-base font-medium tracking-wide text-slate-400"
                    dir="ltr"
                  >
                    {song.englishTitle}
                  </p>
                )}
                <p
                  className="mt-3 text-lg font-semibold text-slate-200 sm:text-xl"
                  dir="auto"
                >
                  {song.artist}
                </p>

                {renderListenLinks('justify-center md:justify-start')}
              </div>
            </section>

            {renderLyricsToolbar()}
            <div className="mx-auto max-w-2xl">
              {renderLyricsBody('text-center')}
            </div>
          </main>
        )}
      </div>
    </div>
  );
}
