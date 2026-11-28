'use client';

import { useEffect, useState } from 'react';

export function useTypewriter(
  text: string,
  speed: number = 38,
  startDelay: number = 600
): { displayed: string; done: boolean } {
  const [state, setState] = useState({ target: text, count: 0 });
  const currentCount = state.target === text ? state.count : 0;

  useEffect(() => {
    let intervalId: ReturnType<typeof setInterval> | null = null;

    const timeoutId = setTimeout(() => {
      setState({ target: text, count: 0 });
      intervalId = setInterval(() => {
        setState((prev) => {
          const base = prev.target === text ? prev.count : 0;
          if (base >= text.length) {
            if (intervalId) clearInterval(intervalId);
            return { target: text, count: text.length };
          }
          return { target: text, count: base + 1 };
        });
      }, speed);
    }, startDelay);

    return () => {
      clearTimeout(timeoutId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [text, speed, startDelay]);

  return {
    displayed: text.slice(0, currentCount),
    done: currentCount >= text.length,
  };
}
