export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://ces-platform-dev.vercel.app').replace(/\/$/, '');

export const SITE_NAME = 'جمعية هندسة الحاسوب';

export const SITE_SHORT_NAME = 'CES Platform';

export const SITE_DESCRIPTION =
  'منصة جمعية هندسة الحاسوب: اختبارات سابقة وملازم وملخصات وأعمال طلاب قسم هندسة الحاسوب، مع أخبار الجمعية والفعاليات. حمّل الملفات وتصفّحها مجاناً وبدون تسجيل دخول.';

export const SITE_KEYWORDS = [
  'جمعية هندسة الحاسوب',
  'هندسة الحاسوب',
  'جامعة حضرموت',
  'اختبارات سابقة',
  'ملازم',
  'ملخصات',
  'ملفات اختبارات',
  'أعمال الطلاب',
  'مشاريع طلابية',
  'CES Platform',
  'Computer Engineering Society',
  'Hadhramout University',
  'اختبارات هندسة الحاسوب',
  'ملازم هندسة الحاسوب'
];

export const SITE_LOCALE = 'ar_YE';

export const DEFAULT_OG_IMAGE = {
  url: '/ces-logo.png',
  width: 96,
  height: 96,
  alt: 'شعار جمعية هندسة الحاسوب'
};

export function absoluteUrl(path = '/') {
  if (/^https?:\/\//i.test(path)) return path;
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}
