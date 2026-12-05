import { useRef } from "react";
import { isFinePointer } from "../hooks";

// Headline whose letters get heavier near the pointer. The text stays one real heading for screen readers and crawlers.
export default function Kinetic({ lines }) {
  const root = useRef(null);
  const move = (e) => {
    if (!isFinePointer()) return;
    root.current.querySelectorAll("span[data-c]").forEach((s) => {
      const b = s.getBoundingClientRect();
      const d = Math.hypot(e.clientX - (b.left + b.width / 2), e.clientY - (b.top + b.height / 2));
      s.style.fontWeight = Math.round(400 + Math.max(0, 1 - d / 220) * 300);
    });
  };
  const reset = () => root.current.querySelectorAll("span[data-c]").forEach((s) => { s.style.fontWeight = ""; });
  return (
    <h1 ref={root} className="kin" onPointerMove={move} onPointerLeave={reset}>
      {lines.map((l) => (
        <span className="kin-l" key={l}>
          {[...l].map((c, i) => (c === " " ? " " : <span data-c key={i} aria-hidden="true">{c}</span>))}
          <span className="sr">{l} </span>
        </span>
      ))}
    </h1>
  );
}
