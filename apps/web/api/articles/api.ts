import type {AxiosResponse} from 'axios';
import {useQuery, type UseQueryOptions} from '@tanstack/react-query';
import {clientApi} from '../client-instance';
import {ARTICLES} from '../api-endpoint';
import type {TPaginationResponse} from '../type';
import {articleApiToClient, articlesPageApiToClient} from './transform';
import type {ArticleApiResponse, ArticlesApiPageResponse, TArticlesParams} from './type';
import {VERSION_ONE} from '../base-instance';
import {INews} from '@/app/news/components/news-item';
import {serverApi} from '../server-instance';

export const ARTICLES_KEY = (params?: TArticlesParams) => ['ARTICLES', params] as const;

async function getAllArticles(params: TArticlesParams): Promise<AxiosResponse<TPaginationResponse<INews>>> {
  const response = await clientApi.get<ArticlesApiPageResponse>(`${VERSION_ONE}/${ARTICLES}`, {params});
  return {...response, data: articlesPageApiToClient(response.data)};
}
export async function getAllArticlesByServer(params: TArticlesParams, token?: string): Promise<AxiosResponse<TPaginationResponse<INews>>> {
  const response = await serverApi.get<ArticlesApiPageResponse>(`${VERSION_ONE}/${ARTICLES}`, {
    params,
    headers: {
      Authorization: token ? `Bearer ${token}` : ''
    }
  });
  return {...response, data: articlesPageApiToClient(response.data)};
}

async function getArticleById(id: string): Promise<AxiosResponse<INews>> {
  const response = await clientApi.get<ArticleApiResponse>(`${VERSION_ONE}/${ARTICLES}/${id}`);
  return {...response, data: articleApiToClient(response.data)};
}

export async function getArticleByIdByServer(id: string): Promise<AxiosResponse<INews>> {
  const response = await serverApi.get<ArticleApiResponse>(`${VERSION_ONE}/${ARTICLES}/${id}`);
  return {...response, data: articleApiToClient(response.data)};
}

// async function createArticle(input: CreateNewsInput): Promise<AxiosResponse<NewsArticle>> {
//   const response = await api.post<ArticleApiResponse>(`${VERSION_ONE}/${ARTICLES}`, createNewsInputToApi(input));
//   return {...response, data: articleApiToClient(response.data)};
// }

// async function updateArticle({id, data}: {id: string; data: UpdateNewsInput}): Promise<AxiosResponse<NewsArticle>> {
//   const response = await api.put<ArticleApiResponse>(`${VERSION_ONE}/${ARTICLES}/${id}`, updateNewsInputToApi(data));
//   return {...response, data: articleApiToClient(response.data)};
// }

// function deleteArticle(id: string) {
//   return api.delete(`${VERSION_ONE}/${ARTICLES}/${id}`);
// }

export function useArticles<TData = AxiosResponse<TPaginationResponse<INews>>>(params: TArticlesParams, options?: Omit<UseQueryOptions<AxiosResponse<TPaginationResponse<INews>>, Error, TData, ReturnType<typeof ARTICLES_KEY>>, 'queryKey' | 'queryFn'>) {
  return useQuery<AxiosResponse<TPaginationResponse<INews>>, Error, TData, ReturnType<typeof ARTICLES_KEY>>({
    ...options,
    queryKey: ARTICLES_KEY(params),
    queryFn: () => getAllArticles(params)
  });
}

export function useArticleById<TData = AxiosResponse<INews>>(id: string, options?: Omit<UseQueryOptions<AxiosResponse<INews>, Error, TData>, 'queryKey' | 'queryFn'>) {
  return useQuery<AxiosResponse<INews>, Error, TData>({
    ...options,
    queryKey: [ARTICLES_KEY()[0], id],
    queryFn: () => getArticleById(id)
  });
}

// export function useCreateArticle(options?: Omit<UseMutationOptions<AxiosResponse<NewsArticle>, Error, CreateNewsInput>, 'mutationFn' | 'mutationKey'>) {
//   return useMutation<AxiosResponse<NewsArticle>, Error, CreateNewsInput>({
//     ...options,
//     mutationKey: [...ARTICLES_KEY(), 'create'],
//     mutationFn: createArticle,
//     onSuccess: (...args) => {
//       queryClient.invalidateQueries({queryKey: [ARTICLES_KEY()[0]], exact: false});
//       toast.success('تم إنشاء الخبر', {description: 'تم إنشاء الخبر بنجاح.'});
//       options?.onSuccess?.(...args);
//     }
//   });
// }

// export function useUpdateArticle(options?: Omit<UseMutationOptions<AxiosResponse<NewsArticle>, Error, {id: string; data: UpdateNewsInput}>, 'mutationFn' | 'mutationKey'>) {
//   return useMutation<AxiosResponse<NewsArticle>, Error, {id: string; data: UpdateNewsInput}>({
//     ...options,
//     mutationKey: [...ARTICLES_KEY(), 'update'],
//     mutationFn: updateArticle,
//     onSuccess: (...args) => {
//       queryClient.invalidateQueries({queryKey: [ARTICLES_KEY()[0]], exact: false});
//       toast.success('تم تعديل الخبر', {description: 'تم تعديل بيانات الخبر بنجاح.'});
//       options?.onSuccess?.(...args);
//     }
//   });
// }

// export function useDeleteArticle(options?: Omit<UseMutationOptions<AxiosResponse, Error, {id: string}>, 'mutationFn' | 'mutationKey'>) {
//   return useMutation<AxiosResponse, Error, {id: string}>({
//     ...options,
//     mutationKey: [...ARTICLES_KEY(), 'delete'],
//     mutationFn: ({id}) => deleteArticle(id),
//     onSuccess: (...args) => {
//       queryClient.invalidateQueries({queryKey: [ARTICLES_KEY()[0]], exact: false});
//       toast.success('تم حذف الخبر', {description: 'تم حذف الخبر بنجاح.'});
//       options?.onSuccess?.(...args);
//     }
//   });
// }
