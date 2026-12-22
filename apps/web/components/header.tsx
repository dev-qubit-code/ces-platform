'use client';

import Link from 'next/link';
import Image from 'next/image';
import CESLogo from '@/public/ces-logo.png';
import {usePathname} from 'next/navigation';
import {IconMenu2, IconUpload, IconX} from '@tabler/icons-react';
import {cn} from 'cn';
import {useEffect, useState} from 'react';

type LenisLike = {stop: () => void; start: () => void};

const navItems = [
  {href: '/', title: 'الرئيسية'},
  {href: '/tests', title: 'الاختبارات'},
  {href: '/memoirs', title: 'الملازم'},
  {href: '/students', title: 'دليل الطلاب'},
  {href: '/news', title: 'الأخبار'},
  {href: '/about', title: 'عن الجمعية'},
  {href: '/report', title: 'بلاغ'}
];

const desktopNav = navItems.slice(0, 6);

const Header = () => {
  const path = usePathname() || '/';
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const lenis = (window as unknown as {__lenis?: LenisLike}).__lenis;
    if (menuOpen) {
      lenis?.stop();
    } else {
      lenis?.start();
    }
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <header data-site-header className='fixed inset-x-0 top-4.5 z-50 px-4'>
      <div className='relative mx-auto w-full max-w-192.5'>
        <div className='site-header-shell flex h-[50px] items-center justify-between gap-2 rounded-2xl border border-white/10 bg-brand-navy/80 px-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_18px_40px_-24px_rgba(14,78,132,0.65)] backdrop-blur-xl backdrop-saturate-150'>
          <Link href='/' className='flex shrink-0 items-center gap-2 ps-1' onClick={() => setMenuOpen(false)}>
            <span className='grid size-8 place-items-center overflow-hidden rounded-full bg-white'>
              <Image src={CESLogo} width={28} height={28} alt='شعار جمعية هندسة الحاسوب' className='size-7 object-contain' />
            </span>
            <span className='hidden text-[13px] font-semibold text-white sm:block'>جمعية هندسة الحاسوب</span>
          </Link>

          <nav aria-label='التنقل الرئيسي' className='hidden lg:block'>
            <ul className='flex items-center gap-0.5'>
              {desktopNav.map(item => (
                <HeaderItem key={item.href} href={item.href} title={item.title} path={path} />
              ))}
            </ul>
          </nav>

          <div className='flex shrink-0 items-center gap-1'>
            <Link
              href='/upload'
              className='inline-flex h-9 items-center gap-1.5 rounded-[10px] bg-white px-3 text-[13px] font-semibold text-brand-navy transition-colors hover:bg-brand-mist focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'
            >
              <IconUpload size={15} aria-hidden='true' />
              <span className='hidden sm:inline'>ارفع محتوى</span>
            </Link>
            <button
              type='button'
              className='grid size-9 place-items-center rounded-[10px] text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:hidden'
              aria-label={menuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(prev => !prev)}
            >
              {menuOpen ? <IconX size={20} aria-hidden='true' /> : <IconMenu2 size={20} aria-hidden='true' />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            aria-label='قائمة الجوال'
            className='site-mobile-menu absolute inset-x-0 top-full mt-2 rounded-2xl border border-brand-navy/10 bg-white p-2 shadow-[var(--shadow-lift)] lg:hidden'
          >
            <ul className='flex flex-col'>
              {navItems.map(item => {
                const isActive = item.href === '/' ? path === '/' : path.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={cn(
                        'block rounded-xl px-4 py-2.5 text-sm transition-colors',
                        isActive ? 'bg-brand-mist font-semibold text-brand-blue' : 'text-brand-navy/75 hover:bg-brand-mist'
                      )}
                    >
                      {item.title}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </div>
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
        aria-current={isActive ? 'page' : undefined}
        className={cn(
          'inline-flex h-7 items-center justify-center whitespace-nowrap rounded-lg px-2 text-[12.5px] transition-colors duration-150',
          isActive ? 'bg-white/10 font-semibold text-white' : 'text-white/70 hover:text-white'
        )}
      >
        {title}
      </Link>
    </li>
  );
}
