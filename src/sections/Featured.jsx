import { Link } from "../components/Link";
import Visual from "../components/Visual";
import { byId, featured, interests } from "../data/projects";

const label = Object.fromEntries(interests.map((i) => [i.id, i.label]));

export default function Featured() {
  return (
    <section id="work" className="sec light">
      <div className="wrap">
        <header className="sec-head">
          <h2>Selected work</h2>
          <p>Three projects to start with. Each opens into a case study with the problem, the design, the stack and the result.</p>
        </header>
        <div className="feats">
          {featured.map((id) => {
            const p = byId[id];
            return (
              <article key={id} className="feat">
                <Link href={`/work/${id}`} className="feat-img" aria-label={`Open the ${p.name} case study`} data-cursor="Open"><Visual p={p} bare /></Link>
                <div className="feat-body">
                  <p className="meta"><span>Featured {String(featured.indexOf(id) + 1).padStart(2, "0")}</span>{p.maturity}</p>
                  <h3><Link href={`/work/${id}`}>{p.name}</Link></h3>
                  <p className="feat-line">{p.tagline}</p>
                  <p>{p.problem}</p>
                  <ul className="tags">
                    {p.cats.map((c) => <li key={c} className="tag cat">{label[c]}</li>)}
                    {p.stack.slice(0, 4).map((t) => <li key={t} className="tag">{t}</li>)}
                  </ul>
                  <Link href={`/work/${id}`} className="go">Read the case study</Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
