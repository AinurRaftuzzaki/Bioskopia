"use client";

import { useEffect, useRef } from "react";

interface UseIntersectionObserverOptions {
  enabled?: boolean;
  rootMargin?: string;
  threshold?: number;
  onIntersect: () => void;
}

export function useIntersectionObserver<T extends HTMLElement>({
  enabled = true,
  rootMargin = "300px",
  threshold = 0,
  onIntersect,
}: UseIntersectionObserverOptions) {
  const targetRef = useRef<T | null>(null);
  const onIntersectRef = useRef(onIntersect);

  useEffect(() => {
    onIntersectRef.current = onIntersect;
  }, [onIntersect]);

  useEffect(() => {
    const element = targetRef.current;
    if (!enabled || !element || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          onIntersectRef.current();
        }
      },
      { rootMargin, threshold }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [enabled, rootMargin, threshold]);

  return targetRef;
}
