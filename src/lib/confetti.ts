/**
 * Red, white and blue confetti fired from one or more points on the screen, drawn
 * on a temporary full-screen canvas that removes itself when the pieces have
 * fallen. No dependencies: loaded on demand (src/lib/awardCelebration.ts), so it
 * never adds to a page's first download. Does nothing for visitors who ask for
 * reduced motion.
 */
const COLORS = ["#b22234", "#e63946", "#1f3a93", "#4361ee", "#14213d", "#ffffff"];

export interface ConfettiSource {
  x: number;
  y: number;
  /** Direction of the burst in degrees: -90 is straight up, -45 up and to the right. */
  angle: number;
  /** Total width of the cone in degrees. */
  spread: number;
  /** Launch speed range in px per 60 fps frame. */
  speed: [number, number];
  count: number;
}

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

function piece(s: ConfettiSource, speedScale: number): Piece {
  const angle = ((s.angle + (Math.random() - 0.5) * s.spread) * Math.PI) / 180;
  const speed = (s.speed[0] + Math.random() * (s.speed[1] - s.speed[0])) * speedScale;
  return {
    x: s.x + (Math.random() - 0.5) * 16,
    y: s.y + (Math.random() - 0.5) * 16,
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
}

export function confetti(sources: ConfettiSource[]): void {
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches || sources.length === 0) return;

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

  // Two waves from every source: most pieces at once, the rest a beat later and slower.
  const pieces: Piece[] = sources.flatMap((s) => Array.from({ length: Math.round(s.count * 0.65) }, () => piece(s, 1)));
  const secondWave = window.setTimeout(() => {
    for (const s of sources) for (let i = 0; i < Math.round(s.count * 0.35); i++) pieces.push(piece(s, 0.8));
  }, 160);

  const DURATION = 3200;
  const FADE = 900;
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

/**
 * Two cannons from the bottom corners, aimed up and in, strong enough to reach the
 * middle of the screen on a phone or a desktop. Launch speed grows with the square
 * root of the screen's height, since the height a piece reaches grows with the
 * square of its speed.
 */
export function confettiCannons(): void {
  const width = window.innerWidth;
  const height = window.innerHeight;
  const scale = Math.sqrt(Math.max(height, 480) / 830);
  const speed: [number, number] = [22 * scale, 32 * scale];
  const count = width < 640 ? 70 : 110;
  confetti([
    { x: 0, y: height, angle: -60, spread: 40, speed, count },
    { x: width, y: height, angle: -120, spread: 40, speed, count },
  ]);
}
