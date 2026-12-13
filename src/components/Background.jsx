import { useEffect, useRef } from 'react';

const LAYERS = [
  { count: 180, speed: 0.055, sway: 9, size: 3.5, opacity: 0.43 },
  { count: 105, speed: 0.19, sway: 24, size: 6, opacity: 0.66 },
  { count: 42, speed: 0.42, sway: 54, size: 12, opacity: 0.9 },
];
const wrap = (value, period) => ((value % period) + period) % period;
const FRAME_INTERVAL = 1000 / 30;

function createStars() {
  let seed = 1847;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }

  return LAYERS.map((layer) => ({
    ...layer,
    stars: Array.from({ length: layer.count }, () => ({
      x: random(),
      y: random(),
      size: 0.55 + random() * 0.8,
      glow: 0.6 + random() * 0.4,
      phase: random() * Math.PI * 2,
    })),
  }));
}

function paintStarField(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return undefined;

  const layers = createStars();
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const sprite = document.createElement('canvas');
  sprite.width = sprite.height = 32;
  const brush = sprite.getContext('2d');
  if (!brush) return undefined;
  const glow = brush.createRadialGradient(16, 16, 0, 16, 16, 16);
  glow.addColorStop(0, '#f0daff');
  glow.addColorStop(0.23, '#b667ff');
  glow.addColorStop(0.53, 'rgba(140, 47, 237, .6)');
  glow.addColorStop(1, 'rgba(112, 19, 223, 0)');
  brush.fillStyle = glow;
  brush.fillRect(0, 0, 32, 32);

  let width = 0;
  let height = 0;
  const finePointer = matchMedia('(pointer: fine)');
  let targetX = 0;
  let targetY = 0;
  let pointerX = 0;
  let pointerY = 0;
  let scroll = 0;
  let raf = 0;
  let last = 0;
  let age = 0;

  function paint(time) {
    if (!width || !height) return;
    const still = preference.matches;
    const wrapX = width + 48;
    const wrapY = height + 48;
    ctx.clearRect(0, 0, width, height);

    for (const layer of layers) {
      const shiftX = still ? 0 : pointerX * layer.sway + time * layer.speed * 7;
      const shiftY = still ? 0 : pointerY * layer.sway - scroll * layer.speed;
      for (const star of layer.stars) {
        const x = wrap(star.x * wrapX + shiftX, wrapX) - 24;
        const y = wrap(star.y * wrapY + shiftY, wrapY) - 24;
        const size = layer.size * star.size;
        const twinkle = still ? 1 : 0.88 + 0.12 * Math.sin(time * 1.45 + star.phase);
        ctx.globalAlpha = layer.opacity * star.glow * twinkle;
        ctx.drawImage(sprite, x - size / 2, y - size / 2, size, size);
      }
    }
  }

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!width || !height) return;
    const scale = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    scroll = Math.max(0, window.scrollY);
    paint(age);
  }

  function tick(now) {
    raf = 0;
    if (preference.matches || document.hidden) return;
    const elapsed = now - last;
    if (elapsed >= FRAME_INTERVAL) {
      age += Math.min(elapsed, 100) / 1000;
      scroll += (Math.max(0, window.scrollY) - scroll) * 0.32;
      pointerX += (targetX - pointerX) * 0.16;
      pointerY += (targetY - pointerY) * 0.16;
      paint(age);
      last = now - (elapsed % FRAME_INTERVAL);
    }
    raf = requestAnimationFrame(tick);
  }

  function sync() {
    cancelAnimationFrame(raf);
    raf = 0;
    if (document.hidden) return;
    if (preference.matches) {
      paint(0);
    } else {
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }
  }

  function onPointer(event) {
    if (preference.matches || !finePointer.matches || !width || !height) return;
    targetX = 2 * event.clientX / width - 1;
    targetY = 2 * event.clientY / height - 1;
  }

  function resetPointer() {
    targetX = targetY = 0;
  }

  resize();
  sync();
  window.addEventListener('pointermove', onPointer, { passive: true });
  document.documentElement.addEventListener('pointerleave', resetPointer);
  window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', sync);
  preference.addEventListener('change', sync);
  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener('resize', resize);
    window.removeEventListener('pointermove', onPointer);
    document.documentElement.removeEventListener('pointerleave', resetPointer);
    document.removeEventListener('visibilitychange', sync);
    preference.removeEventListener('change', sync);
  };
}

export default function Background() {
  const ref = useRef(null);

  useEffect(() => {
    let dispose;
    const timer = window.setTimeout(() => {
      if (ref.current) dispose = paintStarField(ref.current);
    }, 180);
    return () => {
      window.clearTimeout(timer);
      dispose?.();
    };
  }, []);

  return (
    <div className="panther-bg-container" aria-hidden="true">
      <canvas ref={ref} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
      <div className="shooting-stars-container">
        {Array.from({ length: 5 }, (_, i) => <span className="shooting-star" key={i} />)}
      </div>
    </div>
  );
}
