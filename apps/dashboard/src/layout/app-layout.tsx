import {AppDialog} from '@/components/app-dialog';
import {AppSheet} from '@/components/app-sheet';
import Header from '@/components/header';
import {AppSidebar} from '@/components/sidebar/app-sidebar';
import {SidebarProvider, SidebarInset} from '@/components/ui/sidebar';
import {LayoutProvider} from '@/context/layout-provider';
import {useHeader} from '@/store/header-store';
import {Outlet} from 'react-router';

const AppLayout = () => {
  const breadcrumb = useHeader(state => state.breadcrumb);
  return (
    <div className='min-w-0 max-w-full'>
      <LayoutProvider>
        <SidebarProvider>
          <AppSidebar />
          <SidebarInset className='relative min-h-svh'>
            <Header breadcrumb={breadcrumb} />
            <div className='mx-auto w-full min-w-0 max-w-[1400px] flex-1 p-4 pb-16 md:p-6 md:pb-20'>
              <Outlet />
            </div>
            <AppSheet />
            <AppDialog />
            <footer className='absolute bottom-0 w-full border-t border-border/70 bg-card/50 py-3 text-center text-xs text-muted-foreground backdrop-blur-sm'>
              جميع الحقوق محفوظة © {new Date().getFullYear()} جمعية هندسة الحاسوب — <span className='text-gold'>CES Platform</span>
            </footer>
          </SidebarInset>
        </SidebarProvider>
      </LayoutProvider>
    </div>
  );
};

export default AppLayout;
