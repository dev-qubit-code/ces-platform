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

// The public notes endpoint has no status filter, so every page is fetched and approved notes are filtered here.
const NOTE_STATUS_APPROVED = TEST_STATUS.approved;
const NOTES_FETCH_SIZE = 100;

type NotesFetcher = (page: number, pageSize: number) => Promise<AxiosResponse<TPaginationResponse<TNoteResponse>>>;

async function fetchApprovedNotes(fetcher: NotesFetcher, search?: string): Promise<TNoteResponse[]> {
  const approved: TNoteResponse[] = [];
  let page = 1;
  let totalPages = 1;

  do {
    const response = await fetcher(page, NOTES_FETCH_SIZE);
    approved.push(...response.data.items.filter(item => item.status === NOTE_STATUS_APPROVED));
    totalPages = response.data.totalPages;
    page += 1;
  } while (page <= totalPages);

  return approved;
}

function toApprovedPage(items: TNoteResponse[], params: TNotesParams): TPaginationResponse<TMemories> {
  const pageSize = params.pageSize || 10;
  const totalCount = items.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const page = Math.min(Math.max(1, params.page || 1), totalPages);
  const start = (page - 1) * pageSize;

  return {
    items: NotesDtoTransform(items.slice(start, start + pageSize)),
    totalCount,
    currentPage: page,
    pageSize,
    totalPages,
    hasPreviousPage: page > 1,
    hasNextPage: page < totalPages
  };
}

async function getAllNotes(params: TNotesParams) {
  const items = await fetchApprovedNotes((page, pageSize) => clientApi.get<TPaginationResponse<TNoteResponse>>(`${VERSION_ONE}/${NOTES}`, {params: {page, pageSize, search: params.search}}), params.search);
  const filtered = items.filter(item => {
    if (params.CourseName && params.CourseName !== 'all' && item.courseName !== params.CourseName) return false;
    if (params.TeacherName && params.TeacherName !== 'all' && item.teacherName !== params.TeacherName) return false;
    if (params.Year !== undefined && params.Year !== null && !Number.isNaN(params.Year)) {
      const itemYear = new Date(item.date).getFullYear();
      if (Number.isNaN(itemYear) || itemYear !== params.Year) return false;
    }
    return true;
  });
  return {
    data: toApprovedPage(filtered, params)
  } as AxiosResponse<TPaginationResponse<TMemories>>;
}

export async function getAllNotesByServer(params: TNotesParams, token?: string) {
  const items = await fetchApprovedNotes(
    (page, pageSize) =>
      serverApi.get<TPaginationResponse<TNoteResponse>>(`${VERSION_ONE}/${NOTES}`, {
        params: {page, pageSize, search: params.search},
        headers: {Authorization: token ? `Bearer ${token}` : undefined}
      }),
    params.search
  );
  const filtered = items.filter(item => {
    if (params.CourseName && params.CourseName !== 'all' && item.courseName !== params.CourseName) return false;
    if (params.TeacherName && params.TeacherName !== 'all' && item.teacherName !== params.TeacherName) return false;
    if (params.Year !== undefined && params.Year !== null && !Number.isNaN(params.Year)) {
      const itemYear = new Date(item.date).getFullYear();
      if (Number.isNaN(itemYear) || itemYear !== params.Year) return false;
    }
    return true;
  });
  return {
    data: toApprovedPage(filtered, params)
  } as AxiosResponse<TPaginationResponse<TMemories>>;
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
