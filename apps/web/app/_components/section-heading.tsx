import React from 'react';

interface SectionHeadingProps {
  title: string;
  description?: string;
  children?: React.ReactNode;
}

const SectionHeading = ({title, description, children}: SectionHeadingProps) => {
  return (
    <div className='mx-auto mb-10 flex max-w-[660px] flex-col items-center text-center'>
      <h2 className='text-balance text-[clamp(26px,3.8vw,42px)] font-bold leading-[1.25] text-brand-navy'>{title}</h2>
      {description && <p className='mt-3 text-pretty text-base leading-7 text-brand-navy/60 sm:text-[17px]'>{description}</p>}
      {children && <div className='mt-5'>{children}</div>}
    </div>
  );
};

export default SectionHeading;
