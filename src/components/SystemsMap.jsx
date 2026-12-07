import { useState } from "react";
import { byId } from "../data/projects";
import { chapter } from "../data/atlas";
import { navigate } from "../router";

// The signature visual: four real projects around one idea. Hover, focus or tap a node to preview it.
const nodes = [
  { id: "groundzero", x: 110, y: 96, motif: "route" },
  { id: "docuproof", x: 530, y: 96, motif: "stroke" },
  { id: "silentsos", x: 110, y: 384, motif: "rings" },
  { id: "hospital", x: 530, y: 384, motif: "net" },
];
const C = { x: 320, y: 240 };

function Motif({ kind }) {
  if (kind === "route") return (
    <g className="mo">
      <path d="M-58 14 C-36 -30 -8 30 18 -8 S48 -22 58 -10" />
      <circle className="pin" cx="-58" cy="14" r="4" /><circle className="pin" cx="58" cy="-10" r="4" />
    </g>
  );
  if (kind === "stroke") return (
    <g className="mo"><path d="M-60 12 C-50 -26 -40 24 -30 -6 C-22 -28 -12 22 -2 2 C8 -18 18 16 30 4 S50 -8 60 -20" /></g>
  );
  if (kind === "rings") return (
    <g className="mo"><circle cx="0" cy="-4" r="10" /><circle cx="0" cy="-4" r="22" /><circle cx="0" cy="-4" r="34" opacity=".5" /><circle className="pin" cx="0" cy="-4" r="4" /></g>
  );
  return (
    <g className="mo">
      <path d="M-50 12 L-16 -16 L18 14 L52 -12 M-16 -16 L0 -34 L18 14" />
      {[[-50, 12], [-16, -16], [18, 14], [52, -12], [0, -34]].map(([x, y]) => <circle key={x + "" + y} className="pin" cx={x} cy={y} r="4" />)}
    </g>
  );
}

export default function SystemsMap() {
  const [active, setActive] = useState("groundzero");
  const p = byId[active];
  const shot = p.shots[0];
  const open = (id) => navigate(`/work/${id}`);
  return (
    <div className="smap">
      <svg viewBox="0 0 640 480" role="group" aria-label="Four projects connected to the idea of building systems">
        {nodes.map((n, i) => (
          <line key={n.id} className={`ln${active === n.id ? " on" : ""}`} style={{ "--d": `${i * 120}ms` }} x1={C.x} y1={C.y} x2={n.x} y2={n.y} pathLength="1" />
        ))}
        <g className="core">
          <circle cx={C.x} cy={C.y} r="64" />
          <text x={C.x} y={C.y - 4} textAnchor="middle">Building</text>
          <text x={C.x} y={C.y + 18} textAnchor="middle">systems</text>
        </g>
        {nodes.map((n, i) => (
          <g
            key={n.id}
            className={`nd${active === n.id ? " on" : ""}`}
            style={{ "--d": `${300 + i * 120}ms` }}
            transform={`translate(${n.x} ${n.y})`}
            tabIndex={0}
            role="link"
            aria-label={`${byId[n.id].name}. ${byId[n.id].tagline} Open the case study.`}
            onPointerEnter={(e) => e.pointerType === "mouse" && setActive(n.id)}
            onFocus={() => setActive(n.id)}
            onClick={() => (active === n.id ? open(n.id) : setActive(n.id))}
            onKeyDown={(e) => e.key === "Enter" && open(n.id)}
          >
            <rect x="-84" y="-56" width="168" height="112" rx="6" />
            <Motif kind={n.motif} />
            <text x="0" y="44" textAnchor="middle">{n.id === "hospital" ? "Hospital IoT" : byId[n.id].name}</text>
          </g>
        ))}
      </svg>
      <a className="sprev" href={`/work/${active}`} onClick={(e) => { e.preventDefault(); open(active); }}>
        {shot && <img src={shot.src} width={shot.w} height={shot.h} alt="" />}
        <span>
          <small>{chapter[active][0]} / {chapter[active][1]}</small>
          <b>{p.name}</b>
          <em>{p.tagline}</em>
          <i>Open the case study</i>
        </span>
      </a>
    </div>
  );
}
