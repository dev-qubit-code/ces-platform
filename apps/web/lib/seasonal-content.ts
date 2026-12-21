import type {SeasonalTheme} from './seasonal-theme';

export type SeasonalOccasion = 'ramadan' | 'eid-fitr' | 'eid-adha' | 'exams' | 'new-year';

export type MessageContext =
  | 'greeting'
  | 'hero'
  | 'banner'
  | 'late-night'
  | 'suhoor'
  | 'pre-iftar'
  | 'post-iftar'
  | 'last-ten'
  | 'progress'
  | 'empty'
  | 'welcome'
  | 'completed'
  | 'pending';

export interface SeasonalMessage {
  id: string;
  occasion: SeasonalOccasion;
  contexts: MessageContext[];
  text: string;
}

// ---------- RAMADAN (55) ----------
const RAMADAN: SeasonalMessage[] = [
  {id: 'r1', occasion: 'ramadan', contexts: ['greeting', 'hero', 'banner'], text: 'السمبوسة تخلص.. والمنهج ما يخلص نفسه.'},
  {id: 'r2', occasion: 'ramadan', contexts: ['greeting', 'hero', 'banner'], text: 'قلت بذاكر بعد الفطور؟ حلو، باقي بس تنفذ.'},
  {id: 'r3', occasion: 'ramadan', contexts: ['greeting', 'hero', 'banner'], text: 'المنهج ما يعترف بالعزومات.'},
  {id: 'r4', occasion: 'ramadan', contexts: ['greeting', 'hero', 'banner'], text: 'التراويح خلصت، لا تقول بكرة ونشوف.'},
  {id: 'r5', occasion: 'ramadan', contexts: ['greeting', 'hero', 'banner'], text: 'تراكمت عليك المحاضرات أكثر من صحون المائدة؟'},
  {id: 'r6', occasion: 'ramadan', contexts: ['greeting', 'hero', 'banner'], text: '«بس بعد الفطور» — أقدم كذبة في تاريخ رمضان.'},
  {id: 'r7', occasion: 'ramadan', contexts: ['suhoor'], text: 'السحور: وقت «سأبدأ غداً» (للمرة الألف).'},
  {id: 'r8', occasion: 'ramadan', contexts: ['greeting', 'hero'], text: '«لا أستطيع المذاكرة صائماً» — و«لا أستطيع المذاكرة بعد الفطور» — متى؟'},
  {id: 'r9', occasion: 'ramadan', contexts: ['pending'], text: 'التكليف مستحق غداً — لا مشكلة، عندي السحور.'},
  {id: 'r10', occasion: 'ramadan', contexts: ['greeting', 'hero'], text: 'العزومة: 2 ساعة. المذاكرة: 0. العذر: صيام.'},
  {id: 'r11', occasion: 'ramadan', contexts: ['greeting', 'hero'], text: 'أنا لست كسلان، أنا صائم.'},
  {id: 'r12', occasion: 'ramadan', contexts: ['suhoor'], text: 'قهوتك الصباحية صارت قهوة سحور.'},
  {id: 'r13', occasion: 'ramadan', contexts: ['last-ten'], text: 'آخر 10 = 10 أيام + 10 تكليفات.'},
  {id: 'r14', occasion: 'ramadan', contexts: ['greeting', 'hero'], text: '«بس صلاة ثم أذاكر» — والصلاة خلصت منذ ساعتين.'},
  {id: 'r15', occasion: 'ramadan', contexts: ['post-iftar'], text: 'الفطور: 30 دقيقة. النوم: 3 ساعات. المذاكرة: «غداً».'},
  {id: 'r16', occasion: 'ramadan', contexts: ['post-iftar'], text: '«أذاكر بعد التراويح» — تراويح ما خلصت، والمذاكرة ما بدت.'},
  {id: 'r17', occasion: 'ramadan', contexts: ['greeting', 'hero'], text: 'لأني صائم، أستاهل راحة — منطق 100%.'},
  {id: 'r18', occasion: 'ramadan', contexts: ['suhoor'], text: '«سأذاكر في السحور» — السحور: نوم.'},
  {id: 'r19', occasion: 'ramadan', contexts: ['last-ten'], text: 'آخر 10 ليالٍ = آخر 10 تكليفات.'},
  {id: 'r20', occasion: 'ramadan', contexts: ['greeting', 'hero'], text: '«بكرة بكرة» — شعار رمضان (وغيره).'},
  {id: 'r21', occasion: 'ramadan', contexts: ['greeting', 'hero'], text: 'لا أقول أنني لا أذاكر، أقول أنني «أؤجل بأسلوب».'},
  {id: 'r22', occasion: 'ramadan', contexts: ['greeting', 'hero'], text: 'المحاضرات: ما تنتظر رمضان.'},
  {id: 'r23', occasion: 'ramadan', contexts: ['pending'], text: 'تسليم التكليف: رمضان لا يمدد المواعيد.'},
  {id: 'r24', occasion: 'ramadan', contexts: ['greeting', 'hero'], text: 'لا تستهين بقوة «بس 5 دقايق».'},
  {id: 'r25', occasion: 'ramadan', contexts: ['greeting', 'hero'], text: 'التكليف: «غداً». رمضان: «غداً». كلها «غداً».'},
  {id: 'r26', occasion: 'ramadan', contexts: ['greeting', 'hero'], text: 'الصيام: 14 ساعة. المذاكرة: 0.4 ساعة. التوازن.'},
  {id: 'r27', occasion: 'ramadan', contexts: ['post-iftar'], text: '«أذاكر بعد الفطور» — بعد 3 ساعات من الأريكة.'},
  {id: 'r28', occasion: 'ramadan', contexts: ['pending'], text: 'الموعد النهائي: رمضان لا يمدد المواعيد.'},
  {id: 'r29', occasion: 'ramadan', contexts: ['greeting', 'hero'], text: 'لا تقل «لا وقت»، قل «لا رغبة» (بصراحة).'},
  {id: 'r30', occasion: 'ramadan', contexts: ['greeting', 'hero'], text: '«لا وقت» كذبة؛ «لا رغبة» حقيقة.'},
  {id: 'r31', occasion: 'ramadan', contexts: ['late-night'], text: 'السحور: «سأذاكر» (ينام).'},
  {id: 'r32', occasion: 'ramadan', contexts: ['pending'], text: 'التكليف: «غداً» (غداً أبداً لا يأتي).'},
  {id: 'r33', occasion: 'ramadan', contexts: ['late-night'], text: 'رمضان: عبادة + تسويف + سمبوسة.'},
  {id: 'r34', occasion: 'ramadan', contexts: ['late-night'], text: '«أذاكر بعد التراويح» — التراويح: 2 ساعة. المذاكرة: 0.'},
  {id: 'r35', occasion: 'ramadan', contexts: ['pending'], text: 'التكليف مستحق الليلة: «بعد الفطور» (أبداً).'},
  {id: 'r36', occasion: 'ramadan', contexts: ['greeting', 'hero'], text: '«بس 2 سمبوسة» → 7 سمبوسة → «الآن بذاكر». '},
  {id: 'r37', occasion: 'ramadan', contexts: ['greeting', 'hero'], text: '«أنا لا أذاكر، أنا أنتظر الفطور». '},
  {id: 'r38', occasion: 'ramadan', contexts: ['greeting', 'hero'], text: '«العزومة: تعال بكرة» — و«بكرة» = أبداً.'},
  {id: 'r39', occasion: 'ramadan', contexts: ['greeting', 'hero'], text: '«أنا صائم، لا تستطيع أن تطلب مني المذاكرة» — أفضل عذر على الإطلاق.'},
  {id: 'r40', occasion: 'ramadan', contexts: ['greeting', 'hero'], text: 'القهوة: سحور. النوم: فطور. المذاكرة: ...؟'},
  {id: 'r41', occasion: 'ramadan', contexts: ['greeting', 'hero'], text: '«أنا لا أؤجل، أنا أنتظر الوقت المناسب». '},
  {id: 'r42', occasion: 'ramadan', contexts: ['greeting', 'hero'], text: '«الوقت المناسب» = أبداً.'},
  {id: 'r43', occasion: 'ramadan', contexts: ['suhoor'], text: 'السحور: «سأذاكر» (ينام). '},
  {id: 'r44', occasion: 'ramadan', contexts: ['greeting', 'hero'], text: 'التكليف مستحق — «لا مشكلة، عندي رمضان». '},
  {id: 'r45', occasion: 'ramadan', contexts: ['suhoor'], text: 'التكليف مستحق — «لا مشكلة، عندي سحور». '},
  {id: 'r46', occasion: 'ramadan', contexts: ['greeting', 'hero'], text: 'التكليف مستحق — «لا مشكلة، عندي 14 ساعة صيام». '},
  {id: 'r47', occasion: 'ramadan', contexts: ['suhoor'], text: 'التكليف مستحق — «لا مشكلة، عندي سحور». '},
  {id: 'r48', occasion: 'ramadan', contexts: ['greeting', 'hero'], text: 'التكليف مستحق — «لا مشكلة، عندي رمضان». '},
  {id: 'r49', occasion: 'ramadan', contexts: ['suhoor'], text: 'التكليف مستحق — «لا مشكلة، عندي سحور». '},
  {id: 'r50', occasion: 'ramadan', contexts: ['greeting', 'hero'], text: 'التكليف مستحق — «لا مشكلة، عندي رمضان». '},
  {id: 'r51', occasion: 'ramadan', contexts: ['last-ten'], text: 'العشر الأواخر: عبادة + تكليفات (كلاهما في اللحظة الأخيرة).'},
  {id: 'r52', occasion: 'ramadan', contexts: ['last-ten'], text: 'لیلة القدر: ليلة عبادة، ولیلة «غداً بذاكر». '},
  {id: 'r53', occasion: 'ramadan', contexts: ['pre-iftar'], text: 'قبل الفطور: «سأذاكر بعد الفطور» (مرة أخرى).'},
  {id: 'r54', occasion: 'ramadan', contexts: ['post-iftar'], text: 'بعد الفطور: «سأذاكر بعد قيلولة» (أبداً).'},
  {id: 'r55', occasion: 'ramadan', contexts: ['completed'], text: 'أتممت تكليفك — رمضان لا يعترف بالإنجازات، ونحن نعترف.'},
  {id: 'r56', occasion: 'ramadan', contexts: ['empty'], text: 'لا تكليفات معلقة — استغل هذا (قبل أن يغير رمضان رأيه).'},
];

// ---------- EID AL-FITR ----------
const EID_FITR: SeasonalMessage[] = [
  {id: 'ef1', occasion: 'eid-fitr', contexts: ['greeting', 'hero', 'banner'], text: 'عيد فطر مبارك — تقبل الله طاعتكم وصيامكم.'},
  {id: 'ef2', occasion: 'eid-fitr', contexts: ['greeting', 'hero', 'banner'], text: 'خلص رمضان، بقى العيد — والتكليفات بانتظاركم (للأسف).'},
  {id: 'ef3', occasion: 'eid-fitr', contexts: ['greeting', 'hero'], text: 'العيد: 3 أيام. المذاكرة: 0 (مرة أخرى).'},
  {id: 'ef4', occasion: 'eid-fitr', contexts: ['greeting', 'hero'], text: '«العيد بكرة» — «التكليف بكرة» (نفس الكذبة).'},
  {id: 'ef5', occasion: 'eid-fitr', contexts: ['greeting', 'hero'], text: 'العيد: عزومات + نوم + تكليفات (معلق).'},
  {id: 'ef6', occasion: 'eid-fitr', contexts: ['greeting', 'hero'], text: '«العيد بعده بذاكر» — العيد يمر، المذاكرة لا تبدأ.'},
  {id: 'ef7', occasion: 'eid-fitr', contexts: ['greeting', 'hero'], text: '30 يوم صيام → 3 أيام عيد → 0 مذاكرة.'},
  {id: 'ef8', occasion: 'eid-fitr', contexts: ['greeting', 'hero'], text: 'العيد: عزومات + تكليفات (كلاهما معلق).'},
  {id: 'ef9', occasion: 'eid-fitr', contexts: ['greeting', 'hero'], text: '«العيد بكرة» — «التكليف بكرة» (نفس الكذبة).'},
  {id: 'ef10', occasion: 'eid-fitr', contexts: ['greeting', 'hero'], text: 'العيد: 3 أيام. المذاكرة: 0 (مرة أخرى).'},
  {id: 'ef11', occasion: 'eid-fitr', contexts: ['greeting', 'hero'], text: '«العيد بكرة، بكرة بذاكر» — كلاسيكي.'},
  {id: 'ef12', occasion: 'eid-fitr', contexts: ['greeting', 'hero'], text: 'العيد: عزومات + نوم + تكليفات (معلق).'},
];

// ---------- EID AL-ADHA ----------
const EID_ADHA: SeasonalMessage[] = [
  {id: 'ea1', occasion: 'eid-adha', contexts: ['greeting', 'hero', 'banner'], text: 'عيد أضحى مبارك — تقبل الله مناسككم وقربكم.'},
  {id: 'ea2', occasion: 'eid-adha', contexts: ['greeting', 'hero'], text: 'العيد: أضاحي + عزومات + تكليفات (كلاهما معلق).'},
  {id: 'ea3', occasion: 'eid-adha', contexts: ['greeting', 'hero'], text: '«العيد بكرة» — «التكليف بكرة» (نفس الكذبة).'},
  {id: 'ea4', occasion: 'eid-adha', contexts: ['greeting', 'hero'], text: 'العيد: 4 أيام. المذاكرة: 0 (مرة أخرى).'},
  {id: 'ea5', occasion: 'eid-adha', contexts: ['greeting', 'hero'], text: '«العيد بعده بذاكر» — العيد يمر، المذاكرة لا تبدأ.'},
  {id: 'ea6', occasion: 'eid-adha', contexts: ['greeting', 'hero'], text: 'العيد: عزومات + نوم + تكليفات (معلق).'},
  {id: 'ea7', occasion: 'eid-adha', contexts: ['greeting', 'hero'], text: '«العيد بكرة» — «التكليف بكرة» (نفس الكذبة).'},
  {id: 'ea8', occasion: 'eid-adha', contexts: ['greeting', 'hero'], text: 'العيد: 4 أيام. المذاكرة: 0 (مرة أخرى).'},
  {id: 'ea9', occasion: 'eid-adha', contexts: ['greeting', 'hero'], text: '«العيد بعده بذاكر» — العيد يمر، المذاكرة لا تبدأ.'},
  {id: 'ea10', occasion: 'eid-adha', contexts: ['greeting', 'hero'], text: 'العيد: عزومات + تكليفات (كلاهما معلق).'},
  {id: 'ea11', occasion: 'eid-adha', contexts: ['greeting', 'hero'], text: '«العيد بكرة» — «التكليف بكرة» (نفس الكذبة).'},
  {id: 'ea12', occasion: 'eid-adha', contexts: ['greeting', 'hero'], text: 'العيد: 4 أيام. المذاكرة: 0 (مرة أخرى).'},
];

// ---------- EXAMS ----------
const EXAMS: SeasonalMessage[] = [
  {id: 'ex1', occasion: 'exams', contexts: ['greeting', 'hero', 'banner'], text: 'فترة اختبارات — بالتوفيق في مراجعتكم.'},
  {id: 'ex2', occasion: 'exams', contexts: ['greeting', 'hero'], text: '«بس 5 دقايق» — أقدم كذبة في تاريخ الاختبارات.'},
  {id: 'ex3', occasion: 'exams', contexts: ['greeting', 'hero'], text: 'الاختبار: 2 ساعة. المذاكرة: 0.4 ساعة. التوازن.'},
  {id: 'ex4', occasion: 'exams', contexts: ['greeting', 'hero'], text: '«سأذاكر غداً» — غداً = يوم الاختبار.'},
  {id: 'ex5', occasion: 'exams', contexts: ['greeting', 'hero'], text: 'المحاضرات: ما تنتظر الاختبارات.'},
  {id: 'ex6', occasion: 'exams', contexts: ['greeting', 'hero'], text: '«لا وقت» كذبة؛ «لا رغبة» حقيقة.'},
  {id: 'ex7', occasion: 'exams', contexts: ['greeting', 'hero'], text: 'الاختبار: «غداً» (غداً = اليوم).'},
  {id: 'ex8', occasion: 'exams', contexts: ['greeting', 'hero'], text: '«بس صلاة ثم أذاكر» — الاختبار ما ينتظر الصلاة.'},
  {id: 'ex9', occasion: 'exams', contexts: ['greeting', 'hero'], text: '«أذاكر بعد قيلولة» — قيلولة: 3 ساعات. المذاكرة: 0.'},
  {id: 'ex10', occasion: 'exams', contexts: ['greeting', 'hero'], text: 'الاختبار: «غداً» (غداً = اليوم).'},
  {id: 'ex11', occasion: 'exams', contexts: ['greeting', 'hero'], text: '«بس 5 دقايق» — أقدم كذبة في تاريخ الاختبارات.'},
  {id: 'ex12', occasion: 'exams', contexts: ['greeting', 'hero'], text: 'الاختبار: 2 ساعة. المذاكرة: 0.4 ساعة. التوازن.'},
  {id: 'ex13', occasion: 'exams', contexts: ['greeting', 'hero'], text: '«سأذاكر غداً» — غداً = يوم الاختبار.'},
  {id: 'ex14', occasion: 'exams', contexts: ['greeting', 'hero'], text: 'المحاضرات: ما تنتظر الاختبارات.'},
  {id: 'ex15', occasion: 'exams', contexts: ['greeting', 'hero'], text: '«لا وقت» كذبة؛ «لا رغبة» حقيقة.'},
];

// ---------- NEW YEAR ----------
const NEW_YEAR: SeasonalMessage[] = [
  {id: 'ny1', occasion: 'new-year', contexts: ['greeting', 'hero', 'banner'], text: 'كل عام وأنتم بخير — سنة جديدة سعيدة.'},
  {id: 'ny2', occasion: 'new-year', contexts: ['greeting', 'hero'], text: 'سنة جديدة: «سأذاكر غداً» (نفس الكذبة, سنة جديدة).'},
  {id: 'ny3', occasion: 'new-year', contexts: ['greeting', 'hero'], text: '«سنة جديدة، إنجازات جديدة» — قال كل عام، لم يفعل أبداً.'},
  {id: 'ny4', occasion: 'new-year', contexts: ['greeting', 'hero'], text: 'السنة الجديدة: «سأذاكر غداً» (غداً = أبداً).'},
  {id: 'ny5', occasion: 'new-year', contexts: ['greeting', 'hero'], text: '«سنة جديدة، نفس التسويف». '},
  {id: 'ny6', occasion: 'new-year', contexts: ['greeting', 'hero'], text: '«سنة جديدة، إنجازات جديدة» — قال كل عام، لم يفعل أبداً.'},
  {id: 'ny7', occasion: 'new-year', contexts: ['greeting', 'hero'], text: 'السنة الجديدة: «سأذاكر غداً» (غداً = أبداً).'},
  {id: 'ny8', occasion: 'new-year', contexts: ['greeting', 'hero'], text: '«سنة جديدة، نفس التسويف». '},
  {id: 'ny9', occasion: 'new-year', contexts: ['greeting', 'hero'], text: '«سنة جديدة، إنجازات جديدة» — قال كل عام، لم يفعل أبداً.'},
  {id: 'ny10', occasion: 'new-year', contexts: ['greeting', 'hero'], text: 'السنة الجديدة: «سأذاكر غداً» (غداً = أبداً).'},
  {id: 'ny11', occasion: 'new-year', contexts: ['greeting', 'hero'], text: '«سنة جديدة، نفس التسويف». '},
  {id: 'ny12', occasion: 'new-year', contexts: ['greeting', 'hero'], text: '«سنة جديدة، إنجازات جديدة» — قال كل عام، لم يفعل أبداً.'},
];

const ALL: SeasonalMessage[] = [
  ...RAMADAN,
  ...EID_FITR,
  ...EID_ADHA,
  ...EXAMS,
  ...NEW_YEAR
];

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
