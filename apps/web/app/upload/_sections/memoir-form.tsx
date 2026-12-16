'use client';
import {useEffect, useState} from 'react';
import Select from '@/components/select';
import Input from '@/components/input';
import {useCreateNote} from '@/api/notes/api';
import {useCourseOptions, useTeacherOptions} from '@/hooks/use-catalog-options';

export default function MemoirForm({onPendingChange}: {onPendingChange?: (pending: boolean) => void}) {
  const [name, setName] = useState('');
  const [courseId, setCourseId] = useState('');
  const [teacherId, setTeacherId] = useState('');
  const [date, setDate] = useState('');
  const [error, setError] = useState('');

  const {options: courseOptions, isLoading: isCoursesLoading} = useCourseOptions();
  const {options: teacherOptions, isLoading: isTeachersLoading} = useTeacherOptions();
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
    setError('');

    createNote(
      {name: name.trim(), courseId, teacherId, date},
      {
        onSuccess: () => {
          setName('');
          setCourseId('');
          setTeacherId('');
          setDate('');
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
          placeholder={isTeachersLoading ? 'جاري التحميل...' : 'اختر الدكتور'}
          value={teacherId}
          onValueChange={setTeacherId}
          disabled={isLoading}
        />
        <Input label='تاريخ الملزمة' type='date' value={date} onChange={e => setDate(e.target.value)} disabled={isLoading} />
      </div>
      {error && <p className='text-sm font-bold text-destructive'>{error}</p>}
    </form>
  );
}
