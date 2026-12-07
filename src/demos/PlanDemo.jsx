import { useMemo, useState } from "react";

// Sample ratings for this demo only. They are not the app's data or its recommendation engine.
const places = [
  { n: "Panambur Beach", x: 118, y: 66, e: 1, c: 2, p: 0 },
  { n: "Tannirbhavi Beach", x: 104, y: 112, e: 0, c: 0, p: 0 },
  { n: "Kadri Manjunath Temple", x: 300, y: 104, e: 0, c: 1, p: 0 },
  { n: "Pilikula Nisargadhama", x: 410, y: 58, e: 2, c: 2, p: 1 },
  { n: "St Aloysius Chapel", x: 262, y: 196, e: 0, c: 1, p: 1 },
  { n: "Sultan Battery", x: 168, y: 226, e: 1, c: 0, p: 0 },
  { n: "Milagres Church", x: 300, y: 238, e: 0, c: 0, p: 0 },
  { n: "Mangaladevi Temple", x: 236, y: 290, e: 0, c: 1, p: 0 },
  { n: "Someshwara Beach", x: 150, y: 338, e: 1, c: 1, p: 0 },
];
const opts = {
  energy: ["Low", "Moderate", "High"],
  crowds: ["I'd rather avoid them", "A few is fine", "I love them"],
  budget: ["Free places only", "Tickets are fine"],
};

export default function PlanDemo() {
  const [energy, setEnergy] = useState(1);
  const [crowd, setCrowd] = useState(1);
  const [budget, setBudget] = useState(1);
  const plan = useMemo(() => {
    const scored = places.map((p) => {
      const why = [];
      let s = 10 - 3 * Math.abs(p.e - energy);
      if (p.e === energy) why.push("fits your energy");
      if (p.c > crowd) { s -= 3 * (p.c - crowd); why.push("busier than you like"); } else if (p.c <= crowd && crowd < 2) why.push("crowd level suits you");
      if (budget === 0 && p.p) { s -= 5; why.push("has a ticket"); }
      return { ...p, s, why };
    }).sort((a, b) => b.s - a.s).slice(0, 5);
    // order the route by nearest neighbour, starting from the best match
    const left = scored.slice(1); const route = [scored[0]];
    while (left.length) {
      const last = route[route.length - 1];
      left.sort((a, b) => Math.hypot(a.x - last.x, a.y - last.y) - Math.hypot(b.x - last.x, b.y - last.y));
      route.push(left.shift());
    }
    return route;
  }, [energy, crowd, budget]);
  const set = { energy: setEnergy, crowds: setCrowd, budget: setBudget };
  const val = { energy, crowds: crowd, budget };
  return (
    <div className="demo plan">
      <div className="plan-ctl">
        {Object.entries(opts).map(([k, list]) => (
          <fieldset key={k}>
            <legend>{k === "energy" ? "Your energy today" : k === "crowds" ? "How you feel about crowds" : "Budget"}</legend>
            <div className="seg">
              {list.map((l, i) => <button key={l} className={val[k] === i ? "on" : ""} aria-pressed={val[k] === i} onClick={() => set[k](i)}>{l}</button>)}
            </div>
          </fieldset>
        ))}
      </div>
      <div className="plan-body">
        <svg viewBox="0 0 520 380" role="img" aria-label="Sketch map of Mangaluru with the planned route">
          <path className="sea" d="M0 0 H70 C100 60 70 110 96 160 C118 210 96 250 120 300 C136 340 112 360 126 380 H0 Z" />
          <path className="river" d="M96 214 C170 210 230 190 330 168 S470 150 520 130" />
          {places.map((p) => <circle key={p.n} cx={p.x} cy={p.y} r="3.5" className="dot" />)}
          <polyline className="route" points={plan.map((p) => `${p.x},${p.y}`).join(" ")} pathLength="1" key={plan.map((p) => p.n).join()} />
          {plan.map((p, i) => (
            <g key={p.n} transform={`translate(${p.x} ${p.y})`} className="pin">
              <circle r="12" /><text y="4.5" textAnchor="middle">{i + 1}</text><text className="pl" x={p.x > 330 ? -18 : 18} y="4" textAnchor={p.x > 330 ? "end" : "start"}>{p.n}</text>
            </g>
          ))}
        </svg>
        <ol className="plan-list" aria-live="polite">
          {plan.map((p) => <li key={p.n}><b>{p.n}</b><span>{p.why.join(", ") || "closest match left"}</span></li>)}
        </ol>
      </div>
    </div>
  );
}
