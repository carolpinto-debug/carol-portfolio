import { useState } from "react";
import { Link } from "./Link";
import Visual from "./Visual";
import { byId } from "../data/projects";
import { chapter, accent, awardFor } from "../data/atlas";

// One project, one room. The demo is a small working model of the idea. It is labelled as such.
export default function Exhibit({ id, note, children }) {
  const p = byId[id];
  const [view, setView] = useState("demo");
  const aw = awardFor(id);
  return (
    <section id={`x-${id}`} className="xh" style={{ "--ac": accent[id] }}>
      <div className="wrap xh-grid">
        <div className="xh-txt">
          <p className="mono"><span className="chip-n">{chapter[id][0]} / {chapter[id][1]}</span>{p.maturity}</p>
          <h2>{p.name}</h2>
          <p className="xh-tag">{p.tagline}</p>
          <p>{p.problem}</p>
          {aw && <p className="xh-aw">{aw}</p>}
          <p className="mono xh-note">{note}</p>
          <Link href={`/work/${id}`} className="go">Read the case study</Link>
        </div>
        <div className="xh-stage">
          <div className="xh-tabs" role="group" aria-label="Choose a view">
            <button className={view === "demo" ? "on" : ""} aria-pressed={view === "demo"} onClick={() => setView("demo")}>Try it</button>
            {p.shots.length > 0 && <button className={view === "shot" ? "on" : ""} aria-pressed={view === "shot"} onClick={() => setView("shot")}>{p.source === "none" ? "Concept mockup" : "The real project"}</button>}
          </div>
          {view === "demo" ? children : <Visual p={p} />}
        </div>
      </div>
    </section>
  );
}
