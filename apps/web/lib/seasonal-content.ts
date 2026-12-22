import type {SeasonalTheme} from './seasonal-theme';

export type SeasonalOccasion = 'ramadan' | 'eid-fitr' | 'eid-adha' | 'exams' | 'new-year';

export type MessageContext = 'greeting' | 'hero' | 'banner' | 'late-night' | 'suhoor' | 'pre-iftar' | 'post-iftar' | 'last-ten' | 'progress' | 'empty' | 'welcome' | 'completed' | 'pending';

export interface SeasonalMessage {
  id: string;
  occasion: SeasonalOccasion;
  contexts: MessageContext[];
  text: string;
}

// All wording in this file is formal Modern Standard Arabic, suitable for a university society platform.

// ---------- RAMADAN ----------
const RAMADAN: SeasonalMessage[] = [
  {id: 'r1', occasion: 'ramadan', contexts: ['greeting', 'hero', 'banner'], text: 'رمضان مبارك — تقبل الله صيامكم وقيامكم.'},
  {id: 'r2', occasion: 'ramadan', contexts: ['greeting', 'hero', 'banner'], text: 'نسأل الله أن يعينكم على الصيام والقيام وتلاوة القرآن.'},
  {id: 'r3', occasion: 'ramadan', contexts: ['greeting', 'hero', 'banner'], text: 'جعلنا الله وإياكم من عتقائه في هذا الشهر الكريم.'},
  {id: 'r4', occasion: 'ramadan', contexts: ['greeting', 'hero'], text: 'اغتنموا أوقات هذا الشهر الفضيل بالعبادة والمراجعة.'},
  {id: 'r5', occasion: 'ramadan', contexts: ['greeting', 'hero'], text: 'نسأل الله لكم التوفيق والسداد في هذا الشهر المبارك.'},
  {id: 'r6', occasion: 'ramadan', contexts: ['greeting', 'hero'], text: 'تقبل الله طاعتكم، وأعانكم على إتمام مسؤولياتكم الدراسية.'},
  {id: 'r7', occasion: 'ramadan', contexts: ['suhoor'], text: 'وقت السحور — نسأل الله لكم القبول والتوفيق.'},
  {id: 'r8', occasion: 'ramadan', contexts: ['pre-iftar'], text: 'قرب موعد الإفطار — تقبل الله صيامكم.'},
  {id: 'r9', occasion: 'ramadan', contexts: ['post-iftar'], text: 'تقبل الله صيامكم — طاب إفطاركم.'},
  {id: 'r10', occasion: 'ramadan', contexts: ['last-ten'], text: 'العشر الأواخر من رمضان — جعلنا الله وإياكم من عتقائه من النار.'},
  {id: 'r11', occasion: 'ramadan', contexts: ['late-night'], text: 'أسعد الله مساءكم — نسأل الله لكم التوفيق في مراجعتكم.'},
  {id: 'r12', occasion: 'ramadan', contexts: ['pending'], text: 'توجد تكليفات معلقة — ننصح بإنجازها في وقت مبكر.'},
  {id: 'r13', occasion: 'ramadan', contexts: ['completed'], text: 'أحسنتم — بارك الله فيكم.'},
  {id: 'r14', occasion: 'ramadan', contexts: ['empty'], text: 'لا توجد تكليفات معلقة حالياً.'},
  {id: 'r15', occasion: 'ramadan', contexts: ['progress'], text: 'واصلوا — بالتوفيق لكم.'},
  {id: 'r16', occasion: 'ramadan', contexts: ['welcome'], text: 'أهلاً بكم — نسأل الله لكم التوفيق.'}
];

// ---------- EID AL-FITR ----------
const EID_FITR: SeasonalMessage[] = [
  {id: 'ef1', occasion: 'eid-fitr', contexts: ['greeting', 'hero', 'banner'], text: 'عيد فطر مبارك — تقبل الله طاعتكم وصيامكم.'},
  {id: 'ef2', occasion: 'eid-fitr', contexts: ['greeting', 'hero', 'banner'], text: 'كل عام وأنتم بخير، وأسعد الله أيامكم بكل خير.'},
  {id: 'ef3', occasion: 'eid-fitr', contexts: ['greeting', 'hero'], text: 'تقبل الله منكم الصيام والقيام، وجعله في ميزان حسناتكم.'},
  {id: 'ef4', occasion: 'eid-fitr', contexts: ['greeting', 'hero'], text: 'نهنئكم بعيد الفطر المبارك، ونسأل الله لكم دوام الصحة والعافية.'},
  {id: 'ef5', occasion: 'eid-fitr', contexts: ['greeting', 'hero'], text: 'عيد مبارك — أعاده الله عليكم أعواماً عديدة وأزمنة مديدة.'},
  {id: 'ef6', occasion: 'eid-fitr', contexts: ['greeting', 'hero', 'banner'], text: 'نسأل الله أن يتقبل منكم صالح الأعمال، وأن يعيد هذه المناسبة عليكم بالخير والبركات.'}
];

// ---------- EID AL-ADHA ----------
const EID_ADHA: SeasonalMessage[] = [
  {id: 'ea1', occasion: 'eid-adha', contexts: ['greeting', 'hero', 'banner'], text: 'عيد أضحى مبارك — تقبل الله مناسككم وقربكم.'},
  {id: 'ea2', occasion: 'eid-adha', contexts: ['greeting', 'hero', 'banner'], text: 'كل عام وأنتم بخير، وتقبل الله طاعتكم.'},
  {id: 'ea3', occasion: 'eid-adha', contexts: ['greeting', 'hero'], text: 'نسأل الله أن يتقبل من الحجاج حجهم، ومنكم صالح الأعمال.'},
  {id: 'ea4', occasion: 'eid-adha', contexts: ['greeting', 'hero'], text: 'نهنئكم بعيد الأضحى المبارك، جعله الله عيد خير وبركة.'},
  {id: 'ea5', occasion: 'eid-adha', contexts: ['greeting', 'hero'], text: 'عيد مبارك — أعاده الله عليكم باليمن والبركات.'},
  {id: 'ea6', occasion: 'eid-adha', contexts: ['greeting', 'hero', 'banner'], text: 'تقبل الله قربانكم، وأسعد أيامكم.'}
];

// ---------- EXAMS ----------
const EXAMS: SeasonalMessage[] = [
  {id: 'ex1', occasion: 'exams', contexts: ['greeting', 'hero', 'banner'], text: 'فترة الاختبارات — وفقكم الله وأعانكم على مراجعة دروسكم.'},
  {id: 'ex2', occasion: 'exams', contexts: ['greeting', 'hero', 'banner'], text: 'نسأل الله لكم التوفيق والنجاح في اختباراتكم.'},
  {id: 'ex3', occasion: 'exams', contexts: ['greeting', 'hero'], text: 'استعينوا بالله وابدأوا المراجعة مبكراً — بالتوفيق لكم جميعاً.'},
  {id: 'ex4', occasion: 'exams', contexts: ['greeting', 'hero'], text: 'الاختبارات على الأبواب — نسأل الله لكم التوفيق والثبات.'},
  {id: 'ex5', occasion: 'exams', contexts: ['greeting', 'hero'], text: 'وفقكم الله في اختباراتكم، وجعل النجاح حليفكم.'},
  {id: 'ex6', occasion: 'exams', contexts: ['greeting', 'hero', 'banner'], text: 'نسأل الله أن ييسر لكم المراجعة، وأن يكتب لكم النجاح.'}
];

// ---------- NEW YEAR ----------
const NEW_YEAR: SeasonalMessage[] = [
  {id: 'ny1', occasion: 'new-year', contexts: ['greeting', 'hero', 'banner'], text: 'عام جديد سعيد — كل عام وأنتم بخير.'},
  {id: 'ny2', occasion: 'new-year', contexts: ['greeting', 'hero', 'banner'], text: 'نسأل الله أن يجعله عام خير وبركة وتوفيق.'},
  {id: 'ny3', occasion: 'new-year', contexts: ['greeting', 'hero'], text: 'نهنئكم بالعام الميلادي الجديد، ونسأل الله لكم التوفيق.'},
  {id: 'ny4', occasion: 'new-year', contexts: ['greeting', 'hero'], text: 'عام جديد — نتمنى لكم سنة مليئة بالنجاح والتوفيق.'},
  {id: 'ny5', occasion: 'new-year', contexts: ['greeting', 'hero'], text: 'كل عام وأنتم بخير، أعاده الله عليكم بالخير والبركات.'},
  {id: 'ny6', occasion: 'new-year', contexts: ['greeting', 'hero', 'banner'], text: 'بداية عام جديد — وفقكم الله في دراستكم وأعمالكم.'}
];

const OCCASIONS: SeasonalOccasion[] = ['ramadan', 'eid-fitr', 'eid-adha', 'exams', 'new-year'];

const SHARED: SeasonalMessage[] = OCCASIONS.flatMap(occasion => [
  {id: `${occasion}-pending`, occasion, contexts: ['pending'], text: 'توجد تكليفات معلقة — ننصح بإنجازها في وقت مبكر.'},
  {id: `${occasion}-completed`, occasion, contexts: ['completed'], text: 'أحسنتم — بارك الله فيكم.'},
  {id: `${occasion}-empty`, occasion, contexts: ['empty'], text: 'لا توجد تكليفات معلقة حالياً.'},
  {id: `${occasion}-progress`, occasion, contexts: ['progress'], text: 'واصلوا — بالتوفيق لكم.'},
  {id: `${occasion}-welcome`, occasion, contexts: ['welcome'], text: 'أهلاً بكم — نسأل الله لكم التوفيق.'},
  {id: `${occasion}-night`, occasion, contexts: ['late-night'], text: 'أسعد الله مساءكم — بالتوفيق في مراجعتكم.'}
]);

const ALL: SeasonalMessage[] = [...RAMADAN, ...EID_FITR, ...EID_ADHA, ...EXAMS, ...NEW_YEAR, ...SHARED];

function hashSeed(seed: string): number {
  let h = 0;
  for (let i = 0; i < seed.length; i++) {
    h = (h << 5) - h + seed.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

export interface PickOptions {
  occasion: SeasonalOccasion;
  context?: MessageContext;
  location?: string;
  date?: Date;
}

export function pickMessage(opts: PickOptions): string {
  const {occasion, context = 'greeting', location = 'default', date = new Date()} = opts;
  const candidates = ALL.filter(m => m.occasion === occasion && m.contexts.includes(context));
  const pool = candidates.length ? candidates : ALL.filter(m => m.occasion === occasion);
  if (!pool.length) return '';
  const seed = `${date.toISOString().slice(0, 10)}:${location}:${context}:${occasion}`;
  const idx = hashSeed(seed) % pool.length;
  return pool[idx].text;
}

export function getMessagesForOccasion(occasion: SeasonalOccasion): SeasonalMessage[] {
  return ALL.filter(m => m.occasion === occasion);
}

export function getContextualRamadanContext(date: Date = new Date()): MessageContext {
  const hijri = new Intl.DateTimeFormat('en-US-u-ca-islamic-umalqura', {month: 'numeric', day: 'numeric'}).formatToParts(date);
  const get = (t: string) => hijri.find(p => p.type === t)?.value ?? '';
  const day = Number(get('day'));
  const month = Number(get('month'));
  const hour = date.getHours();

  if (month === 9 && day >= 21) return 'last-ten';
  if (hour >= 3 && hour < 5) return 'suhoor';
  if (hour >= 16 && hour < 18) return 'pre-iftar';
  if (hour >= 19 && hour < 22) return 'post-iftar';
  if (hour >= 22 || hour < 3) return 'late-night';
  return 'greeting';
}

export function themeToOccasion(theme: SeasonalTheme): SeasonalOccasion | null {
  switch (theme) {
    case 'ramadan':
      return 'ramadan';
    case 'eid-fitr':
      return 'eid-fitr';
    case 'eid-adha':
      return 'eid-adha';
    case 'exams':
      return 'exams';
    case 'new-year':
      return 'new-year';
    default:
      return null;
  }
}

// ---------- shared formal wording used outside message pools ----------

export function getSeasonalTagline(theme: SeasonalTheme): string {
  switch (theme) {
    case 'ramadan':
      return 'رمضان مبارك — تقبل الله صيامكم وقيامكم.';
    case 'eid-fitr':
      return 'عيد فطر مبارك — تقبل الله طاعتكم.';
    case 'eid-adha':
      return 'عيد أضحى مبارك — تقبل الله مناسككم.';
    case 'exams':
      return 'فترة الاختبارات — وفقكم الله وأعانكم.';
    case 'new-year':
      return 'عام جديد سعيد — كل عام وأنتم بخير.';
    default:
      return 'ابدأ بمراجعة مادتك.';
  }
}

export function getSeasonalWord(theme: SeasonalTheme): string {
  switch (theme) {
    case 'ramadan':
      return 'رمضان';
    case 'eid-fitr':
      return 'العيد';
    case 'eid-adha':
      return 'الأضحى';
    case 'exams':
      return 'اختبارات';
    case 'new-year':
      return 'عام';
    default:
      return 'CES';
  }
}
