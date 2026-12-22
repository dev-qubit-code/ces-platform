import {cn} from 'cn';
import React from 'react';

export const boxVariants = {
  default:
    'bg-gradient-to-b from-white to-brand-paper border border-white shadow-[0_18px_40px_-24px_var(--color-brand-navy),inset_0_1px_0_#FFFFFF] rounded-[48px] text-brand-navy',
  'dark-blue':
    'bg-gradient-to-br from-brand-blue to-brand-navy shadow-[0_18px_36px_-18px_var(--color-brand-navy),inset_0_1px_0_rgba(255,255,255,0.18)] rounded-[48px] text-white',
  'light-blue':
    'bg-gradient-to-br from-brand-paper to-brand-mist border border-white shadow-[0_16px_32px_-18px_var(--color-brand-navy),inset_0_1px_0_rgba(255,255,255,0.8)] rounded-[48px] text-brand-navy',
  'ice-cream':
    'bg-gradient-to-br from-[color-mix(in_srgb,var(--color-brand-gold)_72%,white)] to-brand-gold shadow-[0_16px_32px_-18px_var(--color-brand-gold),inset_0_1px_0_rgba(255,255,255,0.35)] rounded-[40px] text-brand-navy',
  vanilla:
    'bg-gradient-to-br from-brand-blue/80 to-brand-blue shadow-[0_16px_32px_-18px_var(--color-brand-blue),inset_0_1px_0_rgba(255,255,255,0.2)] rounded-[40px] text-white',
  purple:
    'bg-gradient-to-br from-brand-navy to-brand-blue shadow-[0_16px_32px_-18px_var(--color-brand-navy),inset_0_1px_0_rgba(255,255,255,0.16)] rounded-[40px] text-white',
  'light-green':
    'bg-gradient-to-br from-brand-mist to-brand-paper border border-brand-blue/10 shadow-[0_16px_32px_-18px_var(--color-brand-blue),inset_0_1px_0_rgba(255,255,255,0.85)] rounded-[48px] text-brand-navy',
  black:
    'bg-gradient-to-br from-brand-navy to-[color-mix(in_srgb,var(--color-brand-navy)_55%,black)] shadow-[0_18px_36px_-18px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.12)] rounded-[44px] text-white',
  'list-item':
    'bg-brand-mist border border-white/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_6px_16px_-12px_var(--color-brand-navy)] text-brand-navy p-2 rounded-[22px]'
};
export interface BrandBoxProps {
  className?: string;
  onClick?: () => void;
  variant?: keyof typeof boxVariants;
  children?: React.ReactNode;
  dir?: 'ltr' | 'rtl';
}
const BrandBox = ({className, onClick, dir = 'rtl', variant, children}: BrandBoxProps) => {
  return (
    <div onClick={onClick} dir={dir} data-brand-box={variant || 'default'} className={cn('rounded-4xl', boxVariants[variant || 'default'], className)}>
      {children}
    </div>
  );
};

export default BrandBox;
