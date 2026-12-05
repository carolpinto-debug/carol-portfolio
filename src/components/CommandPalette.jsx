import { useEffect, useMemo, useRef, useState } from "react";
import { sections } from "../data/sections";
import { projects } from "../data/projects";
import { profile } from "../data/profile";
import { copyText } from "../hooks";

export default function CommandPalette({ open, onClose, onOpenProject, jump }) {
  const [q, setQ] = useState("");
  const [i, setI] = useState(0);
  const input = useRef(null);

  const items = useMemo(() => {
    const base = [
      ...sections.map(([id, l]) => ({ k: "Go to", label: l, run: () => jump(id) })),
      ...projects.map((p) => ({ k: "Project", label: p.name, run: () => onOpenProject(p.id) })),
      { k: "Action", label: "Download résumé", run: () => { const a = document.createElement("a"); a.href = "/Carol_Pinto_Resume.pdf"; a.download = ""; a.click(); } },
      { k: "Action", label: "Copy email address", run: () => copyText(profile.email) },
      { k: "Action", label: "Open GitHub", run: () => window.open(profile.github, "_blank", "noopener") },
      { k: "Action", label: "Open LinkedIn", run: () => window.open(profile.linkedin, "_blank", "noopener") },
    ];
    const s = q.trim().toLowerCase();
    return s ? base.filter((x) => x.label.toLowerCase().includes(s) || x.k.toLowerCase().includes(s)) : base;
  }, [q, onOpenProject, jump]);

  useEffect(() => {
    if (open) setTimeout(() => input.current?.focus(), 30);
  }, [open]);

  if (!open) return null;
  const close = () => { setQ(""); setI(0); onClose(); };
  const run = (it) => { close(); setTimeout(it.run, 60); };
  const sel = Math.min(i, items.length - 1);

  const key = (e) => {
    if (e.key === "Escape") close();
    else if (e.key === "ArrowDown") { e.preventDefault(); setI((sel + 1) % items.length); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setI((sel - 1 + items.length) % items.length); }
    else if (e.key === "Enter" && items[sel]) run(items[sel]);
  };

  return (
    <div className="pal-back" onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <div className="pal" role="dialog" aria-modal="true" aria-label="Command menu" onKeyDown={key}>
        <input ref={input} value={q} onChange={(e) => { setQ(e.target.value); setI(0); }} placeholder="Jump to a section or project" aria-label="Search" />
        <ul role="listbox">
          {items.length === 0 && <li className="none">No match. Try a project name or a section.</li>}
          {items.map((it, n) => (
            <li key={it.k + it.label} role="option" aria-selected={n === sel} className={n === sel ? "on" : ""} onMouseEnter={() => setI(n)} onClick={() => run(it)}>
              <span>{it.label}</span><small>{it.k}</small>
            </li>
          ))}
        </ul>
        <p className="pal-foot">Arrow keys to move, Enter to open, Esc to close</p>
      </div>
    </div>
  );
}
