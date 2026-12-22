import type {TPaginationResponse} from '../type';

export type TArticlesParams = {
  search?: string;
  page: number;
  pageSize: number;
};

export interface ArticleApiResponse {
  id: string;
  title: string;
  thumbnailUrl: string;
  date: string;
  description: string;
}

export interface ArticleApiParams {
  Title: string;
  Description: string;
  Date: string;
}

export interface ArticleApiRequest {
  params: ArticleApiParams;
  data: FormData;
}

export type ArticlesApiPageResponse = TPaginationResponse<ArticleApiResponse>;
