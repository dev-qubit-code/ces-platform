import type {TPaginationResponse} from '../type';

export type TStudentInfosParams = {
  search?: string;
  page: number;
  pageSize: number;
  SkillName?: string;
};

export type TSkillResponse = {
  id: string;
  name: string;
};

export type TUpdateStudentInfoParams = {
  id: string;
  data: TCreateStudentInfoBody;
};

export type TStudentInfoSkillResponse = {
  id: string;
  name: string;
};

export type TStudentInfoSourceResponse = {
  id: string;
  name: string;
  url: string;
};

export type TStudentInfoResponse = {
  id: string;
  name: string;
  about: string;
  major: string;
  skills: TStudentInfoSkillResponse[];
  sources: TStudentInfoSourceResponse[];
  createdAtUtc: string;
};

export type TCreateStudentInfoBody = {
  name: string;
  about: string;
  major: string;
  skills: string[];
  sources: {
    name: string;
    url: string;
  }[];
};

export type TUpdateStudentInfoBody = TCreateStudentInfoBody;

export type TStudentInfosResponse = TPaginationResponse<TStudentInfoResponse>;
