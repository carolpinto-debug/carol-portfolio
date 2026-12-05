import { Link } from "../components/Link";
import { tiers, roles, certificates } from "../data/profile";

const wins = [
  { head: "First place", event: "Project Based Learning Day 2026", work: "DocuProof", p: "docuproof", note: "April 2026" },
  { head: "First place", event: "NOESIS Ideathon 2026", work: "SAMPARK AI", p: "sampark", note: "August 2026" },
  { head: "Special Recognition Grant Award", event: "FKCCI Inno-MANTHAN 2026, top 2 in the Private University category", work: "SAMPARK AI", p: "sampark", note: "September 2026, Vidhana Soudha, Bengaluru" },
];

export default function Recognition() {
  const second = tiers.find((t) => t.tier === "Second place").items[0];
  return (
    <section id="recognition" className="sec light">
      <div className="wrap">
        <header className="sec-head">
          <h2>Recognition and leadership</h2>
          <p>Competition results with the project each one belongs to, then the roles I hold.</p>
        </header>
        <ol className="awards">
          {wins.map((w) => (
            <li key={w.head + w.event}>
              <h3>{w.head}</h3>
              <p>{w.event}</p>
              <p className="meta">{w.note}</p>
              <Link href={`/work/${w.p}`} className="go">{w.work}</Link>
            </li>
          ))}
          <li>
            <h3>Second place</h3>
            <p>{second.event}</p>
            <p className="meta">{second.note}</p>
            <Link href={`/work/${second.project}`} className="go">{second.work}</Link>
          </li>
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
