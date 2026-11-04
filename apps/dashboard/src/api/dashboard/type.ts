type TDashboardLogs = {
  message: string;
  logDateTime: string;
};
export type TDashBoardResponse = {
  usersCount: number;
  teachersCount: number;
  approvedTestsCount: number;
  pendingTestsCount: number;
  notesCount: number;
  studentInfoCount: number;
  dashboardLogs: TDashboardLogs[];
};
