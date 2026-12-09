import { act, renderHook } from '@testing-library/react';

import { useMethods } from '../useMethods';

describe('useMethods', () => {
  it('notifies every subscriber when one unsubscribes during notify', () => {
    const { result } = renderHook(() =>
      useMethods(
        (state: { count: number }) => ({
          increment: () => {
            state.count++;
          },
        }),
        { count: 0 }
      )
    );
    const { subscribe, actions } = result.current;

    const notified: string[] = [];
    const unsubscribeFirst = subscribe(
      (state) => state.count,
      () => {
        notified.push('first');
        unsubscribeFirst();
      }
    );
    subscribe(
      (state) => state.count,
      () => notified.push('second')
    );

    act(() => actions.increment());

    expect(notified).toEqual(['first', 'second']);
  });
});
