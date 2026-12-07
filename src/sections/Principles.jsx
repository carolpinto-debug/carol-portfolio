import { Link } from "../components/Link";
import { principles } from "../data/profile";
import { byId } from "../data/projects";

export default function Principles() {
  return (
    <section id="principles" className="sec tint">
      <div className="wrap">
        <header className="sec-head">
          <p className="mono sec-n">06 / How I build</p>
          <div>
            <h2>How I think. How I build.</h2>
            <p>Six habits, each tied to a project where I applied it.</p>
          </div>
        </header>
        <ol className="prin">
          {principles.map((x, i) => {
            const s = byId[x.project].shots[0];
            return (
              <li key={x.title}>
                <span className="pn">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <p className="mono">{x.title}</p>
                  <h3>{x.statement}</h3>
                  <p>{x.proof}</p>
                  <Link href={`/work/${x.project}`} className="go">{byId[x.project].name}</Link>
                </div>
                {s && <img src={s.src} width={s.w} height={s.h} alt="" loading="lazy" />}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
