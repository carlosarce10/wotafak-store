import { createBrowserRouter, type RouteObject } from 'react-router';
import { RootErrorBoundary } from './RootErrorBoundary';
import { RootLayout } from './RootLayout';

// Cada pantalla, diferida en su ruta y con export con nombre. Es una función
// porque el router vacía el `lazy` de cada ruta al cargarla: dos routers, como
// en las pruebas, no pueden compartir los mismos objetos.
export function createRoutes(): RouteObject[] {
  return [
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
        {
          path: 'drops',
          lazy: {
            Component: async () => (await import('@/catalog/DropsPage')).DropsPage,
          },
        },
        {
          path: 'drops/:weekId',
          lazy: {
            Component: async () => (await import('@/catalog/DropPage')).DropPage,
          },
        },
        {
          path: 'como-pedir',
          lazy: {
            Component: async () => (await import('@/info/HowToOrderPage')).HowToOrderPage,
          },
        },
        {
          path: 'contacto',
          lazy: {
            Component: async () => (await import('@/info/ContactPage')).ContactPage,
          },
        },
      ],
    },
  ];
}

export const router = createBrowserRouter(createRoutes());
