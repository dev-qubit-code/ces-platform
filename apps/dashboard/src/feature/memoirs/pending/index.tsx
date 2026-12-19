import {DataTable} from '@/components/app-table';
import {Input} from '@/components/ui/input';
import {usePagination} from '@/hooks/use-pagination';
import {useDebounce} from '@/hooks/use-debounce';
import {useHeader} from '@/store/header-store';
import {useAppDialog} from '@/store/dialog-store';
import {useAppSheet} from '@/store/sheet-store';
import {useEffect, useState} from 'react';
import {useChangeNoteStatus, usePendingNotes} from '@/api/notes/api';
import {NOTE_STATUS} from '@/enum/note-status.enum';
import {PendingMemoirsBreadcrumb, GetPendingMemoirsColumns} from './helper';
import ViewMemoirForm from '../components/view-memoir-form';

const PendingMemoirs = () => {
  const setBreadcrumb = useHeader(state => state.setBreadcrumb);

  const {setSheet} = useAppSheet();
  const {dialog, setDialog, onClose: onDialogClose} = useAppDialog();

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState('');
  const searchDebounce = useDebounce(search);

  setBreadcrumb(PendingMemoirsBreadcrumb);

  const {data: response, isLoading} = usePendingNotes(
    {
      page,
      pageSize,
      search: searchDebounce
    },
    {
      select: data => data.data,
      placeholderData: preData => preData
    }
  );
  const {mutate: changeStatusMutate, isPending: isChangeStatusPending} = useChangeNoteStatus();

  const paginationProps = usePagination({
    pagination: response,
    setPage,
    setPageSize
  });

  const data = response?.items;

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPage(1);
  }, [searchDebounce]);

  function onView(id: string) {
    setSheet({
      title: 'عرض الملزمة',
      description: 'عرض بيانات الملزمة.',
      content: <ViewMemoirForm id={id} />,
      secondaryAction: {
        text: 'إغلاق'
      }
    });
  }

  function onApprove(id: string) {
    setDialog({
      title: 'اعتماد الملزمة',
      description: 'هل أنت متأكد من اعتماد هذه الملزمة؟',
      content: '',
      primaryAction: {
        text: 'اعتماد الملزمة',
        onClick: () => {
          changeStatusMutate({id, status: NOTE_STATUS.approved}, {onSuccess: onDialogClose});
        }
      },
      secondaryAction: {
        text: 'إلغاء'
      }
    });
  }

  function onReject(id: string) {
    setDialog({
      title: 'رفض الملزمة',
      description: 'هل أنت متأكد من رفض هذه الملزمة؟',
      content: '',
      primaryAction: {
        text: 'رفض الملزمة',
        className: 'bg-destructive hover:bg-destructive/90',
        onClick: () => {
          changeStatusMutate({id, status: NOTE_STATUS.notApproved}, {onSuccess: onDialogClose});
        }
      },
      secondaryAction: {
        text: 'إلغاء'
      }
    });
  }

  useEffect(() => {
    if (!dialog) return;
    setDialog({
      ...dialog,
      primaryAction: {
        ...dialog.primaryAction!,
        text: dialog.title === 'اعتماد الملزمة' ? (isChangeStatusPending ? 'جاري الاعتماد' : 'اعتماد الملزمة') : isChangeStatusPending ? 'جاري الرفض' : 'رفض الملزمة',
        disabled: isChangeStatusPending
      },
      secondaryAction: {
        ...dialog.secondaryAction!,
        disabled: isChangeStatusPending
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isChangeStatusPending]);

  const columns = GetPendingMemoirsColumns({
    onView,
    onApprove,
    onReject
  });

  return (
    <div className='flex w-full min-w-0 max-w-full flex-col gap-4'>
      <div className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
        <div className='flex flex-col gap-2'>
          <h2 className='text-2xl font-bold tracking-tight sm:text-3xl'>الملازم المعلقة</h2>
          <p className='text-muted-foreground'>استعرض الملازم التي تنتظر المراجعة والاعتماد في النظام.</p>
        </div>
      </div>

      <div className='w-full'>
        <DataTable columns={columns} data={data || []} paginationProps={paginationProps} isLoading={isLoading} SearchElement={<Input value={search} onChange={event => setSearch(event.target.value)} placeholder='ابحث عن ملزمة معلقة...' className='w-full max-w-sm' />} />
      </div>
    </div>
  );
};

export default PendingMemoirs;
