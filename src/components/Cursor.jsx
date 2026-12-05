import { useEffect, useRef } from "react";
import { isFinePointer } from "../hooks";

// A small ring that follows the mouse and names what is under it. Mouse devices only.
export default function Cursor() {
  const el = useRef(null);
  useEffect(() => {
    if (!isFinePointer()) return;
    const c = el.current;
    let x = 0, y = 0, tx = 0, ty = 0, raf = 0;
    const mv = (e) => {
      tx = e.clientX; ty = e.clientY; c.classList.add("on");
      const t = e.target.closest("a,button,[data-cursor]");
      c.classList.toggle("big", !!t);
      c.dataset.label = t ? (t.dataset.cursor || "") : "";
    };
    const loop = () => { x += (tx - x) * 0.2; y += (ty - y) * 0.2; c.style.transform = `translate(${x}px,${y}px)`; raf = requestAnimationFrame(loop); };
    addEventListener("pointermove", mv); loop();
    return () => { removeEventListener("pointermove", mv); cancelAnimationFrame(raf); };
  }, []);
  return <div ref={el} className="cur" aria-hidden="true"><span /></div>;
}
