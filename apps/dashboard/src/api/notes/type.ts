import type {TNoteStatus} from '@/enum/note-status.enum';

export type TNotesParams = {
  search?: string;
  page: number;
  pageSize: number;
};

export type TNoteResponse = {
  id: string;
  courseName: string;
  date: string;
  name: string;
  teacherName: string;
  status: TNoteStatus;
  fileUrl?: string;
};

export type TCreateNoteBody = {
  name: string;
  courseId: string;
  teacherId: string;
  date: string;
  file: File;
};

export type TCreateNoteResponse = TNoteByIdResponse;

export type TUpdateNoteBody = {
  name: string;
  date: string;
  courseId: string;
  teacherId: string;
};

export type TNoteByIdResponse = {
  id: string;
  date: string;
  name: string;
  teacherId: string;
  courseId: string;
  status: TNoteStatus;
  fileUrl?: string;
};
