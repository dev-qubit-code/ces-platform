export type SeasonalTheme = 'default' | 'ramadan' | 'eid-fitr' | 'eid-adha' | 'exams' | 'new-year';

interface HijriParts {
  year: number;
  month: number; // 1..12
  day: number;
}

function getHijriParts(date: Date): HijriParts {
  const formatter = new Intl.DateTimeFormat('en-US-u-ca-islamic-umalqura', {
    year: 'numeric',
    month: 'numeric',
    day: 'numeric'
  });
  const parts = formatter.formatToParts(date);
  const get = (type: string) => parts.find(p => p.type === type)?.value ?? '';
  return {
    year: Number(get('year')),
    month: Number(get('month')),
    day: Number(get('day'))
  };
}

// Recurring annual Gregorian windows (month/day). month is 1-based.
interface AnnualWindow {
  theme: SeasonalTheme;
  startMonth: number;
  startDay: number;
  endMonth: number;
  endDay: number;
}

const ANNUAL_WINDOWS: AnnualWindow[] = [
  // New year (Gregorian)
  {theme: 'new-year', startMonth: 12, startDay: 25, endMonth: 1, endDay: 5},
  // Exam seasons (approximate academic windows)
  {theme: 'exams', startMonth: 1, startDay: 10, endMonth: 1, endDay: 31},
  {theme: 'exams', startMonth: 5, startDay: 1, endMonth: 5, endDay: 31},
  {theme: 'exams', startMonth: 6, startDay: 1, endMonth: 6, endDay: 30}
];

function inAnnualWindow(date: Date, w: AnnualWindow): boolean {
  const m = date.getMonth() + 1;
  const d = date.getDate();
  // handle wrap-around (Dec -> Jan)
  if (w.startMonth > w.endMonth) {
    if (m > w.startMonth || (m === w.startMonth && d >= w.startDay)) return true;
    if (m < w.endMonth || (m === w.endMonth && d <= w.endDay)) return true;
    return false;
  }
  if (m < w.startMonth || m > w.endMonth) return false;
  if (m === w.startMonth && d < w.startDay) return false;
  if (m === w.endMonth && d > w.endDay) return false;
  return true;
}

export function resolveSeasonalTheme(date: Date = new Date()): SeasonalTheme {
  return "ramadan"
  const hijri = getHijriParts(date);
  // Ramadan: Hijri month 9
  if (hijri.month === 9) return 'ramadan';

  // Eid al-Fitr: 1-5 Shawwal (Hijri month 10)
  if (hijri.month === 10 && hijri.day >= 1 && hijri.day <= 5) return 'eid-fitr';

  // Eid al-Adha: 9-13 Dhu al-Hijjah (Hijri month 12) — includes Arafah day
  if (hijri.month === 12 && hijri.day >= 9 && hijri.day <= 13) return 'eid-adha';

  // Recurring Gregorian windows
  for (const w of ANNUAL_WINDOWS) {
    if (inAnnualWindow(date, w)) return w.theme;
  }

  return 'default';
}

export function themeLabel(theme: SeasonalTheme): string {
  switch (theme) {
    case 'ramadan':
      return 'رمضان المبارك';
    case 'eid-fitr':
      return 'عيد الفطر المبارك';
    case 'eid-adha':
      return 'عيد الأضحى المبارك';
    case 'exams':
      return 'فترة الاختبارات';
    case 'new-year':
      return 'رأس السنة الميلادية';
    default:
      return 'عادي';
  }
}
