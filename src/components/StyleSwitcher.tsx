import { Check, Disc3, Film, Newspaper, Sparkles } from 'lucide-react';
import { THEME_ORDER, THEMES, type ThemeId } from '../theme/themes';

interface StyleSwitcherProps {
  activeTheme: ThemeId;
  onSelectTheme: (themeId: ThemeId) => void;
  compact?: boolean;
}

function ThemeIcon({ themeId }: { themeId: ThemeId }) {
  switch (themeId) {
    case 'vinyl':
      return <Disc3 className="h-4 w-4 shrink-0" aria-hidden="true" />;
    case 'editorial':
      return <Newspaper className="h-4 w-4 shrink-0" aria-hidden="true" />;
    case 'cinema':
      return <Film className="h-4 w-4 shrink-0" aria-hidden="true" />;
    case 'midnight':
      return <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />;
  }
}

export function StyleSwitcher({
  activeTheme,
  onSelectTheme,
  compact = false,
}: StyleSwitcherProps) {
  const current = THEMES[activeTheme];

  if (compact) {
    return (
      <div
        role="radiogroup"
        aria-label="تبديل شكل الموقع"
        className={`inline-flex items-center gap-1 p-1 ${
          current.id === 'editorial'
            ? 'rounded-none border border-[#1C1917]/15 bg-[#EFEAE0]'
            : 'rounded-xl border border-white/[0.08] bg-white/[0.04]'
        }`}
      >
        {THEME_ORDER.map((id) => {
          const item = THEMES[id];
          const isSelected = id === activeTheme;
          return (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onSelectTheme(id)}
              className={`inline-flex min-h-[36px] items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:ring-2 focus-visible:outline-none ${
                current.id === 'editorial' ? 'rounded-none' : 'rounded-lg'
              } ${
                isSelected
                  ? current.tabActive
                  : current.isLight
                    ? 'text-[#57534E] hover:text-[#1C1917]'
                    : 'text-slate-400 hover:text-white'
              }`}
            >
              <ThemeIcon themeId={id} />
              <span className="hidden sm:inline">{item.name}</span>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <section
      aria-label="اختيار شكل الموقع"
      className="mb-7"
    >
      <div className="mb-3 flex items-baseline justify-between gap-4">
        <span className={`text-xs font-bold tracking-wide ${current.textMuted}`}>
          اختر شكل الموقع
        </span>
        <span className={`text-xs ${current.textMuted}`}>
          4 أشكال مختلفة — جرّب أي شكل فوراً
        </span>
      </div>

      <div
        role="radiogroup"
        aria-label="أشكال الموقع"
        className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3"
      >
        {THEME_ORDER.map((id) => {
          const item = THEMES[id];
          const isSelected = id === activeTheme;
          const radiusClass =
            current.id === 'editorial'
              ? 'rounded-none'
              : current.id === 'vinyl'
                ? 'rounded-xl'
                : 'rounded-2xl';

          return (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onSelectTheme(id)}
              className={`group relative flex min-h-[68px] items-center justify-between gap-3 px-3.5 py-3 text-right transition-all duration-150 focus-visible:ring-2 focus-visible:outline-none ${radiusClass} ${
                isSelected
                  ? current.isLight
                    ? 'border-2 border-[#1C1917] bg-white text-[#1C1917]'
                    : current.id === 'vinyl'
                      ? 'border-2 border-[#E3B355] bg-[#18181F] text-white'
                      : current.id === 'cinema'
                        ? 'border-2 border-[#E4322B] bg-[#1C1626] text-white'
                        : 'border-2 border-[#6BABE9] bg-[#171923] text-white'
                  : `${current.surfaceClass} ${current.surfaceHoverClass} ${current.textPrimary}`
              }`}
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span
                    className={
                      isSelected ? current.accentText : current.textMuted
                    }
                  >
                    <ThemeIcon themeId={id} />
                  </span>
                  <span className="truncate text-sm font-bold whitespace-nowrap">
                    {item.name}
                  </span>
                </div>
                <p
                  className={`mt-1 truncate text-xs ${current.textMuted}`}
                >
                  {item.subtitle}
                </p>
              </div>

              <div className="flex shrink-0 flex-col items-end gap-1.5">
                <div className="flex items-center overflow-hidden rounded-sm border border-black/15">
                  {item.swatches.map((hex, idx) => (
                    <span
                      key={idx}
                      aria-hidden="true"
                      className="h-3.5 w-2.5"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
                {isSelected && (
                  <span
                    className={`inline-flex items-center gap-0.5 text-[11px] font-bold ${current.accentText}`}
                  >
                    <Check className="h-3 w-3" aria-hidden="true" />
                    <span>مفعّل</span>
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
