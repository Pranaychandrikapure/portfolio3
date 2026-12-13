import { useEffect, useRef } from 'react';

const COUNT = 1000;
const FRAME_INTERVAL = 1000 / 30;

function createStars() {
  let seed = 1847;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }

  return Array.from({ length: COUNT }, () => ({
    x: (random() - 0.5) * 25,
    y: (random() - 0.5) * 25,
    z: (random() - 0.5) * 10 - 1,
    glow: 0.6 + random() * 0.4,
  }));
}

function paintStarField(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return undefined;

  const stars = createStars();
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const sprite = document.createElement('canvas');
  sprite.width = sprite.height = 32;
  const brush = sprite.getContext('2d');
  if (!brush) return undefined;
  const glow = brush.createRadialGradient(16, 16, 0, 16, 16, 16);
  glow.addColorStop(0, '#b16df0');
  glow.addColorStop(0.25, '#8a2be2');
  glow.addColorStop(0.56, 'rgba(138, 43, 226, .34)');
  glow.addColorStop(1, 'rgba(112, 19, 223, 0)');
  brush.fillStyle = glow;
  brush.fillRect(0, 0, 32, 32);

  let width = 0;
  let height = 0;
  let depth = 0;
  let scroll = 0;
  let raf = 0;
  let last = 0;
  let age = 0;

  function paint(time) {
    if (!width || !height) return;
    // Match the original particle scene's slow rotation and perspective camera.
    // The same world-space scroll shift projects farther for nearby points.
    const cosY = Math.cos(time * 0.015);
    const sinY = Math.sin(time * 0.015);
    const cosX = Math.cos(time * 0.005);
    const sinX = Math.sin(time * 0.005);
    const parallax = preference.matches ? 0 : Math.min(8, scroll * 0.0023);
    ctx.clearRect(0, 0, width, height);

    for (const star of stars) {
      const planeZ = star.z * cosY - star.x * sinY;
      const z = 5 - (planeZ * cosX + star.y * sinX);
      if (z < 0.85) continue;
      const zoom = depth / z;
      const x = width / 2 + (star.x * cosY + star.z * sinY) * zoom;
      const y = height / 2 - (star.y * cosX - planeZ * sinX + parallax) * zoom;
      const size = Math.min(6, Math.max(1.2, zoom * 0.055));
      if (x < -size || x > width + size || y < -size || y > height + size) continue;
      ctx.globalAlpha = 0.6 * star.glow * (1 - 0.65 * Math.max(0, Math.min(1, y / height)));
      ctx.drawImage(sprite, x - size / 2, y - size / 2, size, size);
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
    depth = height / (2 * Math.tan(25 * Math.PI / 180));
    scroll = Math.max(0, window.scrollY);
    paint(age);
  }

  function tick(now) {
    raf = 0;
    if (preference.matches || document.hidden) return;
    const elapsed = now - last;
    if (elapsed >= FRAME_INTERVAL) {
      age += Math.min(elapsed, 100) / 1000;
      scroll += (Math.max(0, window.scrollY) - scroll) * 0.28;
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

  resize();
  sync();
  window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', sync);
  preference.addEventListener('change', sync);
  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener('resize', resize);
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
    <div className="panther-bg-container" aria-hidden="true" style={{ background: '#020202' }}>
      <canvas ref={ref} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
      <div className="shooting-stars-container">
        {Array.from({ length: 5 }, (_, i) => <span className="shooting-star" key={i} />)}
      </div>
    </div>
  );
}
