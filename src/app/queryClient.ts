import { QueryClient } from '@tanstack/react-query';
import { isRetryable } from '@/api/http';

// Uno solo, creado fuera del render (.claude/rules/react-data.md). Reintenta
// hasta tres veces, y sólo lo que puede arreglarse solo: la red y los 5xx (I-1).
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: (failureCount, error) => failureCount < 3 && isRetryable(error) },
  },
});
