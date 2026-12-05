// A simple numbered process: each step follows from the last.
export default function Flow({ steps }) {
  return (
    <ol className="flow">
      {steps.map((s) => (
        <li key={s.t}>
          <b>{s.t}</b>
          <span>{s.s}</span>
        </li>
      ))}
    </ol>
  );
}
