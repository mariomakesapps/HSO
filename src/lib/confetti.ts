/**
 * A short red, white and blue confetti burst from a point on the screen, drawn on
 * a temporary full-screen canvas that removes itself when the pieces have fallen.
 * No dependencies: loaded on demand by src/components/AwardBadge.tsx, so it never
 * adds to a page's first download. Does nothing for visitors who ask for reduced
 * motion.
 */
const COLORS = ["#b22234", "#e63946", "#1f3a93", "#4361ee", "#14213d", "#ffffff"];

interface Piece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  rot: number;
  vr: number;
  flip: number;
  vf: number;
  color: string;
  round: boolean;
}

export function confettiBurst(x: number, y: number, count = 120): void {
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

  const canvas = document.createElement("canvas");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = window.innerWidth;
  const height = window.innerHeight;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  canvas.setAttribute("aria-hidden", "true");
  Object.assign(canvas.style, {
    position: "fixed",
    inset: "0",
    width: "100%",
    height: "100%",
    pointerEvents: "none",
    zIndex: "60",
  });
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    canvas.remove();
    return;
  }
  ctx.scale(dpr, dpr);

  // Fired from the bottom-right corner: up and out to the left, in two waves.
  const make = (speedScale: number): Piece => {
    const angle = ((-100 - Math.random() * 75) * Math.PI) / 180;
    const speed = (7 + Math.random() * 10) * speedScale;
    return {
      x: x + (Math.random() - 0.5) * 16,
      y: y + (Math.random() - 0.5) * 16,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      w: 6 + Math.random() * 6,
      h: 3 + Math.random() * 4,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.3,
      flip: Math.random() * Math.PI * 2,
      vf: 0.08 + Math.random() * 0.18,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      round: Math.random() < 0.22,
    };
  };
  const pieces: Piece[] = Array.from({ length: Math.round(count * 0.65) }, () => make(1));
  const secondWave = window.setTimeout(() => {
    for (let i = 0; i < Math.round(count * 0.35); i++) pieces.push(make(0.8));
  }, 160);

  const DURATION = 2800;
  const FADE = 800;
  const start = performance.now();
  let last = start;

  const tick = (now: number) => {
    const elapsed = now - start;
    // Physics per 60 fps frame, so the burst looks the same on 120 Hz screens.
    const dt = Math.min((now - last) / (1000 / 60), 3);
    last = now;
    ctx.clearRect(0, 0, width, height);
    ctx.globalAlpha = elapsed > DURATION - FADE ? Math.max(0, (DURATION - elapsed) / FADE) : 1;

    for (const p of pieces) {
      p.vx *= Math.pow(0.985, dt);
      p.vy = p.vy * Math.pow(0.985, dt) + 0.3 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.rot += p.vr * dt;
      p.flip += p.vf * dt;
      const squash = Math.cos(p.flip); // paper turning over as it falls

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      if (p.round) ctx.ellipse(0, 0, p.h, Math.max(0.6, p.h * Math.abs(squash)), 0, 0, Math.PI * 2);
      else ctx.rect(-p.w / 2, (-p.h / 2) * squash, p.w, p.h * squash);
      ctx.fill();
      if (p.color === "#ffffff") {
        // White pieces need an edge to show on the site's light background.
        ctx.strokeStyle = "rgba(20, 33, 61, 0.28)";
        ctx.lineWidth = 0.75;
        ctx.stroke();
      }
      ctx.restore();
    }

    if (elapsed < DURATION) requestAnimationFrame(tick);
    else {
      window.clearTimeout(secondWave);
      canvas.remove();
    }
  };
  requestAnimationFrame(tick);
}
