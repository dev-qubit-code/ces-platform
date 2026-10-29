'use client';

import {Tooltip, TooltipContent, TooltipTrigger} from '@repo/ui/components/ui/tooltip';
import {cn} from 'cn';
import type {ReactNode} from 'react';

interface CustomTooltipProps {
  children: ReactNode;
  content: ReactNode;
  className?: string;
  delay?: number;
}

export default function CustomTooltip({children, content, className, delay = 600}: CustomTooltipProps) {
  return (
    <Tooltip>
      <TooltipTrigger className={cn('h-full text-start', className)} delay={delay}>
        {children}
      </TooltipTrigger>
      <TooltipContent className='max-w-sm whitespace-normal wrap-break-word'>{content}</TooltipContent>
    </Tooltip>
  );
}
