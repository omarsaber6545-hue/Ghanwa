const ARABIC_DIACRITICS = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g;

export function normalizeArabic(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(ARABIC_DIACRITICS, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/\s+/g, ' ');
}

export function matchesSearchQuery(
  title: string,
  artist: string,
  query: string,
  englishTitle?: string,
): boolean {
  const normalizedQuery = normalizeArabic(query);
  if (!normalizedQuery) {
    return true;
  }

  return (
    normalizeArabic(title).includes(normalizedQuery) ||
    normalizeArabic(artist).includes(normalizedQuery) ||
    Boolean(englishTitle && normalizeArabic(englishTitle).includes(normalizedQuery))
  );
}
