import {cn} from 'cn';
import React from 'react';

export const boxVariants = {
  default:
    'bg-gradient-to-b from-white to-[#EDF5FB] border border-white shadow-[0_18px_40px_-24px_rgba(14,78,132,0.35),inset_0_1px_0_#FFFFFF] rounded-[48px] text-brand-navy',
  'dark-blue':
    'bg-gradient-to-br from-[#0E4E84] to-[#1C2A39] shadow-[0_18px_36px_-18px_rgba(14,78,132,0.65),inset_0_1px_0_rgba(255,255,255,0.18)] rounded-[48px] text-white',
  'light-blue':
    'bg-gradient-to-br from-[#EDF5FB] to-[#E3EFF8] border border-white shadow-[0_16px_32px_-18px_rgba(14,78,132,0.35),inset_0_1px_0_rgba(255,255,255,0.8)] rounded-[48px] text-brand-navy',
  'ice-cream':
    'bg-gradient-to-br from-[#E2C469] to-[#D4A72C] shadow-[0_16px_32px_-18px_rgba(212,167,44,0.55),inset_0_1px_0_rgba(255,255,255,0.35)] rounded-[40px] text-brand-navy',
  vanilla:
    'bg-gradient-to-br from-[#1466A6] to-[#0E4E84] shadow-[0_16px_32px_-18px_rgba(14,78,132,0.6),inset_0_1px_0_rgba(255,255,255,0.2)] rounded-[40px] text-white',
  purple:
    'bg-gradient-to-br from-[#1C2A39] to-[#0E4E84] shadow-[0_16px_32px_-18px_rgba(28,42,57,0.6),inset_0_1px_0_rgba(255,255,255,0.16)] rounded-[40px] text-white',
  'light-green':
    'bg-gradient-to-br from-[#EEF5FA] to-[#E4F0F9] border border-[#0E4E84]/10 shadow-[0_16px_32px_-18px_rgba(14,78,132,0.3),inset_0_1px_0_rgba(255,255,255,0.85)] rounded-[48px] text-brand-navy',
  black:
    'bg-gradient-to-br from-[#22354A] to-[#121C27] shadow-[0_18px_36px_-18px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.12)] rounded-[44px] text-white',
  'list-item':
    'bg-[#EEF5FA] border border-white/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_6px_16px_-12px_rgba(28,42,57,0.35)] text-brand-navy p-2 rounded-[22px]'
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
    <div onClick={onClick} dir={dir} className={cn('rounded-4xl', boxVariants[variant || 'default'], className)}>
      {children}
    </div>
  );
};

export default BrandBox;
