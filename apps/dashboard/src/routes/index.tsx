import type {UserRole} from '@/enum/user-role.enum';
import AppLayout from '@/layout/app-layout';
import AuthMiddleware from '@/middlewares/auth.middleware';
import RouteError from '@/components/route-error';
import PersistUserMiddleware from '@/middlewares/persist-user.middleware';
import {createBrowserRouter, Navigate} from 'react-router';
export function getRouters(role: UserRole) {
  return createBrowserRouter([
    {
      path: '/',
      Component: () => <AuthMiddleware />,
      errorElement: <RouteError />,
      children: [
        {
          Component: () => <AppLayout />,
          children: [
            {
              index: true,
              lazy: async () => {
                const {default: Component} = await import('@/feature/panel');
                return {Component};
              }
            },
            {
              path: '/tests',
              children: [
                {
                  index: true,
                  element: <Navigate to='/tests/all' replace />
                },
                {
                  path: 'all',
                  lazy: async () => {
                    const {default: Component} = await import('@/feature/tests/all');
                    return {Component};
                  }
                },
                {
                  path: 'pending',
                  lazy: async () => {
                    const {default: Component} = await import('@/feature/tests/pending');
                    return {Component};
                  }
                }
              ]
            },
            {
              path: '/courses',
              lazy: async () => {
                const {default: Component} = await import('@/feature/courses');
                return {Component};
              }
            },
            {
              path: '/lecturers',
              lazy: async () => {
                const {default: Component} = await import('@/feature/lecturers');
                return {Component};
              }
            },
            {
              path: '/memoirs',
              children: [
                {
                  index: true,
                  element: <Navigate to='/memoirs/all' replace />
                },
                {
                  path: 'all',
                  lazy: async () => {
                    const {default: Component} = await import('@/feature/memoirs/all');
                    return {Component};
                  }
                },
                {
                  path: 'pending',
                  lazy: async () => {
                    const {default: Component} = await import('@/feature/memoirs/pending');
                    return {Component};
                  }
                }
              ]
            },
            {
              path: '/student-portfolios',
              lazy: async () => {
                const {default: Component} = await import('@/feature/student-portfolios');
                return {Component};
              }
            },
            ...(role == 'admin'
              ? [
                  {
                    path: '/users',
                    lazy: async () => {
                      const {default: Component} = await import('@/feature/users');
                      return {Component};
                    }
                  }
                ]
              : [{}]),
            {
              path: '/issus',
              lazy: async () => {
                const {default: Component} = await import('@/feature/issus');
                return {Component};
              }
            },
            {
              path: '/logs',
              lazy: async () => {
                const {default: Component} = await import('@/feature/system-logs');
                return {Component};
              }
            },
            {
              path: '/about',
              lazy: async () => {
                const {default: Component} = await import('@/feature/about');
                return {Component};
              }
            },
            {
              path: '/news',
              lazy: async () => {
                const {default: Component} = await import('@/feature/news');
                return {Component};
              }
            },
            {
              path: '*',
              lazy: async () => {
                const {default: Component} = await import('@/components/not-found');
                return {Component};
              }
            }
          ]
        }
      ]
    },
    {
      Component: () => <PersistUserMiddleware />,
      children: [
        {
          path: '/login',
          lazy: async () => {
            const {default: Component} = await import('@/feature/auth/login');
            return {Component};
          }
        }
      ]
    }
  ]);
}
