import type {AxiosResponse} from 'axios';
import {LOGS} from '../api-endpoint';
import {api, VERSION_ONE} from '../instance';
import type {TPaginationResponse} from '../type';
import type {TLogResponse, TLogsParams} from './type';
import {useQuery, type UseQueryOptions} from '@tanstack/react-query';

export const LOGS_KEY = (params?: TLogsParams) => ['LOGS', params] as const;

async function getAllLogs(params: TLogsParams) {
  const response = await api.get<TPaginationResponse<TLogResponse>>(`${VERSION_ONE}/${LOGS}`, {params});
  return response;
}

export function useLogs<TData = AxiosResponse<TPaginationResponse<TLogResponse>>>(params: TLogsParams, queryOption?: Omit<UseQueryOptions<AxiosResponse<TPaginationResponse<TLogResponse>>, Error, TData, ReturnType<typeof LOGS_KEY>>, 'queryKey' | 'queryFn'>) {
  return useQuery<AxiosResponse<TPaginationResponse<TLogResponse>>, Error, TData, ReturnType<typeof LOGS_KEY>>({
    ...queryOption,
    queryKey: LOGS_KEY(params),
    queryFn: () => getAllLogs(params)
  });
}
