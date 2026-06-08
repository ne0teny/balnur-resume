import { useEffect, useRef } from 'react';
import { useMousePosition } from '../../hooks/useMousePosition';
import './LivingBackground.scss';

const PARTICLE_COLOR = 'rgba(201, 162, 39,';
const LINE_COLOR = 'rgba(59, 130, 246,';

export function LivingBackground() {
  const canvasRef = useRef(null);
  const mouse = useMousePosition();
  const mouseRef = useRef(mouse);

  useEffect(() => {
    mouseRef.current = mouse;
  }, [mouse]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationId = 0;
    let particles = [];
    let blobs = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = document.documentElement.scrollHeight;
    };

    const createParticles = () => {
      const count = Math.min(90, Math.floor(window.innerWidth / 18));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: Math.random() * 1.8 + 0.8,
        pulse: Math.random() * Math.PI * 2,
      }));
    };

    const createBlobs = () => {
      blobs = Array.from({ length: 4 }, (_, i) => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: 180 + i * 60,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15,
        hue: i % 2 === 0 ? 'gold' : 'blue',
      }));
    };

    const drawBlobs = () => {
      blobs.forEach((blob) => {
        blob.x += blob.vx;
        blob.y += blob.vy;

        if (blob.x < -blob.radius) blob.x = canvas.width + blob.radius;
        if (blob.x > canvas.width + blob.radius) blob.x = -blob.radius;
        if (blob.y < -blob.radius) blob.y = canvas.height + blob.radius;
        if (blob.y > canvas.height + blob.radius) blob.y = -blob.radius;

        const { x: mx, y: my } = mouseRef.current;
        if (mx > 0) {
          blob.x += (mx - blob.x) * 0.0008;
          blob.y += (my - blob.y) * 0.0008;
        }

        const gradient = ctx.createRadialGradient(blob.x, blob.y, 0, blob.x, blob.y, blob.radius);
        if (blob.hue === 'gold') {
          gradient.addColorStop(0, 'rgba(201, 162, 39, 0.06)');
          gradient.addColorStop(1, 'rgba(201, 162, 39, 0)');
        } else {
          gradient.addColorStop(0, 'rgba(59, 130, 246, 0.04)');
          gradient.addColorStop(1, 'rgba(59, 130, 246, 0)');
        }

        ctx.fillStyle = gradient;
        ctx.fillRect(blob.x - blob.radius, blob.y - blob.radius, blob.radius * 2, blob.radius * 2);
      });
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawBlobs();

      const { x: mx, y: my } = mouseRef.current;

      if (mx > 0) {
        const glow = ctx.createRadialGradient(mx, my, 0, mx, my, 160);
        glow.addColorStop(0, 'rgba(201, 162, 39, 0.1)');
        glow.addColorStop(0.5, 'rgba(201, 162, 39, 0.03)');
        glow.addColorStop(1, 'rgba(201, 162, 39, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(mx - 160, my - 160, 320, 320);
      }

      particles.forEach((p, i) => {
        p.pulse += 0.02;

        if (mx > 0) {
          const dx = mx - p.x;
          const dy = my - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 180 && dist > 0) {
            const force = (180 - dist) / 180;
            p.vx += (dx / dist) * force * 0.018;
            p.vy += (dy / dist) * force * 0.018;
          }
        }

        p.vx *= 0.99;
        p.vy *= 0.99;
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) { p.x = 0; p.vx *= -1; }
        if (p.x > canvas.width) { p.x = canvas.width; p.vx *= -1; }
        if (p.y < 0) { p.y = 0; p.vy *= -1; }
        if (p.y > canvas.height) { p.y = canvas.height; p.vy *= -1; }

        const r = p.radius + Math.sin(p.pulse) * 0.3;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fillStyle = `${PARTICLE_COLOR} ${0.25 + Math.sin(p.pulse) * 0.15})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            const alpha = 0.12 * (1 - dist / 130);
            const nearMouse = mx > 0 && Math.hypot(mx - (p.x + p2.x) / 2, my - (p.y + p2.y) / 2) < 200;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = nearMouse
              ? `${PARTICLE_COLOR} ${alpha + 0.1})`
              : `${LINE_COLOR} ${alpha})`;
            ctx.lineWidth = nearMouse ? 1.2 : 0.8;
            ctx.stroke();
          }
        }
      });

      animationId = requestAnimationFrame(animate);
    };

    const onResize = () => {
      resize();
      createParticles();
      createBlobs();
    };

    resize();
    createParticles();
    createBlobs();
    animate();

    window.addEventListener('resize', onResize);

    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(document.body);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', onResize);
      resizeObserver.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="living-bg" aria-hidden="true" />;
}
