type TDashboardLogs = {
  message: string;
  logDateTime: string;
};

export type TDashboardTest = {
  month: number;
  testsCount: number;
};

export type TDashBoardResponse = {
  usersCount: number;
  teachersCount: number;
  approvedTestsCount: number;
  pendingTestsCount: number;
  notesCount: number;
  studentInfoCount: number;
  dashboardLogs: TDashboardLogs[];
  dashboardTests: TDashboardTest[];
};
