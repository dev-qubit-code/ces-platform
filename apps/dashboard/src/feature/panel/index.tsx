import {PanelBreadcrumb} from './helper';
import {StatsGrid} from './components/stats-grid';
import {Overview} from './components/overview';
import {Card, CardHeader, CardTitle, CardContent} from '@/components/ui/card';
import {RecentExams} from './components/recent-exams';
import {useHeader} from '@/store/header-store';
import {useDashboard} from '@/api/dashboard/api';
import {useReports} from '@/api/issus/api';

const Panel = () => {
  const setBreadcrumb = useHeader(state => state.setBreadcrumb);
  setBreadcrumb(PanelBreadcrumb);
  const {data} = useDashboard({select: data => data.data});
  const {data: reportsCount = 0} = useReports({page: 1, pageSize: 1}, {select: res => res.data.totalCount});

  const statsGrid = {
    usersCount: data?.usersCount || 0,
    approvedTestsCount: data?.approvedTestsCount || 0,
    notesCount: data?.notesCount || 0,
    pendingTestsCount: data?.pendingTestsCount || 0,
    studentInfoCount: data?.studentInfoCount || 0,
    teachersCount: data?.teachersCount || 0,
    issuesCount: reportsCount
  };
  const logs = data?.dashboardLogs || [];
  const tests = data?.dashboardTests || [];
  return (
    <section>
      <StatsGrid {...statsGrid} />
      <div className='grid grid-cols-1 gap-4 lg:grid-cols-7 mt-4'>
        <Card className='col-span-1 lg:col-span-4'>
          <CardHeader>
            <CardTitle>نظرة عامة على النشاط</CardTitle>
          </CardHeader>
          <CardContent className='ps-2'>
            <Overview tests={tests} />
          </CardContent>
        </Card>

        <Card className='col-span-1 lg:col-span-3'>
          <CardHeader>
            <CardTitle>أحدث الإضافات</CardTitle>
          </CardHeader>
          <CardContent>
            <RecentExams logs={logs} />
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Panel;
