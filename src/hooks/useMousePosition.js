import { useEffect, useState } from 'react';

export function useMousePosition() {
  const [position, setPosition] = useState({ x: -1000, y: -1000 });

  useEffect(() => {
    let frame = 0;
    let next = { x: -1000, y: -1000 };

    const onMove = (e) => {
      next = { x: e.clientX, y: e.clientY };
      if (!frame) {
        frame = requestAnimationFrame(() => {
          setPosition(next);
          frame = 0;
        });
      }
    };

    const onLeave = () => setPosition({ x: -1000, y: -1000 });

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return position;
}
