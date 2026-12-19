import type {TPaginationResponse} from '../type';
import type {ArticleApiResponse, ArticlesApiPageResponse} from './type';
import { INews } from '@/app/news/components/news-item';

export function articleApiToClient(article: ArticleApiResponse): INews {
  return {
    id: article.id,
    title: article.title,
    thumbnailUrl: article.thumbnailUrl,
    date: article.date,
    description: article.description
  };
}

export function articlesPageApiToClient(page: ArticlesApiPageResponse): TPaginationResponse<INews> {
  return {
    ...page,
    items: page.items.map(articleApiToClient)
  };
}
