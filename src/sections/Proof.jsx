const items = [
  ["09", "Projects, from a built major project to a business plan"],
  ["02", "First-place finishes, PBL Day and NOESIS Ideathon 2026"],
  ["01", "Special Recognition Grant, FKCCI Inno-MANTHAN 2026"],
  ["2027", "Expected graduation, SJEC Mangaluru"],
];

export default function Proof() {
  return (
    <section className="proof" aria-label="A quick record of work">
      <dl className="wrap proof-in">
        {items.map(([n, l]) => (
          <div key={n}><dt>{n}</dt><dd>{l}</dd></div>
        ))}
      </dl>
    </section>
  );
}
