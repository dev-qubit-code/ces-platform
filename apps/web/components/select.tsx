'use client';
import {Select as ShadcnSelect, SelectContent, SelectItem, SelectTrigger, SelectValue} from '@repo/ui/components/ui/select';
import {cn} from 'cn';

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
  const id = `select-${label || placeholder}`;

  return (
    <div className={cn('flex w-full flex-col gap-2', outerClassName)}>
      {label && (
        <label htmlFor={id} className='text-start text-sm font-semibold text-brand-navy'>
          {label}
        </label>
      )}

      <ShadcnSelect
        value={value}
        defaultValue={defaultValue}
        onValueChange={value => {
          if (value !== null) {
            onValueChange?.(value);
          }
        }}
        disabled={disabled}
      >
        <SelectTrigger
          id={id}
          className={cn(
            'min-h-12 w-full rounded-xl border border-brand-navy/10 bg-white px-4 text-brand-navy shadow-none focus:ring-2 focus:ring-brand-blue/20 focus:ring-offset-0',
            className
          )}
        >
          <SelectValue>{options.find(option => option.value === (value ?? defaultValue))?.label ?? placeholder}</SelectValue>
        </SelectTrigger>

        <SelectContent>
          {options.map(option => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </ShadcnSelect>
    </div>
  );
};

export default Select;
