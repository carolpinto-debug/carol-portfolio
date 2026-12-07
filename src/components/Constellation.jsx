import { useEffect, useRef } from "react";
import { projects } from "../data/projects";
import { skillGroups } from "../data/profile";
import { accent, short } from "../data/atlas";
import { prefersReducedMotion } from "../hooks";

// Nodes are the nine projects. A solid line means they share a technology. A dotted line means the same kind of work.
const generic = new Set(["Python", "Git and GitHub"]);
const tech = {};
skillGroups.flatMap((g) => g.skills).forEach((s) => { if (!generic.has(s.name)) s.uses.forEach((id) => (tech[id] ||= []).push(s.name)); });
const edges = [];
projects.forEach((a, i) => projects.forEach((b, j) => {
  if (j <= i) return;
  const shared = (tech[a.id] || []).filter((t) => (tech[b.id] || []).includes(t));
  const kind = a.cats.some((c) => b.cats.includes(c) && c !== "awards");
  if (shared.length) edges.push({ a: i, b: j, shared, solid: true });
  else if (kind) edges.push({ a: i, b: j, shared: [], solid: false });
}));

export default function Constellation({ onOpen }) {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current;
    const ctx = cv.getContext("2d");
    const reduce = prefersReducedMotion();
    let w = 0, h = 0, raf = 0, hover = -1, armed = -1;
    const mouse = { x: -999, y: -999 };
    const nodes = projects.map((p, i) => ({ id: p.id, name: short[p.id] || p.name, no: p.no, c: accent[p.id], x: 0, y: 0, vx: 0, vy: 0, a: (i / projects.length) * Math.PI * 2 }));
    const centre = () => (w > 900 ? [w * 0.68, h * 0.5] : [w * 0.5, h * 0.64]);
    const fit = () => {
      const r = cv.getBoundingClientRect();
      const d = Math.min(devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      cv.width = w * d; cv.height = h * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
      const [cx, cy] = centre();
      const R = Math.min(w > 900 ? w * 0.26 : w * 0.38, h * 0.36);
      nodes.forEach((n) => { n.x = cx + Math.cos(n.a) * R; n.y = cy + Math.sin(n.a) * R * 0.9; n.vx = n.vy = 0; });
      if (reduce) { for (let k = 0; k < 400; k++) step(); draw(); }
    };
    const step = () => {
      const [cx, cy] = centre();
      const R = Math.min(w > 900 ? w * 0.3 : w * 0.4, h * 0.4);
      for (const n of nodes) {
        n.vx += (cx - n.x) * 0.0016; n.vy += (cy - n.y) * 0.0016;
        if (!reduce) { n.vx += (Math.random() - .5) * 0.05; n.vy += (Math.random() - .5) * 0.05; }
      }
      for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i], b = nodes[j];
        let dx = a.x - b.x, dy = a.y - b.y; const d2 = dx * dx + dy * dy + 1, d = Math.sqrt(d2);
        const f = 3200 / d2; dx /= d; dy /= d;
        a.vx += dx * f; a.vy += dy * f; b.vx -= dx * f; b.vy -= dy * f;
      }
      for (const e of edges) {
        const a = nodes[e.a], b = nodes[e.b];
        const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) + .1;
        const L = e.solid ? R * 0.55 : R * 0.9, f = (d - L) * (e.solid ? 0.004 : 0.0012);
        a.vx += (dx / d) * f; a.vy += (dy / d) * f; b.vx -= (dx / d) * f; b.vy -= (dy / d) * f;
      }
      for (const n of nodes) {
        const dx = n.x - mouse.x, dy = n.y - mouse.y, d = Math.hypot(dx, dy);
        if (d < 110) { n.vx += (dx / d) * (110 - d) * 0.02; n.vy += (dy / d) * (110 - d) * 0.02; }
        n.vx *= 0.88; n.vy *= 0.88; n.x += n.vx; n.y += n.vy;
        n.x = Math.max(60, Math.min(w - 60, n.x)); n.y = Math.max(50, Math.min(h - 50, n.y));
      }
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const e of edges) {
        const a = nodes[e.a], b = nodes[e.b];
        const on = hover === e.a || hover === e.b;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
        ctx.setLineDash(e.solid ? [] : [3, 6]);
        ctx.strokeStyle = on ? "#E65F3E" : e.solid ? "rgba(241,239,231,.5)" : "rgba(241,239,231,.22)";
        ctx.lineWidth = on ? 2.4 : e.solid ? 1.4 : 1;
        ctx.stroke(); ctx.setLineDash([]);
        if (on && e.shared.length) {
          ctx.font = "500 12px IBM Plex Mono, monospace"; ctx.textAlign = "center";
          const t = e.shared.join(", "), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
          ctx.fillStyle = "#171A1C"; ctx.fillRect(mx - ctx.measureText(t).width / 2 - 6, my - 12, ctx.measureText(t).width + 12, 22);
          ctx.fillStyle = "#F1EFE7"; ctx.fillText(t, mx, my + 4);
        }
      }
      nodes.forEach((n, i) => {
        const on = hover === i, r = on ? 11 : 7;
        if (on) { ctx.beginPath(); ctx.arc(n.x, n.y, 26, 0, 6.3); ctx.fillStyle = n.c + "33"; ctx.fill(); }
        ctx.beginPath(); ctx.arc(n.x, n.y, r, 0, 6.3); ctx.fillStyle = n.c; ctx.fill();
        ctx.lineWidth = 2; ctx.strokeStyle = "#171A1C"; ctx.stroke();
        ctx.font = `${on ? 600 : 500} ${on ? 17 : 14}px Space Grotesk Variable, Space Grotesk, sans-serif`;
        ctx.textAlign = n.x > w - 140 ? "right" : "left"; ctx.fillStyle = on ? "#fff" : "#E7E4D8";
        ctx.fillText(n.name, n.x + (n.x > w - 140 ? -16 : 16), n.y + 5);
      });
    };
    const near = (x, y) => nodes.findIndex((n) => Math.hypot(n.x - x, n.y - y) < 24);
    const pos = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const move = (e) => {
      const [x, y] = pos(e); mouse.x = x; mouse.y = y;
      hover = near(x, y); cv.style.cursor = hover >= 0 ? "pointer" : "default";
      if (reduce) draw();
    };
    const leave = () => { mouse.x = mouse.y = -999; hover = -1; if (reduce) draw(); };
    const down = (e) => {
      const [x, y] = pos(e); const i = near(x, y);
      if (i < 0) { hover = -1; armed = -1; return; }
      hover = i;
      if (e.pointerType === "mouse" || armed === i) onOpen(nodes[i].id); else armed = i;
      if (reduce) draw();
    };
    const loop = () => { step(); draw(); raf = requestAnimationFrame(loop); };
    fit();
    const ro = new ResizeObserver(fit); ro.observe(cv);
    cv.addEventListener("pointermove", move); cv.addEventListener("pointerleave", leave); cv.addEventListener("pointerdown", down);
    if (!reduce) raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); cv.removeEventListener("pointermove", move); cv.removeEventListener("pointerleave", leave); cv.removeEventListener("pointerdown", down); };
  }, [onOpen]);
  return <canvas ref={ref} className="const" role="img" aria-label="Map of nine projects. Solid lines join projects that share a technology, dotted lines join the same kind of work. Click a project to open it." />;
}
