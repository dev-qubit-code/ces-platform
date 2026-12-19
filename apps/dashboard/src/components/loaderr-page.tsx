export default function LoaderPage() {
  return (
    <div className='flex min-h-svh items-center justify-center'>
      <div className='flex flex-col items-center gap-4'>
        <div className='relative flex size-14 items-center justify-center'>
          <span className='absolute inset-0 animate-spin rounded-full border-[3px] border-secondary border-t-[#0e4e84]' />
          <span className='size-2.5 rounded-full bg-gold' />
        </div>
        <p className='text-sm text-muted-foreground'>جارٍ التحميل...</p>
      </div>
    </div>
  );
}
