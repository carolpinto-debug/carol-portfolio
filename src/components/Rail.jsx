import { useEffect, useState } from "react";
import { go } from "../hooks";

const stops = [["top", "Start"], ["x-groundzero", "GroundZero"], ["x-docuproof", "DocuProof"], ["x-silentsos", "SilentSOS"], ["x-hospital", "Hospital IoT"], ["x-sampark", "SAMPARK AI"], ["explore", "All projects"], ["journey", "Journey"], ["recognition", "Recognition"], ["skills", "Toolkit"], ["contact", "Contact"]];

// A fixed rail that shows where you are in the atlas.
export default function Rail() {
  const [on, setOn] = useState("top");
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setOn(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    stops.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  return (
    <nav className="rail" aria-label="Where you are">
      <ul>
        {stops.map(([id, l]) => (
          <li key={id}><button className={on === id ? "on" : ""} aria-label={l} aria-current={on === id} onClick={() => go(id)}><span>{l}</span></button></li>
        ))}
      </ul>
    </nav>
  );
}
