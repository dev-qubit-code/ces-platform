import {BACKEND_URL} from '@/lib/env';
import {getApiErrorMessage} from '@/lib/api-error';
import axios from 'axios';
import {toast} from 'sonner';
const baseURL = `${BACKEND_URL}/api`;

export const baseApi = axios.create({
  baseURL
});

export const VERSION_ONE = 'v1';
baseApi.interceptors.request.use(config => {
  return config;
});

baseApi.interceptors.response.use(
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
