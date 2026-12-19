import axios from 'axios';

const STATUS_MESSAGES: Record<number, string> = {
  400: 'البيانات المرسلة غير صحيحة.',
  401: 'انتهت الجلسة أو بيانات الدخول غير صحيحة.',
  403: 'لا تملك صلاحية لتنفيذ هذا الإجراء.',
  404: 'العنصر المطلوب غير موجود.',
  409: 'يوجد تعارض في البيانات.',
  500: 'حدث خطأ في الخادم، حاول مرة أخرى.'
};

/**
 * Extracts a readable, user-facing message from an API error response.
 * Handles plain strings, ProblemDetails ({message, title, errors}) and validation error maps.
 */
export function getApiErrorMessage(error: unknown, fallback = 'حدث خطأ غير متوقع، حاول مرة أخرى.'): string {
  if (axios.isAxiosError(error)) {
    if (error.code === 'ERR_NETWORK') return 'تعذّر الاتصال بالخادم، تحقّق من الاتصال بالإنترنت.';
    if (error.code === 'ECONNABORTED') return 'انتهت مهلة الاتصال بالخادم.';

    const data: unknown = error.response?.data;

    if (typeof data === 'string' && data.trim() && !data.trim().startsWith('<')) return data.trim();

    if (data && typeof data === 'object') {
      const record = data as Record<string, unknown>;
      for (const key of ['message', 'detail', 'title']) {
        const value = record[key];
        if (typeof value === 'string' && value.trim()) return value.trim();
      }

      const errors = record.errors;
      if (errors && typeof errors === 'object' && !Array.isArray(errors)) {
        const messages = Object.values(errors as Record<string, unknown>)
          .flatMap(value => (Array.isArray(value) ? value : [value]))
          .filter((value): value is string => typeof value === 'string' && Boolean(value.trim()));
        if (messages.length) return messages.join(' ');
      }
      if (Array.isArray(errors)) {
        const messages = errors.filter((value): value is string => typeof value === 'string' && Boolean(value.trim()));
        if (messages.length) return messages.join(' ');
      }
    }

    const status = error.response?.status;
    if (status && STATUS_MESSAGES[status]) return STATUS_MESSAGES[status];
    return fallback;
  }

  if (error instanceof Error && error.message && !error.message.includes('[object')) return error.message;
  return fallback;
}

export function getApiErrorStatus(error: unknown): number | undefined {
  return axios.isAxiosError(error) ? error.response?.status : undefined;
}
