import type {AxiosResponse} from 'axios';
import {useMutation, useQuery, type UseMutationOptions, type UseQueryOptions} from '@tanstack/react-query';
import {toast} from 'sonner';

import {VERSION_ONE} from '../base-instance';
import {TESTS} from '../api-endpoint';
import type {TPaginationResponse} from '../type';
import type {TTestResponse, TTestsParams} from './type';
import {TestsDtoTransform} from './transform';
import {TTest} from '@/app/tests/_components/test-item';
import {clientApi} from '../client-instance';
import {serverApi} from '../server-instance';

export const TESTS_KEY = (params?: TTestsParams) => ['TESTS', params] as const;
export const TEST_YEARS_KEY = ['TEST_YEARS'] as const;

async function getTestYears() {
  return clientApi.get<number[]>(`${VERSION_ONE}/${TESTS}/years`);
}

export function useTestYears<TData = AxiosResponse<number[]>>(queryOption?: Omit<UseQueryOptions<AxiosResponse<number[]>, Error, TData>, 'queryKey' | 'queryFn'>) {
  return useQuery<AxiosResponse<number[]>, Error, TData>({
    ...queryOption,
    queryKey: TEST_YEARS_KEY,
    queryFn: getTestYears
  });
}

export async function getAllTests(params: TTestsParams) {
  const response = await clientApi.get<TPaginationResponse<TTestResponse>>(`${VERSION_ONE}/${TESTS}`, {params});
  return {
    ...response,
    data: {
      ...response.data,
      items: TestsDtoTransform(response.data.items)
    }
  };
}
export async function getAllTestsByServer(params: TTestsParams, token?: string) {
  const response = await serverApi.get<TPaginationResponse<TTestResponse>>(`${VERSION_ONE}/${TESTS}`, {
    params,
    headers: token ? {Authorization: `Bearer ${token}`} : {}
  });
  return {
    ...response,
    data: {
      ...response.data,
      items: TestsDtoTransform(response.data.items)
    }
  };
}

export function useTests<TData = AxiosResponse<TPaginationResponse<TTest>>>(params: TTestsParams, queryOption?: Omit<UseQueryOptions<AxiosResponse<TPaginationResponse<TTest>>, Error, TData, ReturnType<typeof TESTS_KEY>>, 'queryKey' | 'queryFn'>) {
  return useQuery<AxiosResponse<TPaginationResponse<TTest>>, Error, TData, ReturnType<typeof TESTS_KEY>>({
    ...queryOption,
    queryKey: TESTS_KEY(params),
    queryFn: () => getAllTests(params)
  });
}

export type TUploadTestInput = {
  courseId: string;
  teacherId: string;
  testDate: string;
  kind: number;
  file: File;
};

function uploadTest({courseId, teacherId, testDate, kind, file}: TUploadTestInput) {
  const formData = new FormData();
  formData.append('File', file);
  return clientApi.post<TTestResponse>(`${VERSION_ONE}/${TESTS}`, formData, {
    params: {
      CourseId: courseId,
      TeacherId: teacherId,
      TestDate: testDate,
      kind
    }
  });
}

export function useUploadTest(option?: Omit<UseMutationOptions<AxiosResponse<TTestResponse>, Error, TUploadTestInput>, 'mutationFn' | 'mutationKey'>) {
  return useMutation<AxiosResponse<TTestResponse>, Error, TUploadTestInput>({
    ...option,
    mutationKey: [...TESTS_KEY(), 'upload'],
    mutationFn: data => uploadTest(data),
    onSuccess: (...args) => {
      toast.success('تم رفع الاختبار', {description: 'سيتم مراجعته من قبل الفريق قبل نشره للطلاب.'});
      option?.onSuccess?.(...args);
    }
  });
}

