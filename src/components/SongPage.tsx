import { useState } from 'react';
import { ArrowRight, Check, Copy, Minus, Plus } from 'lucide-react';
import type { LyricLine, Song } from '../data/songs';
import { normalizeArabic } from '../utils/arabicSearch';
import { SongCover } from './SongCover';

interface SongPageProps {
  song: Song;
  onBack: () => void;
}

const FONT_SCALES = [
  'text-lg leading-[1.9] sm:text-xl sm:leading-[1.95]',
  'text-xl leading-[1.9] sm:text-2xl sm:leading-[1.95] md:text-[1.75rem]',
  'text-2xl leading-[1.95] sm:text-3xl sm:leading-[2] md:text-[2.15rem]',
] as const;

function matchesAnyChorus(text: string, normalizedChoruses: string[]): boolean {
  if (normalizedChoruses.length === 0) {
    return false;
  }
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

export function SongPage({ song, onBack }: SongPageProps) {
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

  return (
    <div className="relative flex flex-1 flex-col">
      <header className="sticky top-0 z-30 border-b border-white/[0.06] bg-[#070709]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#14151c] px-4 py-2 text-sm font-semibold whitespace-nowrap text-slate-200 transition-colors duration-150 hover:bg-[#1e202b] hover:text-white focus-visible:ring-2 focus-visible:ring-[#6BABE9] focus-visible:outline-none"
          >
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>العودة إلى الرئيسية</span>
          </button>

          <button
            type="button"
            onClick={onBack}
            className="flex shrink-0 flex-col items-end focus-visible:ring-2 focus-visible:ring-[#6BABE9] focus-visible:outline-none"
          >
            <span
              dir="ltr"
              className="text-xl leading-none font-extrabold tracking-[-0.03em] whitespace-nowrap text-white sm:text-2xl"
            >
              Ghanwa
            </span>
            <span className="mt-0.5 font-lyrics text-[11px] leading-none text-[#6BABE9]/85">
              غنوة
            </span>
          </button>
        </div>
      </header>

      <div className="relative flex-1">
        {song.coverImage && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[440px] overflow-hidden"
          >
            <img
              src={song.coverImage}
              alt=""
              referrerPolicy="no-referrer"
              className="h-full w-full scale-125 object-cover opacity-22 blur-3xl saturate-125"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#070709]/30 via-[#070709]/75 to-[#070709]" />
          </div>
        )}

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

              {(song.youtubeUrl || song.spotifyUrl) && (
                <div className="mt-7 flex flex-wrap items-center justify-center gap-3 md:justify-start">
                  {song.youtubeUrl && (
                    <a
                      href={song.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      dir="ltr"
                      className="inline-flex min-h-[46px] items-center gap-2.5 rounded-full border border-[#E4322B]/45 bg-[#E4322B]/14 px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-white backdrop-blur-sm transition-all duration-150 hover:-translate-y-0.5 hover:border-[#E4322B]/80 hover:bg-[#E4322B]/25 focus-visible:ring-2 focus-visible:ring-[#E4322B] focus-visible:outline-none"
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
                      className="inline-flex min-h-[46px] items-center gap-2.5 rounded-full border border-[#1DB954]/45 bg-[#1DB954]/14 px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-white backdrop-blur-sm transition-all duration-150 hover:-translate-y-0.5 hover:border-[#1DB954]/80 hover:bg-[#1DB954]/25 focus-visible:ring-2 focus-visible:ring-[#1DB954] focus-visible:outline-none"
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
              )}
            </div>
          </section>

          <div className="my-10 flex flex-wrap items-center justify-between gap-4 border-y border-white/[0.08] py-3">
            <h2 className="text-sm font-bold text-slate-300">كلمات الأغنية</h2>

            {song.lyrics.length > 0 && (
              <div className="flex items-center gap-2">
                <div
                  className="flex items-center rounded-full border border-white/[0.09] bg-[#13141a] p-1"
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
                    className="flex h-9 w-9 items-center justify-center rounded-full text-slate-300 transition-colors hover:bg-white/[0.08] hover:text-white disabled:cursor-not-allowed disabled:opacity-35 focus-visible:ring-2 focus-visible:ring-[#6BABE9] focus-visible:outline-none"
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
                    className="flex h-9 w-9 items-center justify-center rounded-full text-slate-300 transition-colors hover:bg-white/[0.08] hover:text-white disabled:cursor-not-allowed disabled:opacity-35 focus-visible:ring-2 focus-visible:ring-[#6BABE9] focus-visible:outline-none"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleCopyLyrics}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/[0.09] bg-[#13141a] px-4 py-2 text-xs font-semibold whitespace-nowrap text-slate-200 transition-colors duration-150 hover:border-[#6BABE9]/45 hover:text-white focus-visible:ring-2 focus-visible:ring-[#6BABE9] focus-visible:outline-none"
                >
                  {copied ? (
                    <>
                      <Check
                        className="h-4 w-4 shrink-0 text-[#6BABE9]"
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

          <section
            aria-label="كلمات الأغنية"
            className="mx-auto max-w-2xl py-2 text-center"
          >
            {song.lyrics.length === 0 ? (
              <p className="py-10 text-base text-slate-400">
                لا تتوفر كلمات لهذه الأغنية بعد.
              </p>
            ) : (
              <div
                className={`space-y-3 font-lyrics font-medium tracking-[0.005em] transition-all duration-150 ${FONT_SCALES[fontScaleIndex]}`}
              >
                {song.lyrics.map((entry, index) => {
                  const { text, isChorus } = resolveLine(
                    entry,
                    normalizedChoruses,
                  );

                  if (text.trim().length === 0) {
                    return (
                      <div key={index} className="h-6" aria-hidden="true" />
                    );
                  }

                  return (
                    <p
                      key={index}
                      className={
                        isChorus
                          ? 'font-bold text-[#E4322B]'
                          : 'text-[#6BABE9]'
                      }
                    >
                      {text}
                    </p>
                  );
                })}
              </div>
            )}
          </section>
        </main>
      </div>
    </div>
  );
}
