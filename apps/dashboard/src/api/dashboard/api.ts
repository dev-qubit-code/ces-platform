import type {AxiosResponse} from 'axios';
import {DASHBOARD} from '../api-endpoint';
import {api, VERSION_ONE} from '../instance';
import type {TDashBoardResponse} from './type';
import {useQuery, type UseQueryOptions} from '@tanstack/react-query';

export const GET_DASHBOARD_KEY = ['dashboard'];

async function getDashboardData() {
  const response = await api.get<TDashBoardResponse>(`${VERSION_ONE}/${DASHBOARD}`);
  return response;
}

export function useDashboard<TData = AxiosResponse<TDashBoardResponse>>(queryOption?: Omit<UseQueryOptions<AxiosResponse<TDashBoardResponse>, Error, TData>, 'queryKey' | 'queryFn'>) {
  return useQuery<AxiosResponse<TDashBoardResponse>, Error, TData>({
    ...queryOption,
    queryKey: GET_DASHBOARD_KEY,
    queryFn: () => getDashboardData()
  });
}
