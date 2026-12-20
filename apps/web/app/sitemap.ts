import type {MetadataRoute} from 'next';
import {getAllArticlesByServer} from '@/lib/api/articles/api';
import {getAllStudentInfosByServer} from '@/lib/api/student-infos/api';
import {SITE_URL, absoluteUrl} from '@/lib/site';

const staticRoutes: {path: string; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency']; priority: number}[] = [
  {path: '/', changeFrequency: 'daily', priority: 1},
  {path: '/tests', changeFrequency: 'daily', priority: 0.9},
  {path: '/memoirs', changeFrequency: 'daily', priority: 0.9},
  {path: '/news', changeFrequency: 'daily', priority: 0.85},
  {path: '/students', changeFrequency: 'weekly', priority: 0.8},
  {path: '/about', changeFrequency: 'monthly', priority: 0.6},
  {path: '/upload', changeFrequency: 'monthly', priority: 0.5},
  {path: '/report', changeFrequency: 'yearly', priority: 0.3}
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const entries: MetadataRoute.Sitemap = staticRoutes.map(route => ({
    url: absoluteUrl(route.path),
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority
  }));

  const [articlesResult, studentsResult] = await Promise.allSettled([getAllArticlesByServer({page: 1, pageSize: 100}), getAllStudentInfosByServer({page: 1, pageSize: 100})]);

  if (articlesResult.status === 'fulfilled') {
    for (const article of articlesResult.value.data.items) {
      entries.push({
        url: `${SITE_URL}/news/${article.id}`,
        lastModified: article.date ? new Date(article.date) : now,
        changeFrequency: 'monthly',
        priority: 0.7
      });
    }
  }

  if (studentsResult.status === 'fulfilled') {
    for (const student of studentsResult.value.data.items) {
      entries.push({
        url: `${SITE_URL}/students/${student.id}`,
        lastModified: now,
        changeFrequency: 'monthly',
        priority: 0.6
      });
    }
  }

  return entries;
}
