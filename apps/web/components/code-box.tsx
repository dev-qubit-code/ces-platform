import React from 'react';
import BrandBox from './brand-box';
import {cn} from 'cn';

interface CodeBoxProps {
  fileName?: string;
  hasActionWindow?: boolean;
  children?: React.ReactNode;
  className?: string;
}
const CodeBox = ({fileName, className, children, hasActionWindow}: CodeBoxProps) => {
  return (
    <BrandBox dir='ltr' variant='black' className={cn('p-4', className)}>
      {(fileName || hasActionWindow) && (
        <div className='flex gap-x-3 items-center justify-start'>
          {hasActionWindow && (
            <div className='flex gap-1.5'>
              <div className='size-2.5 rounded-full bg-brand-gold' />
              <div className='size-2.5 rounded-full bg-[#5b9bc9]' />
              <div className='size-2.5 rounded-full bg-white/25' />
            </div>
          )}
          {fileName && <div className='rounded-lg text-sm py-0.5 px-2 bg-white/10 text-white/80'>{fileName}</div>}
        </div>
      )}
      {children}
    </BrandBox>
  );
};

export default CodeBox;
