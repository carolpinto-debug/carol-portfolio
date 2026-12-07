import { Link } from "../components/Link";
import { tiers, roles, certificates } from "../data/profile";

const wins = [
  { n: "01", head: "First place", event: "Project Based Learning Day 2026", work: "DocuProof", p: "docuproof", note: "April 2026" },
  { n: "01", head: "First place", event: "NOESIS Ideathon 2026", work: "SAMPARK AI", p: "sampark", note: "August 2026" },
  { n: "FKCCI", head: "Special Recognition Grant Award", event: "Inno-MANTHAN 2026, top 2 in the Private University category", work: "SAMPARK AI", p: "sampark", note: "September 2026, Vidhana Soudha, Bengaluru" },
];

export default function Recognition() {
  const second = tiers.find((t) => t.tier === "Second place").items[0];
  const all = [...wins, { n: "02", head: "Second place", event: second.event, work: second.work, p: second.project, note: second.note.split(".")[0] }];
  return (
    <section id="recognition" className="sec ink">
      <div className="wrap">
        <header className="sec-head">
          <p className="mono sec-n">04 / Recognition</p>
          <div>
            <h2>Recognition and leadership</h2>
            <p>Competition results with the project each one belongs to, then the roles I hold.</p>
          </div>
        </header>
        <ol className="awards">
          {all.map((w) => (
            <li key={w.head + w.event}>
              <span className="aw-n">{w.n}</span>
              <h3>{w.head}</h3>
              <p>{w.event}</p>
              <p className="mono">{w.note}</p>
              <Link href={`/work/${w.p}`} className="go">{w.work}</Link>
            </li>
          ))}
        </ol>
        <div className="two">
          <div>
            <h3>Leadership</h3>
            <ul className="plain">
              {roles.map((r) => <li key={r.title}><b>{r.title}</b><span>{r.org}</span><small>{r.when}</small></li>)}
            </ul>
          </div>
          <div>
            <h3>Certifications</h3>
            <ul className="plain">
              {certificates.map((c) => <li key={c.name}><b>{c.name}</b><span>{c.by}</span></li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
