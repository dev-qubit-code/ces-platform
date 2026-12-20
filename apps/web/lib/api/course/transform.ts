import type {TCourse, TCourseResponse} from './type';

export function CoursesDtoTransform(data: TCourseResponse[]): TCourse[] {
  return data.map(course => ({
    id: course.id,
    name: course.name,
    testsCount: course.testsCount,
    filesCount: course.notesCount
  }));
}
