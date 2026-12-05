import { profile } from "../data/profile";

export default function Footer() {
  return (
    <footer className="ftr dark">
      <div className="wrap ftr-in">
        <p className="ftr-mark">Carol Pinto</p>
        <p className="ftr-l">© 2026 Carol Sweedle Pinto. Built from scratch with React and Vite.</p>
        <p className="ftr-l">
          <a href={`mailto:${profile.email}`}>Email</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <button onClick={() => scrollTo({ top: 0, behavior: "smooth" })}>Back to top</button>
        </p>
      </div>
    </footer>
  );
}
