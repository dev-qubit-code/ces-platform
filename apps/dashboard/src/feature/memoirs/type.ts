import type {badgeVariants} from '@/components/ui/badge';
import type {VariantProps} from 'class-variance-authority';
import type {NOTE_STATUS} from '@/enum/note-status.enum';

export type TNoteStatus = keyof typeof NOTE_STATUS;

export type TMemoir = {
  id: string;
  name: string;
  course: string;
  lecturer: string;
  date: string;
  status: TNoteStatus;
  fileUrl?: string;
};

export const NoteStatus: Record<
  keyof typeof NOTE_STATUS,
  {
    name: string;
    variant: VariantProps<typeof badgeVariants>['variant'];
  }
> = {
  none: {name: 'غير معتمدة', variant: 'default'},
  pending: {name: 'قيد المراجعة', variant: 'invert-light'},
  approved: {name: 'تمت الموافقة', variant: 'success'},
  notApproved: {name: 'مرفوضة', variant: 'destructive'}
};
