import { Link } from "./Link";
import Visual from "./Visual";
import { interests } from "../data/projects";

const label = Object.fromEntries(interests.map((i) => [i.id, i.label]));

export default function ProjectCard({ p }) {
  return (
    <article className="card">
      <Link href={`/work/${p.id}`} className="card-img" tabIndex={-1} aria-hidden="true" data-cursor="Open"><Visual p={p} bare /></Link>
      <div className="card-body">
        <p className="meta"><span>{p.no}</span>{p.maturity}</p>
        <h3><Link href={`/work/${p.id}`} data-cursor="Open">{p.name}</Link></h3>
        <p>{p.tagline}</p>
        <ul className="tags">
          {p.cats.slice(0, 2).map((c) => <li key={c} className="tag cat">{label[c]}</li>)}
          {p.stack.slice(0, 3).map((t) => <li key={t} className="tag">{t}</li>)}
        </ul>
      </div>
    </article>
  );
}
