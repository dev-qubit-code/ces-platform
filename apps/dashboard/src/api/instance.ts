import {TOKEN_KEY} from '@/lib/constant';
import {BACKEND_URL} from '@/lib/env';
import {getApiErrorMessage} from '@/lib/api-error';
import {QueryClient} from '@tanstack/react-query';
import axios from 'axios';
import {toast} from 'sonner';
import Cookies from 'universal-cookie';
const baseURL = `${BACKEND_URL}/api`;
export const api = axios.create({
  baseURL
});

export const VERSION_ONE = 'v1';
export const queryClient = new QueryClient({
  defaultOptions: {queries: {refetchOnWindowFocus: false}}
});
const cooke = new Cookies();
api.interceptors.request.use(config => {
  const token = cooke.get(TOKEN_KEY);

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  response => response,
  error => {
    const status = error.response?.status as number | undefined;
    const isLoginPage = typeof window !== 'undefined' && window.location.pathname.startsWith('/login');

    // Expired or invalid session: clear the token and return to the login page once.
    if (status === 401 && !isLoginPage) {
      if (cooke.get(TOKEN_KEY)) {
        cooke.remove(TOKEN_KEY);
        toast.error('انتهت الجلسة', {description: 'يرجى تسجيل الدخول مرة أخرى.'});
        window.location.replace('/login');
      }
      return Promise.reject(error);
    }

    console.error(`API Error [${status ?? 'Network'}]`, error.response?.data ?? error.message);
    toast.error(status ? `تعذّر إتمام العملية (${status})` : 'تعذّر الاتصال بالخادم', {
      description: getApiErrorMessage(error)
    });
    return Promise.reject(error);
  }
);
