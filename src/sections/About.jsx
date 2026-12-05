import { useState } from "react";
import { timeline } from "../data/timeline";
import { Link } from "../components/Link";

const types = [["all", "All"], ["education", "Education"], ["project", "Projects"], ["award", "Awards"], ["role", "Roles"]];
const facts = [
  "Computer Science with Data Science Engineering.",
  "St Joseph Engineering College, Mangaluru.",
  "Expected graduation: 2027.",
  "Current CGPA: 9.19.",
  "Interests in backend engineering, data, image processing and product development.",
];

export default function About() {
  const [f, setF] = useState("all");
  const items = timeline.filter((t) => f === "all" || t.type === f);
  return (
    <section id="about" className="sec dark">
      <div className="wrap">
        <header className="sec-head">
          <h2>About</h2>
        </header>
        <div className="about-top">
          <blockquote className="about-quote">I like understanding how things work, finding where they can work better, and building something useful out of that.</blockquote>
          <ul className="about-facts">
            {facts.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>

        <h3 className="tl-title">Timeline</h3>
        <div className="chips" role="group" aria-label="Filter the timeline">
          {types.map(([k, l]) => <button key={k} className={f === k ? "on" : ""} aria-pressed={f === k} onClick={() => setF(k)}>{l}</button>)}
        </div>
        <ol className="tl">
          {items.map((t) => (
            <li key={t.when + t.title}>
              <span className="tl-when">{t.when}</span>
              <div>
                <span className="meta">{types.find((x) => x[0] === t.type)[1]}</span>
                <h4>{t.title}</h4>
                {t.note && <p>{t.note}</p>}
                {t.project && <Link href={`/work/${t.project}`} className="inline">Open the project</Link>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
