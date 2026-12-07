import { useEffect, useRef, useState } from "react";

// A walk-through of the flow, not the app. Contacts are examples.
const steps = [
  ["Alert sent", "Your alert type is recorded."],
  ["Location shared", "Live location updates start."],
  ["Contacts notified", "Example contacts: a parent and a friend."],
  ["First-aid steps open", "Guidance is cached on the phone."],
];

export default function SosDemo() {
  const [phase, setPhase] = useState(0);
  const [kind, setKind] = useState("Medical");
  const [msg, setMsg] = useState("");
  const timers = useRef([]);
  const clear = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  useEffect(() => clear, []);
  const tap = () => {
    clear(); setMsg(""); setPhase(1);
    [2, 3, 4].forEach((n, i) => timers.current.push(setTimeout(() => setPhase(n), 800 * (i + 1))));
  };
  const cancel = () => { clear(); setPhase(0); setMsg("Alert cancelled."); };
  return (
    <div className="demo sos">
      <div className="phone">
        <div className="seg two" role="group" aria-label="Alert type">
          {["Medical", "Safety"].map((k) => <button key={k} className={kind === k ? "on" : ""} aria-pressed={kind === k} onClick={() => setKind(k)} disabled={phase > 0}>{k}</button>)}
        </div>
        <button className={`sosbtn${phase ? " live" : ""}`} onClick={tap} disabled={phase > 0} aria-label={`Send a ${kind} alert`}>
          <span>SOS</span>
          {phase > 0 && <i /> }{phase > 0 && <i className="b" />}
        </button>
        <p className="sos-s" aria-live="polite">{phase === 0 ? (msg || "Tap once. No talking needed.") : `${kind} alert is active`}</p>
        {phase > 0 && <button className="mini" onClick={cancel}>Cancel alert</button>}
      </div>
      <ol className="sos-steps">
        {steps.map(([t, d], i) => (
          <li key={t} className={phase > i ? "on" : ""}><b>{t}</b><span>{d}</span></li>
        ))}
      </ol>
    </div>
  );
}
