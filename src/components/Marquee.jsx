import { skillGroups } from "../data/profile";

// Only technologies that appear on my résumé.
export default function Marquee() {
  const list = skillGroups.flatMap((g) => g.skills.map((s) => s.name));
  return (
    <div className="mq" aria-hidden="true">
      <div className="mq-t">{[...list, ...list].map((t, i) => <span key={i}>{t}</span>)}</div>
    </div>
  );
}
