import type {TTestStatus} from '@/enum/test-status.enum';

export type TTestsParams = {
  search?: string;
  page: number;
  pageSize: number;
  Status?: TTestStatus;
};
export type TTestResponse = {
  id: string;
  courseName: string;
  teacherName: string;
  date: string;
  kind: number;
  courseId: string;
  teacherId: string;
  status: TTestStatus;
  fileUrl?: string;
};

export type TCreateTestBody = {
  courseId: string;
  teacherId: string;
  testDate: string;
  kind: number;
  file: File;
};

export type TCreateTestResponse = {
  id: string;
  name?: string;
};

export type TUpdateTestBody = {
  courseId: string;
  teacherId: string;
  testDate: string;
  kind: number;
};

export type TTestByIdResponse = {
  id: string;
  date: string;
  kind: number;
  teacherId: string;
  courseId: string;
  status: TTestStatus;
  teacherName: string;
  courseName: string;
  fileUrl?: string;
};
