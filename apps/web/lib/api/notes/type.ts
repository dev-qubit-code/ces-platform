export type TNotesParams = {
  search?: string;
  page: number;
  pageSize: number;
  TeacherName?: string;
  CourseName?: string;
  Year?: number;
  SortColumn?: string;
  SortDirection?: 'asc' | 'desc';
};

export type TNoteResponse = {
  id: string;
  courseName: string;
  date: string;
  name: string;
  teacherName: string;
  fileUrl?: string;
  status?: number;
};

export type TCreateNoteBody = {
  name: string;
  courseId: string;
  teacherId: string;
  date: string;
  file: File;
};

export type TCreateNoteResponse = {
  id: string;
  name: string;
  date: string;
  teacherId: string;
  courseId: string;
  fileUrl?: string;
  status?: number;
};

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
};
