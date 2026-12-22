'use client';
import {useEffect, useState} from 'react';
import Select from '@/components/select';
import Input, {InputClassName} from '@/components/input';
import {cn} from 'cn';
import {useCreateNote} from '@/lib/api/notes/api';
import {useCourseOptions, useTeacherOptions} from '@/hooks/use-catalog-options';

export default function MemoirForm({onPendingChange}: {onPendingChange?: (pending: boolean) => void}) {
  const [name, setName] = useState('');
  const [courseId, setCourseId] = useState('');
  const [teacherId, setTeacherId] = useState('');
  const [date, setDate] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [fileInputKey, setFileInputKey] = useState(0);
  const [error, setError] = useState('');

  const {options: courseOptions, isLoading: isCoursesLoading} = useCourseOptions();
  const {options: teacherOptions, isLoading: isTeachersLoading, isError: isTeachersError} = useTeacherOptions();
  const {mutate: createNote, isPending} = useCreateNote();

  const isLoading = isPending || isCoursesLoading || isTeachersLoading;

  useEffect(() => {
    onPendingChange?.(isPending);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPending]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (name.trim().length < 3 || !courseId || !teacherId || !date) {
      setError('يرجى تعبئة جميع الحقول المطلوبة (اسم الملزمة 3 أحرف على الأقل)');
      return;
    }
    if (!file) {
      setError('يرجى اختيار ملف الملزمة');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError('حجم الملف كبير جدًا، الحد الأقصى 10 ميجابايت');
      return;
    }
    setError('');

    createNote(
      {name: name.trim(), courseId, teacherId, date, file},
      {
        onSuccess: () => {
          setName('');
          setCourseId('');
          setTeacherId('');
          setDate('');
          setFile(null);
          setFileInputKey(prev => prev + 1);
        }
      }
    );
  }

  return (
    <form id='memoir-form' onSubmit={handleSubmit} className='flex flex-col gap-6'>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
        <div className='md:col-span-2'>
          <Input label='اسم الملزمة' placeholder='مثال: ملخص الشابتر الأول والثاني' value={name} onChange={e => setName(e.target.value)} disabled={isLoading} />
        </div>
        <Select
          label='المادة'
          options={courseOptions}
          placeholder={isCoursesLoading ? 'جاري التحميل...' : 'اختر المادة'}
          value={courseId}
          onValueChange={setCourseId}
          disabled={isLoading}
        />
        <Select
          label='الدكتور'
          options={teacherOptions}
          placeholder={isTeachersLoading ? 'جاري التحميل...' : isTeachersError ? 'تعذر تحميل قائمة الدكاترة' : 'اختر الدكتور'}
          value={teacherId}
          onValueChange={setTeacherId}
          disabled={isLoading}
        />
        <Input label='تاريخ الملزمة' type='date' value={date} onChange={e => setDate(e.target.value)} disabled={isLoading} />
        <div className='flex w-full flex-col gap-2 md:col-span-2'>
          <label htmlFor='memoir-file' className='text-base leading-4.75 font-bold text-brand-navy'>
            ملف الملزمة (صورة أو PDF)
          </label>
          <input
            key={fileInputKey}
            id='memoir-file'
            type='file'
            accept='image/*,.pdf'
            disabled={isLoading}
            onChange={e => {
              setFile(e.target.files?.[0] ?? null);
              setError('');
            }}
            className={cn('file:me-3 file:cursor-pointer file:rounded-xl file:border-0 file:bg-brand-navy file:px-4 file:py-2 file:text-white', InputClassName)}
          />
          {file && (
            <p className='text-sm text-brand-navy/60'>
              الملف المختار: <span className='font-bold text-brand-navy'>{file.name}</span> ({(file.size / 1024 / 1024).toFixed(2)} ميجابايت)
            </p>
          )}
        </div>
      </div>
      {error && <p className='text-sm font-bold text-destructive'>{error}</p>}
    </form>
  );
}
