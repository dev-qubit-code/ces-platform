import type {TPaginationResponse} from '../type';
import type {CreateNewsInput, NewsArticle, UpdateNewsInput} from '@/feature/news/type';
import type {ArticleApiResponse, ArticleApiRequest, ArticlesApiPageResponse} from './type';

export function articleApiToClient(article: ArticleApiResponse): NewsArticle {
  return {
    id: article.id,
    title: article.title,
    thumbnailUrl: article.thumbnailUrl,
    date: article.date,
    description: article.description
  };
}

export function articlesPageApiToClient(page: ArticlesApiPageResponse): TPaginationResponse<NewsArticle> {
  return {
    ...page,
    items: page.items.map(articleApiToClient)
  };
}

function toIsoDate(date: string): string {
  const parsed = new Date(date);
  return Number.isNaN(parsed.getTime()) ? date : parsed.toISOString();
}

// The articles endpoint reads Title, Description and Date from the query string
// and accepts the optional cover image as multipart/form-data field "Thumbnail".
export function articleRequestToFormData(input: CreateNewsInput | UpdateNewsInput): ArticleApiRequest {
  const data = new FormData();
  if (input.thumbnail) data.append('Thumbnail', input.thumbnail);
  return {
    params: {
      Title: input.title,
      Description: input.description,
      Date: toIsoDate(input.date)
    },
    data
  };
}
