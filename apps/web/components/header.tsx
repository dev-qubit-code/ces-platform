'use client';

import BrandBox from './brand-box';
import Link from 'next/link';
import Image from 'next/image';
import CESLogo from '@/public/ces-logo.png';
import {Button, buttonVariants} from '@repo/ui/components/ui/button';
import {usePathname} from 'next/navigation';
import {IconMenu2, IconUpload, IconX} from '@tabler/icons-react';
import {cn} from 'cn';
import {useState} from 'react';

const navItems = [
  {href: '/', title: 'الرئيسية'},
  {href: '/tests', title: 'الاختبارات'},
  {href: '/memoirs', title: 'الملازم'},
  {href: '/students', title: 'دليل الطلاب'},
  {href: '/news', title: 'الأخبار'},
  {href: '/about', title: 'عن الجمعية'},
  {href: '/report', title: 'بلاغ'}
];

const Header = () => {
  const path = usePathname() || '/';
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className='custom-container'>
      <BrandBox className='flex min-h-15 w-full items-center justify-between p-3 shadow-sm transition-all duration-300 hover:shadow-md'>
        <Link href='/' className='flex items-center gap-2 group' onClick={() => setMenuOpen(false)}>
          <div className='overflow-hidden rounded-full'>
            <Image src={CESLogo} width={40} height={40} alt='ces-logo' className='transform transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3' />
          </div>
          <h5 className='hidden min-[400px]:block text-base sm:text-lg font-semibold tracking-tight transition-colors duration-300 group-hover:text-primary'>جمعية هندسة الحاسوب</h5>
        </Link>

        <nav aria-label='التنقل الرئيسي' className='hidden md:block'>
          <ul className='flex items-center gap-1.5'>
            {navItems.map(item => (
              <HeaderItem key={item.href} href={item.href} title={item.title} path={path} />
            ))}
          </ul>
        </nav>

        <div className='flex items-center gap-2'>
          <Link href='/upload' className={cn(buttonVariants({variant: 'website-primary'}), 'shrink-0 gap-2 group transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg')}>
            <IconUpload size={20} className='transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110' />
            <span className='hidden sm:inline'>ارفع محتوى</span>
          </Link>
          <Button variant='ghost' size='icon' className='md:hidden' aria-label={menuOpen ? 'إغلاق القائمة' : 'فتح القائمة'} aria-expanded={menuOpen} onClick={() => setMenuOpen(prev => !prev)}>
            {menuOpen ? <IconX size={22} /> : <IconMenu2 size={22} />}
          </Button>
        </div>
      </BrandBox>

      {menuOpen && (
        <nav aria-label='قائمة الجوال' className='mt-2 rounded-2xl border border-[#1C2A39]/10 bg-[#FBFDFF] p-3 shadow-md md:hidden'>
          <ul className='flex flex-col gap-1'>
            {navItems.map(item => {
              const isActive = item.href === '/' ? path === '/' : path.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={cn('block rounded-xl px-4 py-2.5 text-sm font-bold transition-colors', isActive ? 'bg-[#E4EFF8] text-text-primary' : 'text-[#1C2A39]/70 hover:bg-[#EEF5FA]')}
                  >
                    {item.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Header;

function HeaderItem({title, href, path}: {title: string; href: string; path: string}) {
  const isActive = href === '/' ? path === '/' : path.startsWith(href);

  return (
    <li className='list-none'>
      <Link
        href={href}
        className={cn(
          'inline-flex items-center justify-center rounded-[16px] px-4 py-2 text-sm whitespace-nowrap transition-all duration-300 ease-in-out hover:bg-[#E4EFF8]/60',
          isActive ? 'bg-[#E4EFF8] shadow-[inset_-4px_-4px_10px_rgba(255,255,255,0.85098),inset_4px_5px_10px_rgba(28,42,57,0.160784)] text-text-primary font-bold' : 'text-text-primary/70 font-medium'
        )}
      >
        {title}
      </Link>
    </li>
  );
}
