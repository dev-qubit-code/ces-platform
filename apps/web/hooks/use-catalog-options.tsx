'use client';
import {useCourses} from '@/api/course/api';
import {useTeachers} from '@/api/teacher/api';

export function useCourseOptions() {
  const {data, isLoading} = useCourses({page: 1, pageSize: 100}, {select: res => res.data});
  return {
    options: (data?.items ?? []).map(course => ({label: course.name, value: course.id})),
    isLoading
  };
}

export function useTeacherOptions() {
  const {data, isLoading} = useTeachers({page: 1, pageSize: 100}, {select: res => res.data});
  return {
    options: (data?.items ?? []).map(teacher => ({label: teacher.name, value: teacher.id})),
    isLoading
  };
}
