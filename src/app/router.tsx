import { createBrowserRouter } from 'react-router';
import { RootErrorBoundary } from './RootErrorBoundary';
import { RootLayout } from './RootLayout';

// Cada pantalla, diferida en su ruta y con export con nombre.
export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    ErrorBoundary: RootErrorBoundary,
    children: [
      {
        index: true,
        lazy: {
          Component: async () => (await import('@/catalog/HomePage')).HomePage,
        },
      },
    ],
  },
]);
