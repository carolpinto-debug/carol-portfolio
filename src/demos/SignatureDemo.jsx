import { useEffect, useRef, useState } from "react";

// Draw a signature. The numbers below are measured from your own strokes in the browser.
const W = 640, H = 300;

function analyse(strokes) {
  const pts = [];
  strokes.forEach((s, si) => s.forEach((p) => {
    const last = pts[pts.length - 1];
    if (!last || last.si !== si || Math.hypot(p.x - last.x, p.y - last.y) >= 6) pts.push({ ...p, si });
  }));
  const speeds = [], turns = [];
  let length = 0;
  for (let i = 1; i < pts.length; i++) {
    if (pts[i].si !== pts[i - 1].si) continue;
    const d = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
    length += d; speeds.push(d / Math.max(1, pts[i].t - pts[i - 1].t));
    if (i > 1 && pts[i - 2].si === pts[i].si) {
      const a1 = Math.atan2(pts[i - 1].y - pts[i - 2].y, pts[i - 1].x - pts[i - 2].x);
      const a2 = Math.atan2(pts[i].y - pts[i - 1].y, pts[i].x - pts[i - 1].x);
      let da = Math.abs(a2 - a1); if (da > Math.PI) da = 2 * Math.PI - da;
      turns.push({ da, x: pts[i - 1].x, y: pts[i - 1].y });
    }
  }
  const mean = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0);
  const m = mean(speeds);
  const sd = Math.sqrt(mean(speeds.map((s) => (s - m) ** 2)));
  const spots = [];
  [...turns].sort((a, b) => b.da - a.da).forEach((t) => { if (spots.length < 5 && spots.every((s) => Math.hypot(s.x - t.x, s.y - t.y) > 24)) spots.push(t); });
  return { strokes: strokes.length, length: Math.round(length), cv: m ? sd / m : 0, turn: Math.round((mean(turns.map((t) => t.da)) * 180) / Math.PI), spots };
}

export default function SignatureDemo() {
  const cv = useRef(null);
  const strokes = useRef([]);
  const down = useRef(false);
  const [res, setRes] = useState(null);
  const [has, setHas] = useState(false);

  const paint = (spots = []) => {
    const ctx = cv.current.getContext("2d");
    ctx.clearRect(0, 0, W, H);
    ctx.strokeStyle = "#F1EFE7"; ctx.lineWidth = 2.6; ctx.lineCap = "round"; ctx.lineJoin = "round";
    strokes.current.forEach((s) => { ctx.beginPath(); s.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y))); if (s.length === 1) ctx.lineTo(s[0].x + .1, s[0].y); ctx.stroke(); });
    spots.forEach((s, i) => {
      ctx.beginPath(); ctx.arc(s.x, s.y, 13, 0, 6.3); ctx.fillStyle = "rgba(230,95,62,.35)"; ctx.fill();
      ctx.lineWidth = 2; ctx.strokeStyle = "#E65F3E"; ctx.stroke();
      ctx.fillStyle = "#fff"; ctx.font = "600 12px IBM Plex Mono, monospace"; ctx.textAlign = "center"; ctx.fillText(String(i + 1), s.x, s.y + 4);
    });
  };
  useEffect(() => { const ctx = cv.current.getContext("2d"); ctx.clearRect(0, 0, W, H); }, []);
  const at = (e) => { const r = cv.current.getBoundingClientRect(); return { x: ((e.clientX - r.left) / r.width) * W, y: ((e.clientY - r.top) / r.height) * H, t: performance.now() }; };
  const start = (e) => { cv.current.setPointerCapture(e.pointerId); down.current = true; strokes.current.push([at(e)]); setRes(null); setHas(true); paint(); };
  const move = (e) => { if (!down.current) return; strokes.current[strokes.current.length - 1].push(at(e)); paint(); };
  const end = () => { if (!down.current) return; down.current = false; const r = analyse(strokes.current); setRes(r); paint(r.spots); };
  const clear = () => { strokes.current = []; setRes(null); setHas(false); paint(); };

  return (
    <div className="demo sig">
      <div className="sig-pad">
        <canvas ref={cv} width={W} height={H} onPointerDown={start} onPointerMove={move} onPointerUp={end} onPointerCancel={end} aria-label="Drawing area. Draw a signature with your mouse, finger or pen." />
        {!has && <p className="sig-hint">Draw a signature here</p>}
        <button className="mini" onClick={clear}>Clear</button>
      </div>
      <div className="sig-out" aria-live="polite">
        {!res && <p>Sign with your mouse, finger or pen. The five sharpest direction changes get numbered hotspots, the same idea DocuProof uses on a signature image.</p>}
        {res && (
          <dl className="meas">
            <div><dt>Pen lifts</dt><dd>{Math.max(0, res.strokes - 1)}</dd></div>
            <div><dt>Stroke length</dt><dd>{res.length} px</dd></div>
            <div><dt>Speed variation</dt><dd>{res.cv.toFixed(2)}</dd></div>
            <div><dt>Average turn</dt><dd>{res.turn}°</dd></div>
          </dl>
        )}
        <p className="mono sig-fine">Simple measurements from your own stroke, not a verdict. DocuProof scores six naturalness features and runs five artifact checks on an uploaded image.</p>
      </div>
    </div>
  );
}
