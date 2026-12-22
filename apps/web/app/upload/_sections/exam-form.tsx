'use client';
import {useEffect, useState} from 'react';
import Select from '@/components/select';
import Input, {InputClassName} from '@/components/input';
import {cn} from 'cn';
import {examTypeOptions} from '../_constants/upload';
import {useUploadTest} from '@/lib/api/tests/api';
import {useCourseOptions, useTeacherOptions} from '@/hooks/use-catalog-options';

export default function ExamForm({onPendingChange}: {onPendingChange?: (pending: boolean) => void}) {
  const [courseId, setCourseId] = useState('');
  const [teacherId, setTeacherId] = useState('');
  const [kind, setKind] = useState('');
  const [testDate, setTestDate] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [fileInputKey, setFileInputKey] = useState(0);
  const [error, setError] = useState('');

  const {options: courseOptions, isLoading: isCoursesLoading} = useCourseOptions();
  const {options: teacherOptions, isLoading: isTeachersLoading, isError: isTeachersError} = useTeacherOptions();
  const {mutate: uploadTest, isPending} = useUploadTest();

  const isLoading = isPending || isCoursesLoading || isTeachersLoading;

  useEffect(() => {
    onPendingChange?.(isPending);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPending]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!courseId || !teacherId || !kind || !testDate) {
      setError('يرجى تعبئة جميع الحقول المطلوبة');
      return;
    }
    if (!file) {
      setError('يرجى اختيار ملف الاختبار');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError('حجم الملف كبير جدًا، الحد الأقصى 10 ميجابايت');
      return;
    }
    setError('');

    uploadTest(
      {courseId, teacherId, testDate, kind: Number(kind), file},
      {
        onSuccess: () => {
          setCourseId('');
          setTeacherId('');
          setKind('');
          setTestDate('');
          setFile(null);
          setFileInputKey(prev => prev + 1);
        }
      }
    );
  }

  return (
    <form id='exam-form' onSubmit={handleSubmit} className='flex flex-col gap-6'>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
        <Select label='نوع الاختبار' options={examTypeOptions} placeholder={isPending ? 'جارٍ الرفع...' : 'اختر النوع'} value={kind} onValueChange={setKind} disabled={isLoading} />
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
        <Input label='تاريخ الاختبار' type='date' value={testDate} onChange={e => setTestDate(e.target.value)} disabled={isLoading} />
        <div className='flex w-full flex-col gap-2 md:col-span-2'>
          <label htmlFor='exam-file' className='text-base leading-4.75 font-bold text-brand-navy'>
            ملف الاختبار (صورة أو PDF)
          </label>
          <input
            key={fileInputKey}
            id='exam-file'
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
