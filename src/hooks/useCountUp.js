import { useEffect, useState } from 'react';

export function useCountUp(target, isActive, duration = 1500) {
  const numericTarget = Number(target);
  const isNumeric = !Number.isNaN(numericTarget);
  const [value, setValue] = useState(() => (isNumeric ? 0 : target));

  useEffect(() => {
    // На печати досчитываем значение сразу, не дожидаясь анимации,
    // иначе в PDF может попасть промежуточное число.
    const onBeforePrint = () => {
      setValue(isNumeric ? numericTarget : target);
    };
    window.addEventListener('beforeprint', onBeforePrint);

    if (!isActive || !isNumeric) {
      return () => window.removeEventListener('beforeprint', onBeforePrint);
    }

    let start = 0;
    const startTime = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      setValue(Math.round(start + (numericTarget - start) * eased));
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);

    return () => window.removeEventListener('beforeprint', onBeforePrint);
  }, [target, isActive, duration, isNumeric, numericTarget]);

  return value;
}
