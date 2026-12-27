import { ArrowRight } from 'lucide-react';
import type { LyricLine, Song } from '../data/songs';
import { normalizeArabic } from '../utils/arabicSearch';
import { SongCover } from './SongCover';

interface SongPageProps {
  song: Song;
  onBack: () => void;
}

function resolveLine(
  entry: string | LyricLine,
  normalizedChorus: string,
): { text: string; isChorus: boolean } {
  if (typeof entry === 'string') {
    const isChorus =
      normalizedChorus.length > 0 &&
      normalizeArabic(entry) === normalizedChorus;
    return { text: entry, isChorus };
  }

  const matchesChorus =
    normalizedChorus.length > 0 &&
    normalizeArabic(entry.text) === normalizedChorus;

  return {
    text: entry.text,
    isChorus: Boolean(entry.isChorus || matchesChorus),
  };
}

export function SongPage({ song, onBack }: SongPageProps) {
  const normalizedChorus = song.chorusLine
    ? normalizeArabic(song.chorusLine)
    : '';

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 pt-8 pb-16 sm:px-6 lg:px-8">
      <div>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium whitespace-nowrap text-slate-300 transition-colors duration-150 hover:bg-slate-800/60 hover:text-slate-50 focus-visible:ring-2 focus-visible:ring-[#6BABE9] focus-visible:outline-none"
        >
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>العودة إلى الرئيسية</span>
        </button>
      </div>

      <header className="mt-8 flex flex-col items-center text-center">
        <div className="w-52 overflow-hidden rounded-2xl border border-slate-400/20 sm:w-60">
          <SongCover src={song.coverImage} title={song.title} eager />
        </div>
        <h1 className="mt-7 font-serif-ar text-3xl font-bold text-slate-50 [text-wrap:balance] sm:text-5xl">
          {song.title}
        </h1>
        {song.englishTitle && (
          <p className="mt-1.5 text-sm tracking-wide text-slate-400" dir="ltr">
            {song.englishTitle}
          </p>
        )}
        <p className="mt-2.5 text-lg text-slate-300" dir="auto">
          {song.artist}
        </p>

        {(song.youtubeUrl || song.spotifyUrl) && (
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {song.youtubeUrl && (
              <a
                href={song.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                className="inline-flex min-h-[44px] items-center gap-2.5 rounded-xl border border-[#E4322B]/40 bg-[#E4322B]/12 px-5 py-2.5 text-sm font-medium whitespace-nowrap text-slate-100 transition-colors duration-150 hover:border-[#E4322B]/70 hover:bg-[#E4322B]/22 focus-visible:ring-2 focus-visible:ring-[#E4322B] focus-visible:outline-none"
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
                className="inline-flex min-h-[44px] items-center gap-2.5 rounded-xl border border-[#1DB954]/40 bg-[#1DB954]/12 px-5 py-2.5 text-sm font-medium whitespace-nowrap text-slate-100 transition-colors duration-150 hover:border-[#1DB954]/70 hover:bg-[#1DB954]/22 focus-visible:ring-2 focus-visible:ring-[#1DB954] focus-visible:outline-none"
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
      </header>

      <hr className="my-10 border-slate-400/15" />

      <section aria-label="كلمات الأغنية" className="text-center">
        {song.lyrics.length === 0 ? (
          <p className="py-8 text-base text-slate-400">
            لا تتوفر كلمات لهذه الأغنية بعد.
          </p>
        ) : (
          <div className="space-y-3 font-serif-ar text-2xl leading-[2.1] sm:text-3xl sm:leading-[2.2] md:text-[2.15rem]">
            {song.lyrics.map((entry, index) => {
              const { text, isChorus } = resolveLine(entry, normalizedChorus);

              if (text.trim().length === 0) {
                return <div key={index} className="h-6" aria-hidden="true" />;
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
  );
}
