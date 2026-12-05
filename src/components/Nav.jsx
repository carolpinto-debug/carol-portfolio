import { useEffect, useState } from "react";
import { sections } from "../data/sections";
import { Link } from "./Link";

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
        <Link href="/" className="logo" onGo={() => { setOpen(false); goHome(); }} aria-label="Carol Pinto, home">CP</Link>
        <span className="nav-mid">Portfolio 2026 / 27</span>
        <div className="nav-r">
          <button className="nav-s" onClick={onPalette}>Search <kbd>Ctrl K</kbd></button>
          <a className="nav-cv" href="/Carol_Pinto_Resume.pdf" download>Résumé</a>
          <button className="menu-b" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? "Close ×" : "Menu +"}</button>
        </div>
      </header>
      <nav id="menu" className={`menu${open ? " open" : ""}`} aria-label="Primary" hidden={!open}>
        <ul>
          {sections.map(([id, label]) => (
            <li key={id}><a href={`/#${id}`} onClick={(e) => { e.preventDefault(); to(id); }}>{label}</a></li>
          ))}
        </ul>
      </nav>
    </>
  );
}
