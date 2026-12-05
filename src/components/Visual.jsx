// A real screenshot when one exists, otherwise a panel built from real files.
export default function Visual({ p, i = 0, bare = false }) {
  const s = p.shots[i];
  if (s) {
    return bare
      ? <img src={s.src} width={s.w} height={s.h} alt={s.alt} loading="lazy" decoding="async" />
      : (
        <figure className="shot">
          <img src={s.src} width={s.w} height={s.h} alt={s.alt} loading={i === 0 ? "eager" : "lazy"} decoding="async" />
          <figcaption>{s.cap}</figcaption>
        </figure>
      );
  }
  return null;
}
