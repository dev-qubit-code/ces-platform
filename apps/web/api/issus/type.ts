export type TReportPriority = 0 | 1 | 2;

export type TReportResponse = {
  id: string;
  title: string;
  description: string;
  priority: number;
  createdAtUtc: string;
};

export type TCreateReportBody = {
  title: string;
  description: string;
  priority: TReportPriority;
};

export type TReportsParams = {
  search?: string;
  page: number;
  pageSize: number;
};
