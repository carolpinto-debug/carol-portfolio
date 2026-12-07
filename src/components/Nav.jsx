import { useEffect, useState } from "react";
import { sections } from "../data/sections";
import { Link } from "./Link";

const top = ["work", "journey", "skills", "contact"];

export default function Nav({ jump, onPalette, goHome }) {
  const [open, setOpen] = useState(false);
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => setP(Math.min(1, scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)));
    addEventListener("scroll", on, { passive: true }); on();
    return () => removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    const k = (e) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", k); return () => removeEventListener("keydown", k);
  }, []);
  const to = (id) => { setOpen(false); jump(id); };
  return (
    <>
      <div className="prog" style={{ transform: `scaleX(${p})` }} aria-hidden="true" />
      <header className="nav">
        <Link href="/" className="logo" onGo={() => { setOpen(false); goHome(); }} aria-label="Carol Pinto, home">
          <b>Carol Pinto</b><span className="mono">Systems atlas, vol. 01</span>
        </Link>
        <nav className="nav-links" aria-label="Quick links">
          {sections.filter(([id]) => top.includes(id)).map(([id, label]) => (
            <a key={id} href={`/#${id}`} onClick={(e) => { e.preventDefault(); to(id); }}>{label}</a>
          ))}
        </nav>
        <div className="nav-r">
          <button className="nav-s" onClick={onPalette} aria-label="Search">Search <kbd>Ctrl K</kbd></button>
          <a className="nav-cv" href="/Carol_Pinto_Resume.pdf" download>Résumé</a>
          <button className="menu-b" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? "Close" : "Index"}</button>
        </div>
      </header>
      <nav id="menu" className={`menu${open ? " open" : ""}`} aria-label="Contents" hidden={!open}>
        <ol>
          {sections.map(([id, label], i) => (
            <li key={id}><a href={`/#${id}`} onClick={(e) => { e.preventDefault(); to(id); }}><span className="mono">{String(i + 1).padStart(2, "0")}</span>{label}</a></li>
          ))}
        </ol>
      </nav>
    </>
  );
}
