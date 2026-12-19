'use client';
import {TOKEN_KEY} from '@/lib/constant';
import {BACKEND_URL} from '@/lib/env';
import {getApiErrorMessage} from '@/lib/api-error';
import {QueryClient} from '@tanstack/query-core';
import {toast} from 'sonner';
import Cookies from 'universal-cookie';
import {baseApi} from './base-instance';
const baseURL = `${BACKEND_URL}/api`;

export const clientApi = baseApi.create({
  baseURL
});

export const queryClient = new QueryClient({
  defaultOptions: {queries: {refetchOnWindowFocus: false}}
});
const cooke = new Cookies();
clientApi.interceptors.request.use(config => {
  const token = cooke.get(TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

clientApi.interceptors.response.use(
  response => response,
  error => {
    const status = error.response?.status as number | undefined;
    console.error(`API Error [${status ?? 'Network'}]`, error.response?.data ?? error.message);
    if (typeof window !== 'undefined') {
      toast.error(status ? `تعذّر إتمام العملية (${status})` : 'تعذّر الاتصال بالخادم', {
        description: getApiErrorMessage(error)
      });
    }
    return Promise.reject(error);
  }
);
