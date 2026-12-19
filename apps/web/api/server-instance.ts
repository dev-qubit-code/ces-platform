import {BACKEND_URL} from '@/lib/env';
import {getApiErrorMessage} from '@/lib/api-error';
import {baseApi} from './base-instance';
const baseURL = `${BACKEND_URL}/api`;

export const serverApi = baseApi.create({
  baseURL
});

serverApi.interceptors.response.use(
  response => response,
  error => {
    const status = error.response?.status as number | undefined;
    console.error(`API Error [${status ?? 'Network'}]`, error.response?.data ?? error.message, getApiErrorMessage(error));
    return Promise.reject(error);
  }
);
