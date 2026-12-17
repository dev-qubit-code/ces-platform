import {cn} from 'cn';
import React from 'react';

export const boxVariants = {
  default: 'bg-gradient-to-b from-white to-[#F3F9FD] border border-white shadow-[0_18px_40px_-24px_rgba(14,78,132,0.35),inset_0_1px_0_#FFFFFF] rounded-[48px]',
  'dark-blue': 'bg-gradient-to-br from-[#1B7BC8] to-[#0E4E84] shadow-[0_18px_36px_-18px_rgba(14,78,132,0.65),inset_0_1px_0_rgba(255,255,255,0.25)] rounded-[48px] text-white',
  'light-blue': 'bg-gradient-to-br from-[#A5D9F7] to-[#7CC3EE] shadow-[0_16px_32px_-18px_rgba(76,159,211,0.7),inset_0_1px_0_rgba(255,255,255,0.6)] rounded-[48px]',
  'ice-cream': 'bg-gradient-to-br from-[#FBE08A] to-[#F2C95A] shadow-[0_16px_32px_-18px_rgba(207,165,42,0.65),inset_0_1px_0_rgba(255,255,255,0.55)] rounded-[40px]',
  vanilla: 'bg-gradient-to-br from-[#FFC4AD] to-[#FFA98A] shadow-[0_16px_32px_-18px_rgba(219,118,83,0.65),inset_0_1px_0_rgba(255,255,255,0.55)] rounded-[40px]',
  purple: 'bg-gradient-to-br from-[#C6B8FF] to-[#A995F7] shadow-[0_16px_32px_-18px_rgba(138,112,232,0.65),inset_0_1px_0_rgba(255,255,255,0.5)] rounded-[40px]',
  'light-green': 'bg-gradient-to-br from-[#A3E7C4] to-[#7FD4A8] shadow-[0_16px_32px_-18px_rgba(70,174,128,0.6),inset_0_1px_0_rgba(255,255,255,0.55)] rounded-[48px]',
  black: 'bg-gradient-to-br from-[#333D49] to-[#1F262E] shadow-[0_18px_36px_-18px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.12)] rounded-[44px] text-white',
  'list-item': 'bg-[#EEF5FA] border border-white/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_6px_16px_-12px_rgba(28,42,57,0.35)] text-black p-2 rounded-[22px]'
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
