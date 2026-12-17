import {Textarea as ShadcnTextarea} from '@repo/ui/components/ui/textarea';
import {cn} from 'cn';
import type {ComponentProps} from 'react';

type TextareaProps = ComponentProps<typeof ShadcnTextarea> & {
  label?: string;
  unstyled?: boolean;
};

export const TextareaClassName =
  'min-h-32 resize-y rounded-xl border border-brand-navy/10 bg-white px-4 py-3 text-brand-navy shadow-none transition-[border-color,box-shadow] placeholder:text-brand-navy/35 focus-visible:border-brand-blue/40 focus-visible:ring-2 focus-visible:ring-brand-blue/20 focus-visible:ring-offset-0';

const Textarea = ({label, id, className, unstyled = false, ...props}: TextareaProps) => {
  const textareaId = id ?? `textarea-${label}`;

  return (
    <div className={cn('flex w-full flex-col gap-2', unstyled && 'contents')}>
      {label && (
        <label htmlFor={textareaId} className='text-sm font-semibold text-brand-navy'>
          {label}
        </label>
      )}

      <ShadcnTextarea
        {...props}
        id={textareaId}
        className={cn(
          !unstyled && TextareaClassName,
          unstyled && 'h-full w-full min-w-0 resize-none rounded-none border-0 bg-transparent p-0 shadow-none focus-visible:ring-0 focus-visible:ring-offset-0',
          className
        )}
      />
    </div>
  );
};

export default Textarea;
