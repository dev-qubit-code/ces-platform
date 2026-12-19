import type {AxiosResponse} from 'axios';

import {useMutation, useQuery, type UseMutationOptions, type UseQueryOptions} from '@tanstack/react-query';

import {clientApi, queryClient} from '../client-instance';
import {STUDENT_INFOS} from '../api-endpoint';

import type {TPaginationResponse} from '../type';

import type {TCreateStudentInfoBody, TSkillResponse, TStudentInfoResponse, TStudentInfosParams} from './type';

import {CreateStudentInfoDtoTransform, StudentInfoDtoTransform, StudentInfosDtoTransform} from './transform';

import {toast} from 'sonner';
import {VERSION_ONE} from '../base-instance';
import {TStudent} from '@/app/students/components/student-item';
import {serverApi} from '../server-instance';

export const STUDENT_INFOS_KEY = (params?: TStudentInfosParams) => ['STUDENT_INFOS', params] as const;
export const SKILLS_KEY = ['SKILLS'] as const;

async function getAllSkills() {
  return clientApi.get<TSkillResponse[]>(`${VERSION_ONE}/${STUDENT_INFOS}/skills`);
}

export function useSkills<TData = AxiosResponse<TSkillResponse[]>>(queryOption?: Omit<UseQueryOptions<AxiosResponse<TSkillResponse[]>, Error, TData>, 'queryKey' | 'queryFn'>) {
  return useQuery<AxiosResponse<TSkillResponse[]>, Error, TData>({
    ...queryOption,
    queryKey: SKILLS_KEY,
    queryFn: getAllSkills
  });
}

async function getAllStudentInfos(params: TStudentInfosParams) {
  const response = await clientApi.get<TPaginationResponse<TStudentInfoResponse>>(`${VERSION_ONE}/${STUDENT_INFOS}`, {params});

  return {
    ...response,
    data: {
      ...response.data,
      items: StudentInfosDtoTransform(response.data.items)
    }
  };
}
export async function getAllStudentInfosByServer(params: TStudentInfosParams, token?: string) {
  const response = await serverApi.get<TPaginationResponse<TStudentInfoResponse>>(`${VERSION_ONE}/${STUDENT_INFOS}`, {
    params,
    headers: token ? {Authorization: `Bearer ${token}`} : {}
  });

  return {
    ...response,
    data: {
      ...response.data,
      items: StudentInfosDtoTransform(response.data.items)
    }
  };
}

export async function getStudentInfoById(id: string, token?: string) {
  const response = await serverApi.get<TStudentInfoResponse>(`${VERSION_ONE}/${STUDENT_INFOS}/${id}`, {
    headers: token ? {Authorization: `Bearer ${token}`} : {}
  });
  return {
    ...response,
    data: StudentInfoDtoTransform(response.data)
  };
}

function createStudentInfo(body: TCreateStudentInfoBody) {
  return clientApi.post<TStudentInfoResponse>(`${VERSION_ONE}/${STUDENT_INFOS}`, body);
}

/* Hooks */

export function useStudentInfos<TData = AxiosResponse<TPaginationResponse<TStudent>>>(params: TStudentInfosParams, queryOption?: Omit<UseQueryOptions<AxiosResponse<TPaginationResponse<TStudent>>, Error, TData, ReturnType<typeof STUDENT_INFOS_KEY>>, 'queryKey' | 'queryFn'>) {
  return useQuery<AxiosResponse<TPaginationResponse<TStudent>>, Error, TData, ReturnType<typeof STUDENT_INFOS_KEY>>({
    ...queryOption,
    queryKey: STUDENT_INFOS_KEY(params),
    queryFn: () => getAllStudentInfos(params)
  });
}

export function useStudentInfoById<TData = AxiosResponse<TStudent>>(id: string, queryOption?: Omit<UseQueryOptions<AxiosResponse<TStudent>, Error, TData>, 'queryKey' | 'queryFn'>) {
  return useQuery<AxiosResponse<TStudent>, Error, TData>({
    ...queryOption,
    queryKey: [STUDENT_INFOS_KEY()[0], id],
    queryFn: () => getStudentInfoById(id)
  });
}

export function useCreateStudentInfo(option?: Omit<UseMutationOptions<AxiosResponse<TStudentInfoResponse>, Error, TCreateStudentInfoBody>, 'mutationFn' | 'mutationKey'>) {
  return useMutation<AxiosResponse<TStudentInfoResponse>, Error, TCreateStudentInfoBody>({
    ...option,
    mutationKey: [...STUDENT_INFOS_KEY(), 'create'],
    mutationFn: data => createStudentInfo(CreateStudentInfoDtoTransform(data)),
    onSuccess: (...args) => {
      queryClient.invalidateQueries({
        queryKey: [STUDENT_INFOS_KEY()[0]],
        exact: false
      });

      toast.success('تم رفع ملف الأعمال', {
        description: 'سيظهر ملفك في دليل الطلاب بعد مراجعة الفريق.'
      });

      option?.onSuccess?.(...args);
    }
  });
}
