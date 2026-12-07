import { useState } from "react";

// A concept demo. The thresholds are examples for this page, not product settings.
const START = 360, END = 1320;
const stages = [
  [300, "Third contact is called", 3],
  [240, "Second contact is called", 2],
  [180, "First contact is called", 1],
  [120, "The companion asks out loud if all is well", 0],
];
const fmt = (m) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

export default function SilenceDemo() {
  const [time, setTime] = useState(600);
  const [replies, setReplies] = useState([450, 545]);
  const past = replies.filter((r) => r <= time);
  const last = past.length ? Math.max(...past) : START;
  const silent = time - last;
  const stage = stages.find(([t]) => silent >= t);
  const score = Math.min(100, Math.round((silent / 360) * 100));
  const called = stage ? stage[2] : -1;
  return (
    <div className="demo sil">
      <div className="sil-clock">
        <b>{fmt(time)}</b>
        <span>{silent < 1 ? "She just spoke" : `${Math.floor(silent / 60)} h ${silent % 60} min since she last spoke`}</span>
      </div>
      <div className="sil-track">
        <input type="range" min={START} max={END} step={5} value={time} onChange={(e) => setTime(Number(e.target.value))} aria-label="Time of day" />
        <div className="sil-ticks" aria-hidden="true">{replies.map((r) => <i key={r} style={{ left: `${((r - START) / (END - START)) * 100}%` }} />)}</div>
        <div className="sil-ends"><span>06:00</span><span>22:00</span></div>
      </div>
      <div className="sil-score">
        <div className="bar"><i style={{ width: `${score}%` }} /></div>
        <p><b>Silence score {score}</b>. {stage ? stage[1] + "." : "Quiet is normal for this long."}</p>
      </div>
      <ol className="cascade" aria-label="Who is called, in order">
        {["Family member 1", "Family member 2", "Family member 3"].map((n, i) => <li key={n} className={called >= i + 1 ? "on" : ""}>{i + 1}. {n}</li>)}
      </ol>
      <p className="sil-btns">
        <button className="mini" onClick={() => setReplies((r) => (r.includes(time) ? r : [...r, time]))}>She speaks at {fmt(time)}</button>
        <button className="mini" onClick={() => setReplies([450, 545])}>Reset day</button>
      </p>
      <p className="mono sig-fine">Drag the clock, then add a reply to reset the silence. Thresholds (2, 3, 4 and 5 hours) are examples for this demo. The ticks are replies.</p>
    </div>
  );
}
