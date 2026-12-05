import { useState } from "react";
import ProjectCard from "../components/ProjectCard";
import { projects, interests } from "../data/projects";

export default function Explore() {
  const [f, setF] = useState("all");
  const list = projects.filter((p) => f === "all" || p.cats.includes(f));
  const name = f === "all" ? "All projects" : interests.find((i) => i.id === f).label;
  return (
    <section id="explore" className="sec dark">
      <div className="wrap">
        <header className="sec-head">
          <h2>All projects</h2>
          <p>Filter by the kind of work you are looking for.</p>
        </header>
        <div className="chips" role="group" aria-label="Filter by category">
          <button className={f === "all" ? "on" : ""} aria-pressed={f === "all"} onClick={() => setF("all")}>All</button>
          {interests.map((i) => (
            <button key={i.id} className={f === i.id ? "on" : ""} aria-pressed={f === i.id} onClick={() => setF(i.id)}>{i.label}</button>
          ))}
        </div>
        <p className="count" aria-live="polite">{name}: {list.length} {list.length === 1 ? "project" : "projects"}</p>
        <div className="grid">
          {list.map((p) => <ProjectCard key={p.id} p={p} />)}
        </div>
      </div>
    </section>
  );
}
