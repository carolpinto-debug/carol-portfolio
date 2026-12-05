import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Nav from "./components/Nav";
import Cursor from "./components/Cursor";
import Marquee from "./components/Marquee";
import Footer from "./components/Footer";
import CommandPalette from "./components/CommandPalette";
import Hero from "./sections/Hero";
import Featured from "./sections/Featured";
import Explore from "./sections/Explore";
import Recognition from "./sections/Recognition";
import About from "./sections/About";
import Capabilities from "./sections/Capabilities";
import Principles from "./sections/Principles";
import Contact from "./sections/Contact";
import CaseStudy from "./pages/CaseStudy";
import { byId, projects } from "./data/projects";
import { navigate, usePath } from "./router";
import { go } from "./hooks";
import "./index.css";

const HOME_TITLE = "Carol Pinto | Computer Science and Data Science Engineering";

export default function App() {
  const path = usePath();
  const m = path.match(/^\/work\/([\w-]+)\/?$/);
  const id = m && byId[m[1]] ? m[1] : null;
  const [palette, setPalette] = useState(false);
  const homeY = useRef(0);
  const pending = useRef(null);

  // remember where the visitor was on the home page
  useEffect(() => {
    if (id) return;
    const on = () => { homeY.current = window.scrollY; };
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [id]);

  useLayoutEffect(() => {
    if (id) { window.scrollTo(0, 0); return; }
    const t = pending.current;
    pending.current = null;
    if (t) requestAnimationFrame(() => go(t));
    else window.scrollTo(0, homeY.current);
  }, [id]);

  useEffect(() => {
    document.title = id ? `${byId[id].name} | Carol Pinto` : HOME_TITLE;
  }, [id]);

  useEffect(() => {
    const key = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setPalette((v) => !v); }
      if (id && !palette && !/INPUT|TEXTAREA/.test(document.activeElement?.tagName)) {
        const at = projects.findIndex((x) => x.id === id);
        if (e.key === "ArrowRight") navigate(`/work/${projects[(at + 1) % projects.length].id}`);
        if (e.key === "ArrowLeft") navigate(`/work/${projects[(at + projects.length - 1) % projects.length].id}`);
        if (e.key === "Escape") navigate("/");
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [id, palette]);

  const goHome = useCallback(() => { pending.current = null; }, []);
  const jump = useCallback((to) => {
    if (id) { pending.current = to; navigate("/"); } else go(to);
  }, [id]);
  const openProject = useCallback((pid) => navigate(`/work/${pid}`), []);

  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Cursor />
      <Nav jump={jump} onPalette={() => setPalette(true)} goHome={goHome} />
      <main id="main">
        {id ? (
          <CaseStudy id={id} onBack={goHome} key={id} />
        ) : (
          <>
            <Hero />
            <Marquee />
            <Featured />
            <Explore />
            <Recognition />
            <About />
            <Capabilities />
            <Principles />
            <Contact />
          </>
        )}
      </main>
      <Footer />
      <CommandPalette open={palette} onClose={() => setPalette(false)} onOpenProject={openProject} jump={jump} />
    </>
  );
}
