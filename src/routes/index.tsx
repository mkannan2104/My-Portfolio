import { createBrowserRouter } from 'react-router';

import { RootLayout } from '@/layouts';
import { HomePage, NotFoundPage, ProjectPage } from '@/pages';

export { routes } from './paths';

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'projects/:slug', element: <ProjectPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
