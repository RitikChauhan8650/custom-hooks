import { useRef } from "react";

export function useThrottle(fn, delay) {
  const timerRef = useRef(null);

  return (...args) => {
    const now = Date.now();

    if (now - timerRef.current >= delay) {
      timerRef.current = now;

      fn(...args);
    }
  };
}
