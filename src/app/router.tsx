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
        comingSoon('contacto', 'Contacto', 'Dónde encontrarnos y cómo escribirnos.'),
      ],
    },
  ];
}

export const router = createBrowserRouter(createRoutes());

// TODO(I-3): cambia por su pantalla; la tienda no se publica con ella.
function comingSoon(path: string, title: string, description: string): RouteObject {
  return {
    path,
    lazy: {
      element: async () => {
        const { ComingSoonPage } = await import('@/info/ComingSoonPage');
        return <ComingSoonPage title={title} description={description} />;
      },
    },
  };
}
