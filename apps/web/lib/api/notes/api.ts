import type {AxiosResponse} from 'axios';
import {useMutation, useQuery, type UseMutationOptions, type UseQueryOptions} from '@tanstack/react-query';
import {toast} from 'sonner';
import {clientApi, queryClient} from '../client-instance';
import {NOTES} from '../api-endpoint';
import type {TPaginationResponse} from '../type';
import type {TCreateNoteBody, TCreateNoteResponse, TNoteByIdResponse, TNoteResponse, TNotesParams} from './type';
import {NotesDtoTransform} from './transform';
import {VERSION_ONE} from '../base-instance';
import {serverApi} from '../server-instance';
import {TMemories} from '@/app/memoirs/_components/file-card';
import {TEST_STATUS} from '@/enum/test-status.enum';

export const NOTES_KEY = (params?: TNotesParams) => ['NOTES', params] as const;

// The public site shows approved notes only; the API filters by Status, course, teacher, year and sorting.
const NOTE_STATUS_APPROVED = TEST_STATUS.approved;

function buildNotesQuery(params: TNotesParams) {
  const year = params.Year !== undefined && params.Year !== null && !Number.isNaN(params.Year) ? params.Year : undefined;
  return {
    page: params.page || 1,
    pageSize: params.pageSize || 10,
    search: params.search?.trim() || undefined,
    Status: NOTE_STATUS_APPROVED,
    CourseName: params.CourseName && params.CourseName !== 'all' ? params.CourseName : undefined,
    TeacherName: params.TeacherName && params.TeacherName !== 'all' ? params.TeacherName : undefined,
    Year: year,
    SortColumn: params.SortColumn,
    SortDirection: params.SortDirection
  };
}

async function getAllNotes(params: TNotesParams): Promise<AxiosResponse<TPaginationResponse<TMemories>>> {
  const response = await clientApi.get<TPaginationResponse<TNoteResponse>>(`${VERSION_ONE}/${NOTES}`, {params: buildNotesQuery(params)});
  return {
    ...response,
    data: {
      ...response.data,
      items: NotesDtoTransform(response.data.items)
    }
  };
}

export async function getAllNotesByServer(params: TNotesParams, token?: string): Promise<AxiosResponse<TPaginationResponse<TMemories>>> {
  const response = await serverApi.get<TPaginationResponse<TNoteResponse>>(`${VERSION_ONE}/${NOTES}`, {
    params: buildNotesQuery(params),
    headers: token ? {Authorization: `Bearer ${token}`} : {}
  });
  return {
    ...response,
    data: {
      ...response.data,
      items: NotesDtoTransform(response.data.items)
    }
  };
}

async function getNoteById(id: string) {
  return clientApi.get<TNoteByIdResponse>(`${VERSION_ONE}/${NOTES}/${id}`);
}

function createNote({name, courseId, teacherId, date, file}: TCreateNoteBody) {
  const formData = new FormData();
  formData.append('File', file);
  return clientApi.post<TCreateNoteResponse>(`${VERSION_ONE}/${NOTES}`, formData, {
    params: {
      Name: name,
      CourseId: courseId,
      TeacherId: teacherId,
      Date: date
    }
  });
}

/* Hooks */

export function useNotes<TData = AxiosResponse<TPaginationResponse<TMemories>>>(params: TNotesParams, queryOption?: Omit<UseQueryOptions<AxiosResponse<TPaginationResponse<TMemories>>, Error, TData, ReturnType<typeof NOTES_KEY>>, 'queryKey' | 'queryFn'>) {
  return useQuery<AxiosResponse<TPaginationResponse<TMemories>>, Error, TData, ReturnType<typeof NOTES_KEY>>({
    ...queryOption,
    queryKey: NOTES_KEY(params),
    queryFn: () => getAllNotes(params)
  });
}

export function useNoteById<TData = AxiosResponse<TNoteByIdResponse>>(id: string, queryOption?: Omit<UseQueryOptions<AxiosResponse<TNoteByIdResponse>, Error, TData>, 'queryKey' | 'queryFn'>) {
  return useQuery<AxiosResponse<TNoteByIdResponse>, Error, TData>({
    ...queryOption,
    queryKey: [NOTES_KEY()[0], id],
    queryFn: () => getNoteById(id)
  });
}

export function useCreateNote(option?: Omit<UseMutationOptions<AxiosResponse<TCreateNoteResponse>, Error, TCreateNoteBody>, 'mutationFn' | 'mutationKey'>) {
  return useMutation<AxiosResponse<TCreateNoteResponse>, Error, TCreateNoteBody>({
    ...option,
    mutationKey: [...NOTES_KEY(), 'create'],
    mutationFn: data => createNote(data),
    onSuccess: (...args) => {
      queryClient.invalidateQueries({
        queryKey: [NOTES_KEY()[0]],
        exact: false
      });

      toast.success('تم رفع الملزمة', {
        description: 'تم استلام الملزمة وسيتم مراجعتها قبل نشرها.'
      });

      option?.onSuccess?.(...args);
    }
  });
}
