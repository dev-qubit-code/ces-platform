import {Input as ShadcnInput} from '@repo/ui/components/ui/input';
import {cn} from 'cn';
import type {ComponentProps} from 'react';

type InputProps = ComponentProps<typeof ShadcnInput> & {
  label?: string;
  unstyled?: boolean;
};

export const InputClassName = 'h-13.5 rounded-2xl border-0 bg-brand-mist px-4 text-brand-navy shadow-[inset_-4px_-4px_10px_rgba(255,255,255,0.75),inset_4px_6px_12px_rgba(28,42,57,0.14)] placeholder:text-brand-navy/40 focus-visible:ring-2 focus-visible:ring-brand-gold/50 focus-visible:ring-offset-0';

const Input = ({label, id, className, unstyled = false, ...props}: InputProps) => {
  const inputId = id ?? `input-${label}`;

  return (
    <div className={cn('flex w-full flex-col gap-2', unstyled && 'contents')}>
      {label && (
        <label htmlFor={inputId} className='text-base leading-4.75 font-bold text-brand-navy'>
          {label}
        </label>
      )}

      <ShadcnInput {...props} id={inputId} className={cn(!unstyled && InputClassName, unstyled && 'h-full w-full min-w-0 rounded-none border-0 bg-transparent p-0 shadow-none focus-visible:ring-0 focus-visible:ring-offset-0', className)} />
    </div>
  );
};

export default Input;
