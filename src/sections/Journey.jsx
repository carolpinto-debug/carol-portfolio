import { useState } from "react";
import { timeline } from "../data/timeline";
import { Link } from "../components/Link";

const years = [2021, 2023, 2024, 2025, 2026, 2027];
const title = { 2021: "School years end", 2023: "The beginning", 2024: "Responsibility", 2025: "Systems and experimentation", 2026: "Recognition and product thinking", 2027: "The next chapter" };
const startYear = (w) => Number(w.match(/\d{4}/)[0]);

export default function Journey() {
  const [y, setY] = useState(2026);
  const items = timeline.filter((t) => startYear(t.when) === y);
  return (
    <section id="journey" className="sec">
      <div className="wrap">
        <header className="sec-head">
          <p className="mono sec-n">03 / Journey</p>
          <div>
            <h2>2021 to 2027</h2>
            <p>Pick a year to see what happened in it.</p>
          </div>
        </header>
        <div className="jr">
          <div className="jr-years" role="group" aria-label="Choose a year">
            {years.map((v) => (
              <button key={v} className={v === y ? "on" : ""} aria-pressed={v === y} onClick={() => setY(v)}>{v}</button>
            ))}
          </div>
          <div className="jr-panel" aria-live="polite">
            <h3>{title[y]}</h3>
            <ol>
              {items.map((t) => (
                <li key={t.when + t.title}>
                  <span className="mono">{t.when}</span>
                  <div>
                    <b>{t.title}</b>
                    {t.note && <p>{t.note}</p>}
                    {t.project && <Link href={`/work/${t.project}`} className="inline">Open the project</Link>}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
