import { useState } from "react";
import { profile } from "../data/profile";
import { copyText } from "../hooks";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => { await copyText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 2000); };
  return (
    <section id="contact" className="sec dark">
      <div className="wrap contact">
        <h2>Contact</h2>
        <p className="contact-p">I am looking for internships and entry-level roles. The quickest way to reach me is email.</p>
        <p className="contact-row">
          <a className="btn" href={`mailto:${profile.email}`}>Email me</a>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <button onClick={copy} className="copy">{copied ? "Copied" : "Copy address"}</button>
        </p>
        <p className="contact-links">
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href="/Carol_Pinto_Resume.pdf" download>Download résumé (PDF)</a>
        </p>
      </div>
    </section>
  );
}
