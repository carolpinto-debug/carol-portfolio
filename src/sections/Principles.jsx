import { Link } from "../components/Link";
import { principles } from "../data/profile";
import { byId } from "../data/projects";

export default function Principles() {
  return (
    <section id="principles" className="sec dark">
      <div className="wrap">
        <header className="sec-head">
          <h2>How I build</h2>
          <p>Six habits, each tied to a project where I applied it.</p>
        </header>
        <ul className="prin">
          {principles.map((x) => (
            <li key={x.title}>
              <h3>{x.title}</h3>
              <p className="prin-s">{x.statement}</p>
              <p>{x.proof}</p>
              <Link href={`/work/${x.project}`} className="go">{byId[x.project].name}</Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
