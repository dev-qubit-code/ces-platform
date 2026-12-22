'use client';

import React, {useEffect, useState} from 'react';
import Select from '@/components/select';
import Input from '@/components/input';
import {Button} from '@repo/ui/components/ui/button';
import {IconPlus, IconX} from '@tabler/icons-react';
import {linkTypeOptions} from './../_constants/upload';
import {StudentLink} from './../_types/upload';
import {useCreateStudentInfo} from '@/lib/api/student-infos';

export default function PortfolioForm({onPendingChange}: {onPendingChange?: (pending: boolean) => void}) {
  const [name, setName] = useState('');
  const [major, setMajor] = useState('');
  const [about, setAbout] = useState('');
  const [technologies, setTechnologies] = useState<string[]>([]);
  const [techInput, setTechInput] = useState('');
  const [links, setLinks] = useState<StudentLink[]>([]);
  const [linkType, setLinkType] = useState('');
  const [linkUrl, setLinkUrl] = useState('');
  const [error, setError] = useState('');

  const {mutate: createStudentInfo, isPending} = useCreateStudentInfo();

  useEffect(() => {
    onPendingChange?.(isPending);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPending]);

  const handleAddTech = () => {
    if (techInput.trim() && !technologies.includes(techInput.trim())) {
      setTechnologies([...technologies, techInput.trim()]);
      setTechInput('');
    }
  };

  const handleRemoveTech = (index: number) => {
    setTechnologies(technologies.filter((_, i) => i !== index));
  };

  const handleAddLink = () => {
    if (linkType && linkUrl.trim()) {
      const typeLabel = linkTypeOptions.find(option => option.value === linkType)?.label ?? linkType;
      setLinks([...links, {type: linkType, typeLabel, url: linkUrl.trim()}]);
      setLinkUrl('');
      setLinkType('');
    }
  };

  const handleRemoveLink = (index: number) => {
    setLinks(links.filter((_, i) => i !== index));
  };

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (name.trim().length < 3 || !major.trim() || about.trim().length < 10) {
      setError('يرجى إدخال الاسم والتخصص ونبذة من 10 أحرف على الأقل');
      return;
    }
    setError('');

    createStudentInfo(
      {
        name: name.trim(),
        about: about.trim(),
        major: major.trim(),
        skills: technologies,
        sources: links.map(link => ({name: link.typeLabel, url: link.url}))
      },
      {
        onSuccess: () => {
          setName('');
          setMajor('');
          setAbout('');
          setTechnologies([]);
          setTechInput('');
          setLinks([]);
          setLinkType('');
          setLinkUrl('');
        }
      }
    );
  }

  return (
    <form id='portfolio-form' onSubmit={handleSubmit} className='flex flex-col gap-8'>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
        <Input label='اسم الطالب' placeholder='الاسم الرباعي' value={name} onChange={e => setName(e.target.value)} disabled={isPending} />
        <Input label='التخصص' placeholder='مثال: هندسة برمجيات' value={major} onChange={e => setMajor(e.target.value)} disabled={isPending} />

        <div className='flex flex-col gap-2 md:col-span-2'>
          <label htmlFor='portfolio-about' className='text-base font-bold text-brand-navy'>
            نبذة عنك
          </label>
          <textarea
            id='portfolio-about'
            rows={4}
            value={about}
            onChange={e => setAbout(e.target.value)}
            disabled={isPending}
            placeholder='تحدث عن مهاراتك وشغفك...'
            className='rounded-2xl border-0 bg-brand-mist p-4 text-brand-navy shadow-[inset_-4px_-4px_10px_rgba(255,255,255,0.75),inset_4px_6px_12px_rgba(28,42,57,0.14)] placeholder:text-[#7F8B96] focus-visible:ring-2 focus-visible:ring-brand-gold/50 focus-visible:ring-offset-0 resize-none outline-none'
          />
        </div>
      </div>

      <div className='flex flex-col gap-4 p-4 sm:p-6 bg-brand-paper rounded-3xl shadow-[inset_-4px_-4px_10px_rgba(255,255,255,0.75),inset_4px_6px_12px_rgba(28,42,57,0.05)] border border-brand-navy/5'>
        <label className='text-base font-bold text-brand-navy'>التقنيات (Technologies)</label>
        <div className='flex flex-col sm:flex-row sm:items-end gap-3'>
          <div className='flex-1'>
            <Input value={techInput} onChange={e => setTechInput(e.target.value)} placeholder='مثال: React' disabled={isPending} />
          </div>
          <Button type='button' onClick={handleAddTech} disabled={isPending} className='h-13.5 rounded-2xl bg-brand-navy hover:bg-brand-blue px-6 w-full sm:w-auto justify-center'>
            <IconPlus size={20} className='text-white' />
          </Button>
        </div>
        {technologies.length > 0 && (
          <div className='flex flex-wrap gap-2 mt-2'>
            {technologies.map((tech, i) => (
              <div key={i} className='flex items-center gap-2 bg-brand-mist px-4 py-2 rounded-xl text-sm font-bold text-brand-navy shadow-sm'>
                <span>{tech}</span>
                <button type='button' onClick={() => handleRemoveTech(i)} className='text-red-500 hover:text-red-700'>
                  <IconX size={16} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className='flex flex-col gap-4 p-4 sm:p-6 bg-brand-paper rounded-3xl shadow-[inset_-4px_-4px_10px_rgba(255,255,255,0.75),inset_4px_6px_12px_rgba(28,42,57,0.05)] border border-brand-navy/5'>
        <label className='text-base font-bold text-brand-navy'>الروابط الشخصية</label>
        <div className='flex flex-col sm:flex-row sm:items-end gap-3'>
          <div className='w-full sm:w-1/3'>
            <Select label='' options={linkTypeOptions} placeholder='نوع الرابط' value={linkType} onValueChange={setLinkType} disabled={isPending} />
          </div>
          <div className='flex-1'>
            <Input value={linkUrl} onChange={e => setLinkUrl(e.target.value)} placeholder='https://...' disabled={isPending} />
          </div>
          <Button type='button' onClick={handleAddLink} disabled={isPending} className='h-13.5 rounded-2xl bg-brand-navy hover:bg-brand-blue px-6 w-full sm:w-auto justify-center'>
            <IconPlus size={20} className='text-white' />
          </Button>
        </div>
        {links.length > 0 && (
          <div className='flex flex-col gap-2 mt-2'>
            {links.map((link, i) => (
              <div key={i} className='flex items-center justify-between gap-3 bg-brand-mist px-4 py-3 rounded-xl text-sm font-bold text-brand-navy shadow-sm'>
                <div className='flex flex-wrap items-center gap-2 sm:gap-3 min-w-0'>
                  <span className='text-brand-blue bg-white px-3 py-1 rounded-lg shadow-sm shrink-0'>{link.typeLabel}</span>
                  <span className='text-brand-navy/70 font-mono break-all' dir='ltr'>
                    {link.url}
                  </span>
                </div>
                <button type='button' onClick={() => handleRemoveLink(i)} className='text-red-500 hover:text-red-700'>
                  <IconX size={18} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {error && <p className='text-sm font-bold text-destructive'>{error}</p>}
    </form>
  );
}
