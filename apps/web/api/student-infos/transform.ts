import type {TCreateStudentInfoBody, TStudentInfoResponse} from './type';
import {TStudent} from '@/app/students/components/student-item';

export function StudentInfoDtoTransform(data: TStudentInfoResponse): TStudent {
  return {
    id: data.id,
    name: data.name,
    major: data.major,
    bio: data.about,
    technology: data.skills.map(val => {
      return val.name;
    }),
    links: data.sources.map(val => {
      return {
        key: val.name,
        name: val.url
      };
    }),
    // TODO: Tell BC to add whatsappNumber to the backend response
    whatsappNumber: 'whatsappNumberTest'
  };
}

export function StudentInfosDtoTransform(data: TStudentInfoResponse[]): TStudent[] {
  return data.map(StudentInfoDtoTransform);
}

export function CreateStudentInfoDtoTransform(data: TCreateStudentInfoBody): TCreateStudentInfoBody {
  return data;
}
