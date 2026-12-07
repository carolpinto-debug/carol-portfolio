import { useState } from "react";
import { skillGroups } from "../data/profile";
import { projects } from "../data/projects";
import { Link } from "../components/Link";

const names = { "Backend and data": ["Build", "Application, backend and databases"], "Front end": ["Interface", "Front end and product"], Analysis: ["Analyse", "Data and image processing"], "Systems and tools": ["Connect", "Systems and tools"] };

export default function Toolkit() {
  const [sel, setSel] = useState(null);
  const skill = skillGroups.flatMap((g) => g.skills).find((s) => s.name === sel);
  const lit = skill ? skill.uses : [];
  return (
    <section id="skills" className="sec">
      <div className="wrap">
        <header className="sec-head">
          <p className="mono sec-n">05 / Toolkit</p>
          <div>
            <h2>My working toolkit</h2>
            <p>Select a technology and the projects that used it light up below.</p>
          </div>
        </header>
        <div className="kit">
          {skillGroups.map((g) => (
            <div className="kit-g" key={g.group}>
              <p className="mono">{names[g.group][1]}</p>
              <h3>{names[g.group][0]}</h3>
              <ul>
                {g.skills.map((s) => (
                  <li key={s.name}>
                    <button className={sel === s.name ? "on" : ""} aria-pressed={sel === s.name} onClick={() => setSel(sel === s.name ? null : s.name)}>{s.name}</button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="kit-out" aria-live="polite">
          <p className="kit-msg">
            {!skill && "Nothing selected yet."}
            {skill && skill.uses.length > 0 && `${skill.name} was used in ${skill.uses.length} ${skill.uses.length === 1 ? "project" : "projects"}.`}
            {skill && skill.uses.length === 0 && `${skill.name} is on my résumé. None of the projects on this site depend on it.`}
          </p>
          <ul className="kit-proj">
            {projects.map((p) => (
              <li key={p.id} className={lit.includes(p.id) ? "lit" : skill ? "dim" : ""}>
                <Link href={`/work/${p.id}`}>{p.name}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
