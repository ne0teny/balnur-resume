import { useEffect, useRef, useState } from 'react';

export function useInView(options = {}) {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.unobserve(element);
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px', ...options }
    );

    observer.observe(element);

    // Печать может произойти до того, как секция попала в область видимости —
    // принудительно показываем финальное состояние, чтобы в PDF не было "пустых" блоков.
    const onBeforePrint = () => {
      setIsInView(true);
      observer.unobserve(element);
    };
    window.addEventListener('beforeprint', onBeforePrint);

    return () => {
      observer.disconnect();
      window.removeEventListener('beforeprint', onBeforePrint);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return [ref, isInView];
}
