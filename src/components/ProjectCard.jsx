import { Link } from "./Link";
import Visual from "./Visual";
import { chapter, accent } from "../data/atlas";

export default function ProjectCard({ p }) {
  return (
    <article className="card" style={{ "--ac": accent[p.id] }}>
      <Link href={`/work/${p.id}`} className="card-img" tabIndex={-1} aria-hidden="true"><Visual p={p} bare /></Link>
      <div className="card-body">
        <p className="mono"><span className="chip-n">{chapter[p.id][0]} / {chapter[p.id][1]}</span></p>
        <h3><Link href={`/work/${p.id}`}>{p.name}</Link></h3>
        <p>{p.tagline}</p>
        <p className="mono card-stack">{p.stack.slice(0, 4).join("  /  ")}</p>
        <p className="card-mat">{p.maturity}</p>
      </div>
    </article>
  );
}
