import { byId } from "../data/projects";
import HeroOrb from "../components/HeroOrb";
import Kinetic from "../components/Kinetic";
import { Link } from "../components/Link";
import { go } from "../hooks";

const stats = [["9.19", "CGPA"], ["2×", "First-place projects"], ["2027", "Expected graduation"]];
const previews = ["groundzero", "docuproof", "hospital"];

export default function Hero() {
  return (
    <section id="top" className="hero dark">
      <HeroOrb />
      <div className="wrap hero-in">
        <p className="hero-top"><span className="dot" />Open to opportunities<span>Mangaluru, India</span></p>
        <Kinetic lines={["I turn", "curiosity into", "systems."]} />
        <p className="hero-lede">I'm Carol Pinto, a Computer Science and Data Science Engineering student at St Joseph Engineering College, Mangaluru. I build practical software, explore data and solve problems with technology.</p>
        <p className="hero-cta">
          <button className="btn" onClick={() => go("work")}>Explore my work</button>
          <a className="btn ghost" href="/Carol_Pinto_Resume.pdf" download>Download résumé</a>
        </p>
        <dl className="stats">
          {stats.map(([n, l]) => <div key={l}><dt>{l}</dt><dd>{n}</dd></div>)}
        </dl>
        <ul className="previews" aria-label="Project previews">
          {previews.map((id) => {
            const s = byId[id].shots[0];
            return (
              <li key={id}>
                <Link href={`/work/${id}`}>
                  <img src={s.src} width={s.w} height={s.h} alt="" loading="eager" decoding="async" />
                  <span>{byId[id].name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
