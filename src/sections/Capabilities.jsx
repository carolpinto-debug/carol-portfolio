import { useState } from "react";
import { Link } from "../components/Link";
import { skillGroups } from "../data/profile";
import { byId } from "../data/projects";

export default function Capabilities() {
  const [sel, setSel] = useState(null);
  const skill = skillGroups.flatMap((g) => g.skills).find((s) => s.name === sel);
  return (
    <section id="skills" className="sec light">
      <div className="wrap">
        <header className="sec-head">
          <h2>Skills</h2>
          <p>Select a skill to see which projects used it. The number is the project count.</p>
        </header>
        <div className="capmap">
          <div className="cap-groups">
            {skillGroups.map((g) => (
              <div className="cap-g" key={g.group}>
                <h3>{g.group}</h3>
                <ul>
                  {g.skills.map((s) => (
                    <li key={s.name}>
                      <button className={`chip${sel === s.name ? " on" : ""}`} aria-pressed={sel === s.name} onClick={() => setSel(sel === s.name ? null : s.name)}>
                        {s.name}{s.uses.length > 0 && <small>{s.uses.length}</small>}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <aside className="cap-panel" aria-live="polite">
            {!skill && <p className="cap-empty">Nothing selected yet.</p>}
            {skill && (
              <>
                <h3>{skill.name}</h3>
                {skill.uses.length === 0 ? (
                  <p>Listed on my resume. None of the projects on this site depend on it.</p>
                ) : (
                  <ul>
                    {skill.uses.map((id) => (
                      <li key={id}><Link href={`/work/${id}`}><span>{byId[id].name}</span><small>{byId[id].tagline}</small></Link></li>
                    ))}
                  </ul>
                )}
              </>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
