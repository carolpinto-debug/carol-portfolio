import { useEffect, useRef, useState } from "react";

// A small model of the idea, written for this page. It is not the project's simulator.
const W = 640, H = 340;
const hub = { x: 300, y: 170 }, server = { x: 560, y: 170 }, bad = { x: 300, y: 310 };
const devs = [{ n: "ICU monitor", x: 70, y: 60 }, { n: "OR camera", x: 70, y: 170 }, { n: "Ward sensor", x: 70, y: 280 }];
const CAP = 10, RATE = 12;

export default function NetworkDemo() {
  const cv = useRef(null);
  const [mode, setMode] = useState({ congest: false, dos: false, failed: [false, false, false] });
  const [m, setM] = useState({ sent: 0, lost: 0, ok: 0, lat: 0 });
  const modeRef = useRef(mode);
  const sim = useRef({ pk: [], q: [], t: 0, sent: 0, lost: 0, ok: 0, latSum: 0, emit: [0, 0.2, 0.4], atk: 0, svc: 0, marks: [] });
  useEffect(() => { modeRef.current = mode; }, [mode]);

  useEffect(() => {
    const ctx = cv.current.getContext("2d");
    const s = sim.current;
    let raf = 0, last = performance.now();
    const lerp = (a, b, k) => ({ x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k });
    const frame = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now; s.t += dt;
      const md = modeRef.current;
      devs.forEach((d, i) => {
        if (md.failed[i]) return;
        s.emit[i] -= dt;
        if (s.emit[i] <= 0) {
          s.emit[i] = 0.45 + Math.random() * 0.2; s.sent++;
          if (md.congest && Math.random() < 0.15) { s.lost++; s.marks.push({ x: d.x + 40, y: d.y, t: s.t }); }
          else s.pk.push({ from: d, to: hub, p: 0, dur: md.congest ? 1.3 : 0.6, born: s.t, kind: "ok" });
        }
      });
      if (md.dos) {
        s.atk -= dt;
        while (s.atk <= 0) { s.atk += 1 / 30; s.pk.push({ from: bad, to: hub, p: 0, dur: 0.5, born: s.t, kind: "bad" }); }
      }
      s.svc += dt;
      while (s.svc >= 1 / RATE) { s.svc -= 1 / RATE; const q = s.q.shift(); if (q && q.kind === "ok") s.pk.push({ from: hub, to: server, p: 0, dur: 0.5, born: q.born, kind: "ok", out: true }); }
      s.pk.forEach((p) => { p.p += dt / p.dur; });
      s.pk = s.pk.filter((p) => {
        if (p.p < 1) return true;
        if (p.out) { s.ok++; s.latSum += s.t - p.born; return false; }
        if (s.q.length >= CAP) { if (p.kind === "ok") { s.lost++; s.marks.push({ x: hub.x, y: hub.y, t: s.t }); } } else s.q.push(p);
        return false;
      });
      s.marks = s.marks.filter((k) => s.t - k.t < 0.6);

      ctx.clearRect(0, 0, W, H);
      ctx.lineWidth = 2;
      [...devs.map((d) => [d, hub]), [hub, server], [bad, hub]].forEach(([a, b], i) => {
        if (i === 4 && !md.dos) return;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.strokeStyle = md.congest && i < 3 ? "#E65F3E" : "rgba(241,239,231,.35)"; ctx.setLineDash(i === 4 ? [4, 5] : []); ctx.stroke(); ctx.setLineDash([]);
      });
      s.pk.forEach((p) => { const c = lerp(p.from, p.to, Math.min(1, p.p)); ctx.beginPath(); ctx.arc(c.x, c.y, p.kind === "bad" ? 3 : 4.5, 0, 6.3); ctx.fillStyle = p.kind === "bad" ? "#ff5a4f" : "#9fb4ff"; ctx.fill(); });
      s.marks.forEach((k) => { const a = 1 - (s.t - k.t) / 0.6; ctx.strokeStyle = `rgba(255,90,79,${a})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(k.x - 7, k.y - 7); ctx.lineTo(k.x + 7, k.y + 7); ctx.moveTo(k.x + 7, k.y - 7); ctx.lineTo(k.x - 7, k.y + 7); ctx.stroke(); });
      ctx.font = "600 13px Space Grotesk Variable, sans-serif"; ctx.textAlign = "center";
      devs.forEach((d, i) => { ctx.fillStyle = md.failed[i] ? "#555" : "#F1EFE7"; ctx.fillRect(d.x - 38, d.y - 14, 76, 28); ctx.fillStyle = "#171A1C"; ctx.font = "600 11px IBM Plex Mono, monospace"; ctx.fillText(d.n, d.x, d.y + 4); });
      ctx.fillStyle = "#4059B8"; ctx.fillRect(hub.x - 30, hub.y - 16, 60, 32); ctx.fillStyle = "#fff"; ctx.fillText("Switch", hub.x, hub.y + 4);
      ctx.fillStyle = "#F1EFE7"; ctx.fillRect(server.x - 34, server.y - 16, 68, 32); ctx.fillStyle = "#171A1C"; ctx.fillText("Server", server.x, server.y + 4);
      if (md.dos) { ctx.fillStyle = "#ff5a4f"; ctx.fillRect(bad.x - 36, bad.y - 14, 72, 28); ctx.fillStyle = "#171A1C"; ctx.fillText("Attacker", bad.x, bad.y + 4); }
      ctx.fillStyle = "rgba(241,239,231,.7)"; ctx.fillText(`queue ${s.q.length}/${CAP}`, hub.x, hub.y - 26);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    const id = setInterval(() => setM({ sent: s.sent, lost: s.lost, ok: s.ok, lat: s.ok ? Math.round((s.latSum / s.ok) * 1000) : 0 }), 400);
    return () => { cancelAnimationFrame(raf); clearInterval(id); };
  }, []);

  const toggle = (k) => setMode((v) => ({ ...v, [k]: !v[k] }));
  const fail = (i) => setMode((v) => ({ ...v, failed: v.failed.map((f, j) => (j === i ? !f : f)) }));
  const reset = () => { const s = sim.current; s.sent = s.lost = s.ok = s.latSum = 0; s.q = []; s.pk = []; setMode({ congest: false, dos: false, failed: [false, false, false] }); };
  const loss = m.sent ? Math.round((m.lost / m.sent) * 100) : 0;
  return (
    <div className="demo net">
      <canvas ref={cv} width={W} height={H} role="img" aria-label="Animated model of three hospital devices sending packets through a switch to a server" />
      <div className="net-ctl">
        <button className={mode.congest ? "on" : ""} aria-pressed={mode.congest} onClick={() => toggle("congest")}>Congest the network</button>
        <button className={mode.dos ? "on" : ""} aria-pressed={mode.dos} onClick={() => toggle("dos")}>Launch a DoS flood</button>
        {devs.map((d, i) => <button key={d.n} className={mode.failed[i] ? "on" : ""} aria-pressed={mode.failed[i]} onClick={() => fail(i)}>Fail {d.n}</button>)}
        <button className="mini" onClick={reset}>Reset</button>
      </div>
      <dl className="meas net-m" aria-live="off">
        <div><dt>Packets sent</dt><dd>{m.sent}</dd></div>
        <div><dt>Lost</dt><dd>{m.lost} ({loss}%)</dd></div>
        <div><dt>Average delay</dt><dd>{m.lat} ms</dd></div>
      </dl>
    </div>
  );
}
