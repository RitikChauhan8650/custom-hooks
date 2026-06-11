import { useRef } from "react";

export function useDebounce(fn, delay) {
  const timerRef = useRef(null);

  return (...args) => {
    clearTimeout(timerRef.current);

    timerRef.current = setTimeout(() => {
      fn(...args);
    }, delay);
  };
}
// Why React Hook Version Usually Doesn't Need apply

// React version:

// const debouncedSearch = useDebounce((value) => {
//   console.log(value);
// }, 1000);

// This callback is usually:

// arrow function
// not dependent on this

// Arrow functions:

// (value) => {}

// do NOT have their own this.

// So preserving this is unnecessary.
