'use client';

import EditableCode from './editable-code';
import {useRouter} from 'next/navigation';

const initialCode = `// Search for an exam
const exam = await ces.exams.find({
  subject: 'Data Structures',
  level: 2,
  type: 'final'
});

exam.status;
exam.download();`;

export default function CodeBoxAndFunctionality() {
  const router = useRouter();
  async function handleSearch(code: string) {
    const match = code.match(/subject\s*:\s*["']([^"']+)["']/);

    const subject = match?.[1]?.trim();

    if (!subject) {
      console.error('Subject not found');
      return;
    }
    router.push(`/tests?search=${encodeURIComponent(subject)}`);
  }

  return (
    <div dir='ltr' className='overflow-hidden rounded-2xl border border-white/10 bg-[#14202b] shadow-[0_24px_50px_-28px_rgba(12,26,40,0.8)]'>
      <div className='flex items-center justify-between border-b border-white/10 px-5 py-3'>
        <span className='font-mono text-xs text-white/55'>exams.ts</span>
        <span className='font-mono text-[11px] tracking-wider text-white/35'>CES API</span>
      </div>
      <EditableCode initialCode={initialCode} path='exams.ts' language='typescript' height='244px' onRun={handleSearch} />
    </div>
  );
}
