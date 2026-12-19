export type TLogsParams = {
  search?: string;
  page: number;
  pageSize: number;
};


export type TLogResponse = {
  message: string;
  createdAtUtc: string;
};