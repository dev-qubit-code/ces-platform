export type TTestStatus = 'none' | 'notApproved' | 'pending' | 'approved';
export type TRecentExams = {
  id: number;
  status: TTestStatus;
  examTitle: string;
  timeAgo: string;
};

export type TLog = {
  // id: string;
  message: string;
  logDateTime: string;
};
