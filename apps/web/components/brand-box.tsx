import {cn} from 'cn';
import React from 'react';

export const boxVariants = {
  default: 'bg-white border border-brand-navy/8 shadow-[var(--shadow-card)] rounded-3xl',
  'dark-blue': 'bg-gradient-to-br from-[#163a5c] to-[#0e4e84] shadow-[0_24px_48px_-24px_rgba(14,78,132,0.6)] rounded-3xl text-white',
  'light-blue': 'bg-gradient-to-br from-[#dcebf6] to-[#b9d9ef] shadow-[0_18px_36px_-24px_rgba(14,78,132,0.45)] rounded-3xl text-brand-navy',
  'ice-cream': 'bg-gradient-to-br from-[#e3ba4a] to-[#d4a72c] shadow-[0_20px_38px_-22px_rgba(212,167,44,0.75)] rounded-3xl text-brand-navy',
  vanilla: 'bg-gradient-to-br from-[#f7edd2] to-[#ead39a] shadow-[0_18px_36px_-24px_rgba(212,167,44,0.55)] rounded-3xl text-brand-navy',
  purple: 'bg-gradient-to-br from-[#edf5fb] to-[#cfe3f3] shadow-[0_18px_36px_-24px_rgba(14,78,132,0.4)] rounded-3xl text-brand-navy',
  'light-green': 'bg-gradient-to-br from-[#f4f9fd] to-[#dcebf6] shadow-[0_18px_36px_-24px_rgba(14,78,132,0.38)] rounded-3xl text-brand-navy',
  black: 'bg-gradient-to-br from-[#1c2a39] to-[#101d2a] shadow-[0_24px_48px_-24px_rgba(16,29,42,0.7)] rounded-3xl text-white',
  'list-item': 'bg-white border border-brand-navy/8 shadow-[var(--shadow-card)] text-brand-navy p-2 rounded-3xl'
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
    <div onClick={onClick} dir={dir} className={cn('rounded-3xl', boxVariants[variant || 'default'], className)}>
      {children}
    </div>
  );
};

export default BrandBox;
