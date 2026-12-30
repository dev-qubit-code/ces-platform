import {LayoutDashboard, Bug, ListTodo, Package, Users, MessagesSquare, ShieldCheck, Command, InfoIcon, Users2, Logs} from 'lucide-react';
import pkg from '../../../package.json';
import type {SidebarData} from './type';
import type {UserRole} from '@/enum/user-role.enum';

export function getSidebarData(role: UserRole): SidebarData {
  return {
    teams: [
      {
        name: 'CES PLATFORM',
        // Add your own logo here
        logo: Command,
        plan: 'جمعية هندسة الحاسوب'
      }
    ],
    navGroups: [
      {
        title: 'العام',
        items: [
          {
            title: 'الرئيسية',
            url: '/',
            icon: LayoutDashboard
          },
          {
            title: 'اختبارات',
            icon: ListTodo,
            items: [
              {
                title: 'كل الاختبارات',
                url: '/tests/all'
              },
              {
                title: 'الاختبارات المعلقة',
                url: '/tests/pending'
              }
            ]
          },
          {
            title: 'المادة',
            url: '/courses',
            icon: Package
          },
          {
            title: 'الدكتور',
            url: '/lecturers',
            icon: MessagesSquare
          },
          {
            title: 'ملزمة',
            icon: Users,
            items: [
              {
                title: 'كل الملازم',
                url: '/memoirs/all'
              },
              {
                title: 'الملازم المعلقة',
                url: '/memoirs/pending'
              }
            ]
          },
          {
            title: 'الأخبار',
            url: '/news',
            icon: ListTodo
          }
        ]
      },
      {
        title: 'اخرى',
        items: [
          {
            title: 'ملفات اعمال الطلاب',
            icon: ShieldCheck,
            url: '/student-portfolios'
          },
          ...(role == 'admin'
            ? [
                {
                  title: 'المستخدمين',
                  icon: Users2,
                  url: '/users'
                }
              ]
            : []),
          {
            title: 'الشكاوي',
            icon: Bug,
            url: '/issus'
          },
          {
            title: 'سجلات النظام',
            icon: Logs,
            url: '/logs'
          },
          {
            title: 'نبذة المطورين',
            badge: `v${pkg.version}`,
            url: '/about',
            icon: InfoIcon
          }
        ]
      }
    ]
  };
}
