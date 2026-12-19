import {SidebarTrigger} from './ui/sidebar';
import {Separator} from './ui/separator';
import {Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator} from './ui/breadcrumb';
import React from 'react';
export type TBreadcrumb = {
  title: string;
  url: string;
};
interface HeaderProps {
  breadcrumb: TBreadcrumb[];
}
const Header = ({breadcrumb}: HeaderProps) => {
  return (
    <header className='sticky top-0 z-20 flex h-16 shrink-0 items-center gap-2 border-b border-border/70 bg-background/80 backdrop-blur-md'>
      <div className='flex items-center gap-2 px-4'>
        <SidebarTrigger className='rounded-xl border border-border/70 bg-card text-foreground shadow-sm hover:bg-secondary' />
        <Separator orientation='vertical' className='mx-1 h-5 bg-gold/70' />
        <Breadcrumb>
          <BreadcrumbList className='text-sm'>
            {breadcrumb.map((item, index) => (
              <React.Fragment key={index}>
                <BreadcrumbItem className='hidden md:block'>
                  <BreadcrumbLink href={item.url} className={index === breadcrumb.length - 1 ? 'font-semibold text-foreground' : 'text-muted-foreground transition-colors hover:text-primary'}>
                    {item.title}
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className='hidden text-muted-foreground/60 md:block' />
              </React.Fragment>
            ))}
          </BreadcrumbList>
        </Breadcrumb>
      </div>
    </header>
  );
};

export default Header;
