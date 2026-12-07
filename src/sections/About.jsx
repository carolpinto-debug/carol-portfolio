import { profile } from "../data/profile";

const facts = [
  ["Degree", "Computer Science with Data Science Engineering"],
  ["College", "St Joseph Engineering College, Mangaluru"],
  ["Graduation", "Expected 2027"],
  ["CGPA", profile.cgpa],
  ["Interests", "Backend engineering, data, image processing and product development"],
];

export default function About() {
  return (
    <section id="about" className="sec">
      <div className="wrap">
        <header className="sec-head">
          <p className="mono sec-n">07 / About</p>
          <div><h2>About</h2></div>
        </header>
        <div className="about">
          <blockquote>I like understanding how things work, finding where they can work better, and building something useful out of that.</blockquote>
          <dl>
            {facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
        </div>
      </div>
    </section>
  );
}
