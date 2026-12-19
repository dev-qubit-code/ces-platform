import * as React from 'react';
import {SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar} from '@/components/ui/sidebar';
import {Kbd, KbdGroup} from '@/components/ui/kbd';
import {Tooltip, TooltipContent, TooltipTrigger} from '@/components/ui/tooltip';

type TeamSwitcherProps = {
  teams: {
    name: string;
    logo: React.ElementType;
    plan: string;
  }[];
};

export function TeamSwitcher({teams}: TeamSwitcherProps) {
  const [activeTeam] = React.useState(teams[0]);
  const {open, setOpen} = useSidebar();
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <Tooltip>
          <TooltipTrigger className={'w-full'}>
            <SidebarMenuButton
              onClick={() => {
                setOpen(!open);
              }}
              size='lg'
              className='h-auto gap-3 rounded-2xl px-2 py-2 data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground hover:bg-sidebar-accent'
            >
              <div className='flex aspect-square size-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1 shadow-[0_10px_22px_-10px_rgba(212,167,44,0.85)] ring-1 ring-sidebar-border/60'>
                <img src='/ces-logo.png' alt={activeTeam.name} className='size-full object-contain' />
              </div>

              <div className='grid min-w-0 flex-1 text-start text-sm leading-tight'>
                <span className='truncate text-[15px] font-bold tracking-wide text-sidebar-foreground'>{activeTeam.name}</span>

                <span className='truncate text-xs text-sidebar-foreground/65'>{activeTeam.plan}</span>
              </div>
            </SidebarMenuButton>
          </TooltipTrigger>

          <TooltipContent side='bottom' className='flex items-center gap-2'>
            <span>فتح وإغلاق القائمة الجانبية</span>

            <KbdGroup>
              <Kbd>Ctrl</Kbd>
              <Kbd>B</Kbd>
            </KbdGroup>
          </TooltipContent>
        </Tooltip>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
