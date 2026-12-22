import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { useSkeleton } from './useSkeleton';

beforeEach(() => void vi.useFakeTimers());
afterEach(() => void vi.useRealTimers());

const setup = () =>
  renderHook(({ pending }) => useSkeleton(pending), { initialProps: { pending: true } });
const advance = (ms: number) => act(() => void vi.advanceTimersByTime(ms));

it('no sale si la carga termina antes de 200 ms', () => {
  const { result, rerender } = setup();
  advance(199);
  rerender({ pending: false });
  advance(1000);
  expect(result.current).toBe(false);
});

it('sale a los 200 ms y se queda al menos 400 ms', () => {
  const { result, rerender } = setup();
  advance(200);
  expect(result.current).toBe(true);

  rerender({ pending: false });
  advance(399);
  expect(result.current).toBe(true);
  advance(1);
  expect(result.current).toBe(false);
});
