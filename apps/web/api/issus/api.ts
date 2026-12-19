import type {AxiosResponse} from 'axios';
import {useMutation, useQuery, type UseMutationOptions, type UseQueryOptions} from '@tanstack/react-query';
import {toast} from 'sonner';
import {clientApi, queryClient} from '../client-instance';
import {VERSION_ONE} from '../base-instance';
import {REPORTS} from '../api-endpoint';
import type {TPaginationResponse} from '../type';
import type {TCreateReportBody, TReportResponse, TReportsParams} from './type';
import {CreateReportDtoTransform} from './transform';

export const REPORTS_KEY = (params?: TReportsParams) => ['REPORTS', params] as const;

async function getAllReports(params: TReportsParams) {
  return clientApi.get<TPaginationResponse<TReportResponse>>(`${VERSION_ONE}/${REPORTS}`, {params});
}

function createReport(body: TCreateReportBody) {
  return clientApi.post<TReportResponse>(`${VERSION_ONE}/${REPORTS}`, CreateReportDtoTransform(body));
}

export function useReports<TData = AxiosResponse<TPaginationResponse<TReportResponse>>>(params: TReportsParams, queryOption?: Omit<UseQueryOptions<AxiosResponse<TPaginationResponse<TReportResponse>>, Error, TData, ReturnType<typeof REPORTS_KEY>>, 'queryKey' | 'queryFn'>) {
  return useQuery<AxiosResponse<TPaginationResponse<TReportResponse>>, Error, TData, ReturnType<typeof REPORTS_KEY>>({
    ...queryOption,
    queryKey: REPORTS_KEY(params),
    queryFn: () => getAllReports(params)
  });
}

export function useCreateReport(option?: Omit<UseMutationOptions<AxiosResponse<TReportResponse>, Error, TCreateReportBody>, 'mutationFn' | 'mutationKey'>) {
  return useMutation<AxiosResponse<TReportResponse>, Error, TCreateReportBody>({
    ...option,
    mutationKey: [...REPORTS_KEY(), 'create'],
    mutationFn: data => createReport(data),
    onSuccess: (...args) => {
      queryClient.invalidateQueries({queryKey: [REPORTS_KEY()[0]], exact: false});
      toast.success('تم إرسال البلاغ', {description: 'شكرًا لك، سيتم مراجعة البلاغ من قبل الفريق.'});
      option?.onSuccess?.(...args);
    }
  });
}
