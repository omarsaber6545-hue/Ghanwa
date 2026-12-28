import type { ThemeId } from '../theme/themes';
import { StarryBackground } from './StarryBackground';

interface ThemeBackdropProps {
  themeId: ThemeId;
}

export function ThemeBackdrop({ themeId }: ThemeBackdropProps) {
  if (themeId === 'midnight') {
    return (
      <>
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 75% 45% at 50% -12%, rgba(26, 36, 58, 0.38) 0%, rgba(12, 14, 22, 0.2) 45%, transparent 75%)',
          }}
        />
        <StarryBackground />
      </>
    );
  }

  if (themeId === 'vinyl') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 65% 45% at 85% -8%, rgba(227, 179, 85, 0.14) 0%, transparent 62%), radial-gradient(ellipse 55% 40% at 15% 10%, rgba(107, 171, 233, 0.08) 0%, transparent 60%)',
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.6) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
          }}
        />
      </div>
    );
  }

  if (themeId === 'cinema') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 70% 50% at 50% -10%, rgba(228, 50, 43, 0.16) 0%, rgba(45, 22, 54, 0.22) 46%, transparent 76%), radial-gradient(ellipse 50% 35% at 10% 85%, rgba(107, 171, 233, 0.08) 0%, transparent 65%)',
          }}
        />
      </div>
    );
  }

  // Editorial warm paper archival backdrop
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(255, 255, 255, 0.65) 0%, transparent 70%)',
        }}
      />
    </div>
  );
}
