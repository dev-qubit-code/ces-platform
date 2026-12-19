import {LoginForm} from './components/login-form';

export default function LoginPage() {
  return (
    <div className='grid min-h-svh lg:grid-cols-2'>
      <div className='flex flex-col gap-4 bg-background p-6 md:p-10'>
        <div className='flex items-center gap-2.5 font-semibold'>
          <img src='/ces-logo.png' alt='جمعية هندسة الحاسوب' className='size-10 object-contain' />
          <span className='text-[15px]'>جمعية هندسة الحاسوب</span>
        </div>
        <div className='flex flex-1 items-center justify-center'>
          <div className='w-full max-w-sm rounded-2xl border border-border/70 bg-card p-6 shadow-[var(--shadow-card)] md:p-8'>
            <LoginForm />
          </div>
        </div>
      </div>
      <div className='relative hidden overflow-hidden bg-[#1c2a39] lg:flex lg:flex-col lg:justify-between lg:p-12'>
        <div className='pointer-events-none absolute -top-24 -start-16 size-72 rounded-full bg-[#d4a72c]/25 blur-3xl' />
        <div className='pointer-events-none absolute -bottom-24 -end-16 size-80 rounded-full bg-[#0e4e84]/60 blur-3xl' />
        <div className='relative flex items-center gap-3 text-sm text-[#edf5fb]/70'>
          <span className='flex size-12 items-center justify-center overflow-hidden rounded-2xl bg-white p-1.5'>
            <img src='/ces-logo.png' alt='جمعية هندسة الحاسوب' className='size-full object-contain' />
          </span>
          <span className='h-1.5 w-10 rounded-full bg-[#d4a72c]' />
          CES Platform
        </div>
        <div className='relative space-y-5'>
          <h2 className='text-4xl font-bold leading-snug text-[#edf5fb]'>لوحة تحكم جمعية هندسة الحاسوب</h2>
          <p className='max-w-md text-base leading-8 text-[#edf5fb]/70'>أدِر الاختبارات والملازم وأعمال الطلاب والأخبار والشكاوي من مكان واحد، وراجع المحتوى قبل نشره للطلاب.</p>
          <div className='flex flex-wrap gap-2 pt-2'>
            {['الاختبارات', 'الملازم', 'أعمال الطلاب', 'الأخبار'].map(item => (
              <span key={item} className='rounded-full border border-[#edf5fb]/15 bg-[#edf5fb]/5 px-4 py-1.5 text-xs text-[#edf5fb]/80'>
                {item}
              </span>
            ))}
          </div>
        </div>
        <div className='relative text-xs text-[#edf5fb]/50'>جميع الحقوق محفوظة © {new Date().getFullYear()} جمعية هندسة الحاسوب</div>
      </div>
    </div>
  );
}
