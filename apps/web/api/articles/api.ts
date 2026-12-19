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
