import Constellation from "../components/Constellation";
import { go } from "../hooks";
import { navigate } from "../router";

const exhibits = new Set(["groundzero", "docuproof", "silentsos", "hospital", "sampark"]);

export default function Hero() {
  const open = (id) => (exhibits.has(id) ? go(`x-${id}`) : navigate(`/work/${id}`));
  return (
    <section id="top" className="hx">
      <Constellation onOpen={open} />
      <div className="wrap hx-in">
        <div className="hx-text">
          <p className="mono hx-kick">Carol Pinto, Mangaluru. Computer Science and Data Science Engineering, expected 2027.</p>
          <h1>I build things that make <em>complexity</em> useful.</h1>
          <p className="hx-lede">Nine projects. Five of them are open for you to try below, running in your browser.</p>
          <p className="hx-cta">
            <button className="btn" onClick={() => go("x-groundzero")}>Step inside</button>
            <a className="txt" href="/Carol_Pinto_Resume.pdf" download>Download résumé</a>
          </p>
        </div>
        <p className="mono hx-legend"><span>Hover a project, click to open it.</span> <span>Solid line: shared technology. Dotted line: same kind of work.</span></p>
      </div>
    </section>
  );
}
