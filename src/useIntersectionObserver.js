import { useEffect, useRef } from "react";

export function useInfiniteScroll(onIntersect, enabled = true) {
  const loaderRef = useRef(null);

  useEffect(() => {
    if (!enabled) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];

        if (entry.isIntersecting) {
          onIntersect();
        }
      },
      {
        threshold: 0.5,
      },
    );

    const currentLoader = loaderRef.current;

    if (currentLoader) {
      observer.observe(currentLoader);
    }

    return () => {
      if (currentLoader) {
        observer.unobserve(currentLoader);
      }
      observer.disconnect();
    };
  }, [onIntersect, enabled]);

  return loaderRef;
}
