import {Input as ShadcnInput} from '@repo/ui/components/ui/input';
import {cn} from 'cn';
import type {ComponentProps} from 'react';

type InputProps = ComponentProps<typeof ShadcnInput> & {
  label?: string;
  unstyled?: boolean;
};

export const InputClassName =
  'h-12 rounded-xl border border-brand-navy/10 bg-white px-4 text-brand-navy shadow-none transition-[border-color,box-shadow] placeholder:text-brand-navy/35 focus-visible:border-brand-blue/40 focus-visible:ring-2 focus-visible:ring-brand-blue/20 focus-visible:ring-offset-0';

const Input = ({label, id, className, unstyled = false, ...props}: InputProps) => {
  const inputId = id ?? `input-${label}`;

  return (
    <div className={cn('flex w-full flex-col gap-2', unstyled && 'contents')}>
      {label && (
        <label htmlFor={inputId} className='text-sm font-semibold text-brand-navy'>
          {label}
        </label>
      )}

      <ShadcnInput
        {...props}
        id={inputId}
        className={cn(
          !unstyled && InputClassName,
          unstyled && 'h-full w-full min-w-0 rounded-none border-0 bg-transparent p-0 shadow-none focus-visible:ring-0 focus-visible:ring-offset-0',
          className
        )}
      />
    </div>
  );
};

export default Input;
