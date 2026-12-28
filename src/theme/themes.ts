export type ThemeId = 'vinyl' | 'editorial' | 'cinema' | 'midnight';

export interface ThemeMeta {
  id: ThemeId;
  name: string;
  subtitle: string;
  isLight: boolean;
  bodyBg: string;
  swatches: [string, string, string];
  canvasClass: string;
  headerClass: string;
  brandTitleClass: string;
  brandSubClass: string;
  searchInputClass: string;
  searchIconClass: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  borderSubtle: string;
  surfaceClass: string;
  surfaceHoverClass: string;
  accentText: string;
  primaryButton: string;
  secondaryButton: string;
  tabActive: string;
  tabInactive: string;
  lyricVerseClass: string;
  lyricChorusClass: string;
  footerTextClass: string;
}

export const THEMES: Record<ThemeId, ThemeMeta> = {
  vinyl: {
    id: 'vinyl',
    name: 'فينيل الليل',
    subtitle: 'استوديو وأسطوانات',
    isLight: false,
    bodyBg: '#09090B',
    swatches: ['#09090B', '#D9A441', '#E4322B'],
    canvasClass: 'bg-[#09090B] text-zinc-100',
    headerClass: 'border-b border-white/[0.08] bg-[#09090B]/88 backdrop-blur-xl',
    brandTitleClass: 'text-white',
    brandSubClass: 'text-[#E3B355]',
    searchInputClass:
      'rounded-xl border border-white/[0.1] bg-[#141418] text-zinc-100 placeholder:text-zinc-500 focus:border-[#E3B355]/60 focus:bg-[#19191F] focus:ring-2 focus:ring-[#E3B355]/20',
    searchIconClass: 'text-zinc-500',
    textPrimary: 'text-zinc-50',
    textSecondary: 'text-zinc-300',
    textMuted: 'text-zinc-400',
    borderSubtle: 'border-white/[0.09]',
    surfaceClass: 'bg-[#121216] border border-white/[0.08]',
    surfaceHoverClass: 'hover:border-[#E3B355]/35 hover:bg-[#18181E]',
    accentText: 'text-[#E3B355]',
    primaryButton:
      'bg-[#E3B355] text-[#09090B] hover:bg-[#ecc26e] focus-visible:ring-[#E3B355]',
    secondaryButton:
      'border border-white/[0.12] bg-[#141418] text-zinc-200 hover:border-white/25 hover:bg-[#1d1d24] hover:text-white focus-visible:ring-[#E3B355]',
    tabActive: 'bg-[#E3B355] text-[#09090B] font-bold',
    tabInactive:
      'bg-[#141418] text-zinc-300 border border-white/[0.06] hover:bg-[#1c1c23] hover:text-white',
    lyricVerseClass: 'text-[#7CB6EE]',
    lyricChorusClass: 'font-bold text-[#E8433B]',
    footerTextClass: 'text-white/90',
  },
  editorial: {
    id: 'editorial',
    name: 'مجلة طرب',
    subtitle: 'ورقي أدبي فاتح',
    isLight: true,
    bodyBg: '#F6F2EA',
    swatches: ['#F6F2EA', '#1C1917', '#B91C1C'],
    canvasClass: 'bg-[#F6F2EA] text-[#1C1917]',
    headerClass: 'border-b border-[#1C1917]/12 bg-[#F6F2EA]/92 backdrop-blur-xl',
    brandTitleClass: 'text-[#1C1917]',
    brandSubClass: 'text-[#9A2C25]',
    searchInputClass:
      'rounded-none border border-[#1C1917]/20 bg-[#FCFBF8] text-[#1C1917] placeholder:text-[#78716C] focus:border-[#1C1917] focus:bg-white focus:ring-2 focus:ring-[#1C1917]/10',
    searchIconClass: 'text-[#78716C]',
    textPrimary: 'text-[#1C1917]',
    textSecondary: 'text-[#44403C]',
    textMuted: 'text-[#6B655E]',
    borderSubtle: 'border-[#1C1917]/12',
    surfaceClass: 'bg-[#FCFBF8] border border-[#1C1917]/12',
    surfaceHoverClass: 'hover:border-[#1C1917]/35 hover:bg-white',
    accentText: 'text-[#9A2C25]',
    primaryButton:
      'bg-[#1C1917] text-[#F6F2EA] hover:bg-[#292524] focus-visible:ring-[#1C1917]',
    secondaryButton:
      'border border-[#1C1917]/20 bg-[#FCFBF8] text-[#1C1917] hover:border-[#1C1917]/45 hover:bg-white focus-visible:ring-[#1C1917]',
    tabActive: 'bg-[#1C1917] text-[#F6F2EA] font-bold',
    tabInactive:
      'bg-transparent text-[#44403C] border border-[#1C1917]/15 hover:border-[#1C1917]/40 hover:text-[#1C1917]',
    lyricVerseClass: 'text-[#1E4B7A]',
    lyricChorusClass: 'font-bold text-[#B91C1C]',
    footerTextClass: 'text-[#1C1917]/75',
  },
  cinema: {
    id: 'cinema',
    name: 'سينما المسرح',
    subtitle: 'بوسترات درامية',
    isLight: false,
    bodyBg: '#0B0910',
    swatches: ['#0B0910', '#E4322B', '#6BABE9'],
    canvasClass: 'bg-[#0B0910] text-slate-100',
    headerClass: 'border-b border-white/[0.07] bg-[#0B0910]/85 backdrop-blur-xl',
    brandTitleClass: 'text-white',
    brandSubClass: 'text-[#F0524B]',
    searchInputClass:
      'rounded-full border border-white/[0.1] bg-[#161320] text-white placeholder:text-slate-400 focus:border-[#F0524B]/60 focus:bg-[#1C1829] focus:ring-2 focus:ring-[#F0524B]/20',
    searchIconClass: 'text-slate-400',
    textPrimary: 'text-white',
    textSecondary: 'text-slate-200',
    textMuted: 'text-slate-400',
    borderSubtle: 'border-white/[0.08]',
    surfaceClass: 'bg-[#14111D] border border-white/[0.08]',
    surfaceHoverClass: 'hover:border-[#F0524B]/40 hover:bg-[#1B1726]',
    accentText: 'text-[#F0524B]',
    primaryButton:
      'bg-[#E4322B] text-white hover:bg-[#f1433c] focus-visible:ring-[#E4322B]',
    secondaryButton:
      'border border-white/[0.14] bg-white/[0.05] text-slate-100 hover:border-white/30 hover:bg-white/[0.1] focus-visible:ring-[#E4322B]',
    tabActive: 'bg-[#E4322B] text-white font-bold',
    tabInactive:
      'bg-[#161320] text-slate-300 border border-white/[0.06] hover:bg-[#201B2E] hover:text-white',
    lyricVerseClass: 'text-[#7BC0F8]',
    lyricChorusClass: 'font-bold text-[#F04438]',
    footerTextClass: 'text-white/90',
  },
  midnight: {
    id: 'midnight',
    name: 'نجمي كلاسيك',
    subtitle: 'سماء ليلية أصلية',
    isLight: false,
    bodyBg: '#070709',
    swatches: ['#070709', '#6BABE9', '#E4322B'],
    canvasClass: 'bg-[#070709] text-slate-100',
    headerClass: 'border-b border-white/[0.06] bg-[#070709]/85 backdrop-blur-xl',
    brandTitleClass: 'text-white',
    brandSubClass: 'text-[#6BABE9]',
    searchInputClass:
      'rounded-full border border-white/[0.09] bg-[#13141a]/95 text-white placeholder:text-slate-400 focus:border-[#6BABE9]/65 focus:bg-[#171923] focus:ring-2 focus:ring-[#6BABE9]/20',
    searchIconClass: 'text-slate-400',
    textPrimary: 'text-white',
    textSecondary: 'text-slate-300',
    textMuted: 'text-slate-400',
    borderSubtle: 'border-white/[0.07]',
    surfaceClass: 'bg-[#111218]/90 border border-white/[0.06]',
    surfaceHoverClass: 'hover:border-white/[0.16] hover:bg-[#191b24]',
    accentText: 'text-[#6BABE9]',
    primaryButton:
      'bg-white text-[#070709] hover:bg-slate-200 focus-visible:ring-[#6BABE9]',
    secondaryButton:
      'border border-white/[0.14] bg-[#14151c] text-slate-200 hover:border-white/30 hover:bg-[#1d1f2a] hover:text-white focus-visible:ring-[#6BABE9]',
    tabActive: 'bg-white text-[#070709] font-bold',
    tabInactive:
      'bg-[#14151c] text-slate-300 hover:bg-[#1c1e28] hover:text-white',
    lyricVerseClass: 'text-[#6BABE9]',
    lyricChorusClass: 'font-bold text-[#E4322B]',
    footerTextClass: 'text-white',
  },
};

export const THEME_ORDER: ThemeId[] = ['vinyl', 'editorial', 'cinema', 'midnight'];

const STORAGE_KEY = 'ghanwa-theme-style-v1';

export function loadSavedTheme(): ThemeId {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY) as ThemeId | null;
    if (saved && saved in THEMES) return saved;
  } catch {
    // ignore storage errors
  }
  return 'vinyl';
}

export function saveTheme(themeId: ThemeId): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, themeId);
  } catch {
    // ignore storage errors
  }
}
