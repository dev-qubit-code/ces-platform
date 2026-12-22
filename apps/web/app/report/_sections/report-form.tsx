'use client';
import BrandBox from '@/components/brand-box';
import Input from '@/components/input';
import Select from '@/components/select';
import Textarea from '@/components/textarea';
import {Button} from '@repo/ui/components/ui/button';
import {useCreateReport} from '@/lib/api/issus';
import type {TReportPriority} from '@/lib/api/issus/type';
import {IconCircleCheck} from '@tabler/icons-react';
import {Spinner} from '@/components/loader';
import React, {useState} from 'react';

const listOfPriorities: {label: string; value: string}[] = [
  {label: 'عالية', value: 'high'},
  {label: 'متوسطة', value: 'medium'},
  {label: 'منخفضة', value: 'low'}
];

const priorityMap: Record<string, TReportPriority> = {
  high: 2,
  medium: 1,
  low: 0
};

const ReportForm = () => {
  const [relatedSection, setRelatedSection] = useState('');
  const [contentName, setContentName] = useState('');
  const [description, setDescription] = useState('');
  const [contactMethod, setContactMethod] = useState('');
  const [selectedPriority, setSelectedPriority] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const {mutate: createReport, isPending} = useCreateReport();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(false);

    if (!description.trim()) {
      setError('وصف المشكلة مطلوب');
      return;
    }
    if (!selectedPriority) {
      setError('اختر الأولوية');
      return;
    }
    setError('');

    const lines = [
      relatedSection.trim() && `القسم المتعلق: ${relatedSection.trim()}`,
      `وصف المشكلة: ${description.trim()}`,
      contactMethod.trim() && `وسيلة تواصل للمتابعة: ${contactMethod.trim()}`
    ].filter(Boolean);

    createReport(
      {
        title: contentName.trim() || relatedSection.trim() || 'بلاغ من الموقع',
        description: lines.join('\n'),
        priority: priorityMap[selectedPriority]
      },
      {
        onSuccess: () => {
          setRelatedSection('');
          setContentName('');
          setDescription('');
          setContactMethod('');
          setSelectedPriority('');
          setSent(true);
        }
      }
    );
  }

  return (
    <BrandBox className='flex-1 rounded-2xl'>
      <form className='space-y-3 p-4 sm:p-7 rounded-xl mt-4 sm:mt-10' onSubmit={handleSubmit}>
        <div className='flex flex-col sm:flex-row gap-3 sm:gap-5'>
          <Input label='القسم المتعلق' value={relatedSection} onChange={e => setRelatedSection(e.target.value)} disabled={isPending} />
          <Input label='اسم المحتوى (اختياري)' value={contentName} onChange={e => setContentName(e.target.value)} disabled={isPending} />
        </div>
        <Textarea label='وصف المشكلة' value={description} onChange={e => setDescription(e.target.value)} disabled={isPending} required />
        <Select label='الأولوية' className='rounded-xl' options={listOfPriorities} value={selectedPriority} onValueChange={e => setSelectedPriority(e)} disabled={isPending} />
        <Input label='وسيلة تواصل للمتابعة (اختياري)' value={contactMethod} onChange={e => setContactMethod(e.target.value)} disabled={isPending} />
        {error && <p className='text-sm font-bold text-destructive'>{error}</p>}
        {sent && (
          <div className='flex items-center gap-2 rounded-xl bg-brand-mist px-4 py-3 text-sm font-bold text-brand-navy'>
            <IconCircleCheck size={20} />
            تم إرسال البلاغ بنجاح، وسيتم مراجعته من قبل الفريق.
          </div>
        )}
        <Button variant={'website-primary'} className={'gap-2 rounded-xl w-full sm:w-auto justify-center'} type='submit' disabled={isPending}>
          {isPending && <Spinner size='sm' />}
          {isPending ? 'جارٍ الإرسال...' : 'أرسل البلاغ'}
        </Button>
      </form>
    </BrandBox>
  );
};

export default ReportForm;
