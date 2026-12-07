import { useInView } from "../hooks";

// A numbered pipeline. It is a real sequence, so the numbers carry meaning. The line draws in once.
export default function Flow({ steps }) {
  const ref = useInView(0.3);
  return (
    <ol className="flow" ref={ref}>
      {steps.map((s, i) => (
        <li key={s.t} style={{ "--i": i }}>
          <span className="fn">{String(i + 1).padStart(2, "0")}</span>
          <b>{s.t}</b>
          <span>{s.s}</span>
        </li>
      ))}
    </ol>
  );
}
