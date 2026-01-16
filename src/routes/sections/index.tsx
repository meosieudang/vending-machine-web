import { Navigate, useRoutes, Outlet } from 'react-router-dom';
// layouts

import { productsRoutes } from './products';
import Serial from 'src/pages/serial';
// ----------------------------------------------------------------------

export default function Router() {
  return useRoutes([
    // SET INDEX PAGE WITH SKIP HOME PAGE
    {
      path: '/',
      element: <Navigate to={'/serial'} replace />,
    },

    // ----------------------------------------------------------------------

    // SET INDEX PAGE WITH HOME PAGE
    // {
    //   path: '/',
    //   element: (
    //     <MainLayout>
    //       <Outlet />
    //     </MainLayout>
    //   ),
    //   children: [{ element: <HomePage />, index: true }],
    // },

    // History Exam routes
    ...productsRoutes,

    // serial
    { path: '/serial', element: <Serial /> },

    // No match 404
    { path: '*', element: <Navigate to="/404" replace /> },
  ]);
}
