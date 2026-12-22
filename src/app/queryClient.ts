import { QueryClient } from '@tanstack/react-query';

// Uno solo, creado fuera del render (.claude/rules/react-data.md).
// TODO(I-1): reintentar sólo la red y los 5xx cuando exista el cliente HTTP.
export const queryClient = new QueryClient();
