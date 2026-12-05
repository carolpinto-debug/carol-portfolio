import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../hooks";

const HUBS = ["Python", "FastAPI", "React", "OpenCV", "SQL", "WebSockets", "ZeroMQ", "Power BI"];

// A sphere of connected nodes. Nodes near the pointer light up and pulses travel along the links.
export default function HeroOrb() {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current;
    const ctx = cv.getContext("2d");
    const still = prefersReducedMotion();
    const N = 150;
    const pts = [];
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = i * 2.399963;
      pts.push({ x: Math.cos(th) * r, y, z: Math.sin(th) * r });
    }
    const edges = [];
    for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
      const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y, pts[i].z - pts[j].z);
      if (d < 0.36) edges.push([i, j]);
    }
    const hubs = HUBS.map((t, k) => ({ t, i: Math.floor((k + 0.5) * N / HUBS.length) }));
    let w = 0, h = 0, dpr = 1, raf = 0, rx = 0.3, ry = 0, mx = null, my = null, scroll = 0, tick = 0;
    const size = () => {
      const b = cv.getBoundingClientRect();
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = b.width; h = b.height; cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const proj = () => {
      const cx = Math.cos(rx), sx = Math.sin(rx), cy = Math.cos(ry), sy = Math.sin(ry);
      const R = Math.min(w, h) * 0.38, sp = 1 + scroll * 1.6;
      return pts.map((p, i) => {
        const x1 = p.x * cy + p.z * sy, z1 = -p.x * sy + p.z * cy;
        const y2 = p.y * cx - z1 * sx, z2 = p.y * sx + z1 * cx;
        const f = 2.6 / Math.max(0.8, 2.6 - z2);
        const k = (Math.sin(i * 12.9) + 1) * scroll * 90;
        return { X: w / 2 + x1 * R * f * sp + Math.cos(i) * k, Y: h / 2 + y2 * R * f * sp + Math.sin(i * 1.7) * k, z: z2, f };
      });
    };
    const draw = () => {
      tick++;
      if (!still) { ry += 0.0028; }
      ctx.clearRect(0, 0, w, h);
      const P = proj();
      const fade = Math.max(0, 1 - scroll * 1.4);
      const near = (i) => mx == null ? 0 : Math.max(0, 1 - Math.hypot(P[i].X - mx, P[i].Y - my) / 120);
      ctx.lineWidth = 1;
      edges.forEach(([a, b], e) => {
        const l = Math.max(near(a), near(b));
        const depth = (P[a].z + P[b].z) / 2;
        ctx.strokeStyle = `rgba(183,243,107,${(0.06 + 0.1 * (depth + 1) / 2 + l * 0.6) * fade})`;
        ctx.beginPath(); ctx.moveTo(P[a].X, P[a].Y); ctx.lineTo(P[b].X, P[b].Y); ctx.stroke();
        if (!still && e % 23 === 0) {
          const t = ((tick * 0.01 + e * 0.37) % 1);
          ctx.fillStyle = `rgba(237,235,226,${0.7 * fade})`;
          ctx.beginPath(); ctx.arc(P[a].X + (P[b].X - P[a].X) * t, P[a].Y + (P[b].Y - P[a].Y) * t, 1.4, 0, 6.3); ctx.fill();
        }
      });
      P.forEach((p, i) => {
        const l = near(i);
        const rad = Math.max(0.6, (1.3 + (p.z + 1) * 0.9) * (1 + l * 1.6));
        ctx.fillStyle = l > 0.05 ? `rgba(183,243,107,${(0.6 + l * 0.4) * fade})` : `rgba(237,235,226,${(0.25 + 0.5 * (p.z + 1) / 2) * fade})`;
        ctx.beginPath(); ctx.arc(p.X, p.Y, rad, 0, 6.3); ctx.fill();
      });
      ctx.font = "500 11px 'IBM Plex Mono', monospace"; ctx.textBaseline = "middle";
      hubs.forEach((hb) => {
        const p = P[hb.i]; if (p.z < -0.1) return;
        ctx.fillStyle = `rgba(237,235,226,${(0.5 + 0.5 * p.z) * fade})`;
        ctx.fillText(hb.t, p.X + 9, p.Y);
        ctx.strokeStyle = `rgba(183,243,107,${fade})`; ctx.beginPath(); ctx.arc(p.X, p.Y, 4, 0, 6.3); ctx.stroke();
      });
      raf = requestAnimationFrame(draw);
    };
    const move = (e) => { const b = cv.getBoundingClientRect(); mx = e.clientX - b.left; my = e.clientY - b.top; ry += (mx / w - 0.5) * 0.002; };
    const leave = () => { mx = null; my = null; };
    const sc = () => { scroll = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.8))); };
    size(); sc(); draw();
    addEventListener("resize", size); addEventListener("scroll", sc, { passive: true });
    cv.addEventListener("pointermove", move); cv.addEventListener("pointerleave", leave);
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", size); removeEventListener("scroll", sc); };
  }, []);
  return <canvas ref={ref} className="orb" role="img" aria-label="A sphere of connected nodes labelled with technologies I use, such as Python, FastAPI, React and OpenCV" />;
}
