'use client';
import {useEffect, useRef, useState} from 'react';
import {cn} from 'cn';
import {IconCheck, IconChevronDown, IconSearch, IconX} from '@tabler/icons-react';

type SelectOption = {
  label: string;
  value: string;
};

type SelectProps = {
  label: string;
  placeholder?: string;
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  className?: string;
  outerClassName?: string;
  disabled?: boolean;
};

const Select = ({label, placeholder = 'اختر', options, value, defaultValue, onValueChange, className, outerClassName, disabled}: SelectProps) => {
  const id = `select-${label}`;
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState<string | undefined>(defaultValue);
  const currentValue = isControlled ? value : internalValue;

  const selectedLabel = options.find(option => option.value === currentValue)?.label;

  const filtered = query.trim() ? options.filter(option => option.label.toLowerCase().includes(query.trim().toLowerCase())) : options;

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
        setQuery('');
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        setQuery('');
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  function handleSelect(next: string) {
    if (!isControlled) setInternalValue(next);
    onValueChange?.(next);
    setOpen(false);
    setQuery('');
  }

  return (
    <div ref={containerRef} className={cn('relative flex w-full flex-col gap-2', outerClassName)}>
      <label htmlFor={id} className="text-right font-['Tajawal'] text-base leading-[19px] font-bold text-brand-navy">
        {label}
      </label>

      <button
        id={id}
        type='button'
        disabled={disabled}
        aria-haspopup='listbox'
        aria-expanded={open}
        onClick={() => !disabled && setOpen(prev => !prev)}
        className={cn(
          'flex min-h-10 w-full items-center justify-between gap-2 rounded-2xl border-0 bg-brand-mist px-4 text-brand-navy shadow-[inset_-4px_-4px_10px_rgba(255,255,255,0.75),inset_4px_6px_12px_rgba(28,42,57,0.14)] transition-colors focus:outline-none focus:ring-2 focus:ring-brand-gold/50 disabled:cursor-not-allowed disabled:opacity-60',
          className
        )}
      >
        <span className={cn('truncate', !selectedLabel && 'text-brand-navy/45')}>{selectedLabel ?? placeholder}</span>
        <IconChevronDown size={16} className={cn('shrink-0 text-brand-navy/55 transition-transform', open && 'rotate-180')} aria-hidden='true' />
      </button>

      {open && (
        <div className='absolute left-0 right-0 top-full z-50 mt-1 overflow-hidden rounded-2xl border border-brand-navy/10 bg-white shadow-[0_18px_40px_-24px_rgba(14,78,132,0.45)]'>
          <div className='border-b border-brand-navy/8 p-2'>
            <div className='flex items-center gap-2 rounded-xl bg-brand-mist px-3 py-2'>
              <IconSearch size={15} className='shrink-0 text-brand-navy/45' aria-hidden='true' />
              <input
                type='search'
                value={query}
                onChange={event => setQuery(event.target.value)}
                placeholder='بحث...'
                aria-label={`بحث في ${label}`}
                className='h-7 w-full bg-transparent text-sm text-brand-navy outline-none placeholder:text-brand-navy/40'
                autoFocus
              />
              {query && (
                <button type='button' onClick={() => setQuery('')} aria-label='مسح البحث' className='shrink-0 cursor-pointer text-brand-navy/45 hover:text-brand-navy'>
                  <IconX size={14} />
                </button>
              )}
            </div>
          </div>
          <div className='max-h-60 overflow-y-auto p-1'>
            {filtered.length === 0 ? (
              <div className='px-3 py-4 text-center text-sm text-brand-navy/55'>لا توجد نتائج</div>
            ) : (
              filtered.map(option => (
                <button
                  key={option.value}
                  type='button'
                  onClick={() => handleSelect(option.value)}
                  className={cn(
                    'flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-right text-sm transition-colors',
                    option.value === currentValue ? 'bg-brand-paper font-bold text-brand-blue' : 'text-brand-navy hover:bg-brand-mist'
                  )}
                >
                  <span className='truncate'>{option.label}</span>
                  {option.value === currentValue && <IconCheck size={15} className='shrink-0 text-brand-blue' aria-hidden='true' />}
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Select;
