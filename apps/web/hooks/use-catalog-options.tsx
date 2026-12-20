'use client';
import {useQuery} from '@tanstack/react-query';
import {useCourses} from '@/lib/api/course/api';
import {useTeachers} from '@/lib/api/teacher/api';
import {clientApi} from '@/lib/api/client-instance';
import {VERSION_ONE} from '@/lib/api/base-instance';
import {TESTS} from '@/lib/api/api-endpoint';
import type {TPaginationResponse} from '@/lib/api/type';

type TTeacherLite = {id: string; name: string};
type TTestTeacherRow = {teacherId: string; teacherName: string};

export function useCourseOptions() {
  const {data, isLoading, isError} = useCourses({page: 1, pageSize: 100}, {select: res => res.data, retry: false});
  const items = data?.items ?? [];
  return {
    options: items.map(course => ({label: course.name, value: course.id})),
    nameOptions: items.map(course => ({label: course.name, value: course.name})),
    isLoading,
    isError
  };
}

async function getPublicTeachers() {
  const response = await clientApi.get<TPaginationResponse<TTestTeacherRow>>(`${VERSION_ONE}/${TESTS}`, {
    params: {page: 1, pageSize: 200}
  });
  const unique = new Map<string, string>();
  for (const test of response.data.items ?? []) {
    if (test.teacherId && !unique.has(test.teacherId)) unique.set(test.teacherId, test.teacherName);
  }
  return Array.from(unique, ([id, name]): TTeacherLite => ({id, name}));
}

export function useTeacherOptions() {
  const direct = useTeachers({page: 1, pageSize: 100}, {select: res => res.data, retry: false});
  const needsFallback = direct.isError;
  const fallback = useQuery<TTeacherLite[]>({
    queryKey: ['TEACHERS_PUBLIC_FALLBACK'],
    enabled: needsFallback,
    retry: false,
    queryFn: getPublicTeachers
  });

  const items: TTeacherLite[] =
    direct.data?.items?.length ? direct.data.items.map(teacher => ({id: teacher.id, name: teacher.name})) : (fallback.data ?? []);
  const isLoading = direct.isLoading || (needsFallback && fallback.isLoading);
  const isError = needsFallback && fallback.isError;

  return {
    options: items.map(teacher => ({label: teacher.name, value: teacher.id})),
    nameOptions: items.map(teacher => ({label: teacher.name, value: teacher.name})),
    isLoading,
    isError
  };
}
