import { useEffect, useRef } from "react";
import Visual from "../components/Visual";
import Flow from "../components/Flow";
import { Link } from "../components/Link";
import { projects, byId, interests } from "../data/projects";
import { tiers } from "../data/profile";
import { chapter, accent } from "../data/atlas";

const label = Object.fromEntries(interests.map((i) => [i.id, i.label]));
const sourceNote = {
  public: "The code is in the public repository linked below.",
  private: "The code is in a private repository.",
  none: "This was a business-plan project, so there is no code.",
};

function Block({ title, children }) {
  return (
    <section className="cs-block">
      <h2>{title}</h2>
      <div>{children}</div>
    </section>
  );
}

// A case study page. A block only appears when there is something verified to say in it.
export default function CaseStudy({ id, onBack }) {
  const p = byId[id];
  const h1 = useRef(null);
  const at = projects.findIndex((x) => x.id === id);
  const prev = projects[(at + projects.length - 1) % projects.length];
  const next = projects[(at + 1) % projects.length];
  const awards = tiers.flatMap((t) => t.items.filter((x) => x.project === id).map((x) => ({ ...x, tier: t.tier })));

  useEffect(() => { h1.current?.focus({ preventScroll: true }); }, [id]);

  return (
    <article className="case" style={{ "--ac": accent[id] }}>
      <header className="cs-head">
        <div className="wrap">
          <Link href="/" className="back" onGo={onBack}>Back to all work</Link>
          <p className="mono cs-kick"><span className="chip-n">Case {chapter[id][0]} / {chapter[id][1]}</span>{p.maturity}</p>
          <h1 ref={h1} tabIndex={-1}>{p.name}</h1>
          <p className="cs-tag">{p.tagline}</p>
          <dl className="cs-facts">
            <div><dt>Status</dt><dd>{p.status}</dd></div>
            <div><dt>Kind of work</dt><dd>{p.cats.map((c) => label[c]).join(", ")}</dd></div>
            <div><dt>Stack</dt><dd>{p.stack.slice(0, 4).join(", ")}</dd></div>
          </dl>
        </div>
      </header>
      <div className="wrap cs-body">
        <div className="cs-shots">
          {(p.shots.length ? p.shots : [null]).map((s, i) => <Visual key={s ? s.src : "spec"} p={p} i={i} />)}
        </div>
        <Block title="Overview"><p>{p.summary}</p></Block>
        {p.problem && <Block title="The problem"><p>{p.problem}</p></Block>}
        {p.contribution && <Block title="My contribution"><p>{p.contribution}</p></Block>}
        <Block title="What it does"><ul className="cs-list">{p.points.map((x) => <li key={x}>{x}</li>)}</ul></Block>
        <Block title={p.id === "sampark" ? "System concept" : "How it works"}>
          <Flow steps={p.flow} />
          <p className="cap">Simplified from the project description.</p>
        </Block>
        <Block title="Stack and decisions">
          <ul className="tags">{p.stack.map((t) => <li key={t} className="tag">{t}</li>)}</ul>
          {p.decisions && <ul className="cs-list">{p.decisions.map((x) => <li key={x}>{x}</li>)}</ul>}
        </Block>
        {p.challenges && <Block title="Challenges"><ul className="cs-list">{p.challenges.map((x) => <li key={x}>{x}</li>)}</ul></Block>}
        {awards.length > 0 && (
          <Block title="Result">
            <ul className="cs-awards">{awards.map((a) => <li key={a.tier + a.event}><b>{a.tier}</b> {a.event}<small>{a.note}</small></li>)}</ul>
          </Block>
        )}
        <Block title="Source and links">
          <p>{p.shots.length === 0 && p.source !== "none" ? "There is no screenshot for this project. " : ""}{sourceNote[p.source]}</p>
          <p className="cs-links">
            {p.links.map((l) => <a key={l.href} className="btn" href={l.href} target="_blank" rel="noreferrer">{l.label}</a>)}
          </p>
          {p.note && <p>{p.note}</p>}
        </Block>
      </div>
      <nav className="cs-next" aria-label="More projects">
        <div className="wrap">
          <Link href={`/work/${prev.id}`}><small>Previous</small><b>{prev.name}</b></Link>
          <Link href={`/work/${next.id}`} className="r"><small>Next</small><b>{next.name}</b></Link>
        </div>
      </nav>
    </article>
  );
}
