import { Suspense, lazy } from 'react';
import { Outlet } from 'react-router-dom';
// auth
// import { AuthGuard } from 'src/auth/guard';
// layouts
// import DashboardLayout from 'src/layouts/dashboard';
// components
import LoadingScreen from 'src/components/loading-screen';

// ----------------------------------------------------------------------

// EXAM
const ProductListPage = lazy(() => import('src/pages/product/list'));
const ProductShopDetailsPage = lazy(() => import('src/pages/product/details'));
// ----------------------------------------------------------------------

export const productsRoutes = [
  {
    path: 'products',
    element: (
      <Suspense fallback={<LoadingScreen />}>
        <Outlet />
      </Suspense>
    ),
    children: [
      {
        element: <ProductListPage />,
        index: true,
      },
      { path: ':id/details', element: <ProductShopDetailsPage /> },
    ],
  },
];
