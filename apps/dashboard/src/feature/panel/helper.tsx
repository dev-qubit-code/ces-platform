import type {TBreadcrumb} from '@/components/header';
import type {badgeVariants} from '@/components/ui/badge';
import type {VariantProps} from 'class-variance-authority';

export const PanelBreadcrumb: TBreadcrumb[] = [{title: 'الرئيسية', url: '/'}];

import type {TRecentExams, TTestStatus} from './type';


export const recentExamsData: TRecentExams[] = [
  {
    id: 1,
    status: 'pending',
    examTitle: 'هندسة برمجيات - الميدتيرم 2023',
    timeAgo: 'قبل ساعتين'
  },
  {
    id: 2,
    status: 'pending',
    examTitle: 'تراكيب بيانات - النهائي 2022',
    timeAgo: 'قبل 5 ساعات'
  },
  {
    id: 3,
    status: 'pending',
    examTitle: 'شبكات حاسوب - كويز 1',
    timeAgo: 'أمس'
  },
  {
    id: 4,
    status: 'pending',
    examTitle: 'ذكاء اصطناعي - عملي',
    timeAgo: 'أمس'
  },
  {
    id: 5,
    status: 'pending',
    examTitle: 'قواعد بيانات 2 - نصفي',
    timeAgo: 'قبل يومين'
  }
];

export const resentStatus: Record<TTestStatus, VariantProps<typeof badgeVariants>['variant']> = {
  pending: 'invert-light',
  approved: 'success',
  notApproved: 'destructive',
  none: 'secondary'
};
