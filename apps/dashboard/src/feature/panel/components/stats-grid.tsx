import {StatCard} from './stats-card';
import {Users, ClipboardList, FileText, Clock, GraduationCap, FolderGit2, AlertTriangle} from 'lucide-react';
interface StatsGridProps {
  usersCount: number;
  teachersCount: number;
  approvedTestsCount: number;
  pendingTestsCount: number;
  notesCount: number;
  studentInfoCount: number;
  issuesCount: number;
}
export function StatsGrid({usersCount, teachersCount, approvedTestsCount, pendingTestsCount, notesCount, studentInfoCount, issuesCount}: StatsGridProps) {
  const dashboardStats = [
    {
      title: 'إجمالي المستخدمين',
      value: `${usersCount}`,
      description: 'عدد المستخدمين المسجلين في المنصة من مناديب و مدراء',
      icon: Users
    },
    {
      title: 'الدكاترة',
      value: `${teachersCount}`,
      description: 'أعضاء هيئة التدريس المسجلين',
      icon: GraduationCap
    },
    {
      title: 'الاختبارات',
      value: `${approvedTestsCount}`,
      description: 'إجمالي الاختبارات المتاحة',
      icon: ClipboardList
    },
    {
      title: 'الاختبارات المعلقة',
      value: `${pendingTestsCount}`,
      description: 'بانتظار المراجعة والاعتماد',
      icon: Clock
    },
    {
      title: 'الملازم والملفات',
      value: `${notesCount}`,
      description: 'ملازم دراسية معتمدة',
      icon: FileText
    },
    {
      title: 'أعمال الطلاب',
      value: `${studentInfoCount}`,
      description: 'مشاريع وملفات مرفوعة',
      icon: FolderGit2
    },
    {
      title: 'المشاكل المبلغ عنها',
      value: `${issuesCount}`,
      description: 'تحتاج إلى معالجة وإصلاح',
      icon: AlertTriangle
    }
  ];
  return (
    <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4'>
      {dashboardStats.map(item => (
        <StatCard key={item.title} {...item} />
      ))}
    </div>
  );
}
