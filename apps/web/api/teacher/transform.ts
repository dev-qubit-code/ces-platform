import type {TTeacher, TTeacherResponse} from './type';

export function TeachersDtoTransform(data: TTeacherResponse[]): TTeacher[] {
  return data.map(item => ({
    id: item.id,
    name: item.name,
    testsCount: item.testsCount,
    filesCount: item.notesCount
  }));
}
