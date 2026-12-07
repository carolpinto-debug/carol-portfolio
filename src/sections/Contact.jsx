import { useState } from "react";
import { profile } from "../data/profile";
import { copyText } from "../hooks";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => { await copyText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 2000); };
  return (
    <section id="contact" className="sec ink">
      <div className="wrap contact">
        <p className="mono sec-n">08 / Contact</p>
        <h2>Have a problem worth solving?</h2>
        <p className="contact-p">I am looking for internships and entry-level roles. The quickest way to reach me is email.</p>
        <p className="contact-row">
          <a className="btn" href={`mailto:${profile.email}`}>Email me</a>
          <a className="txt" href={`mailto:${profile.email}`}>{profile.email}</a>
          <button onClick={copy} className="copy">{copied ? "Copied" : "Copy address"}</button>
        </p>
        <ul className="contact-links">
          <li><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
          <li><a href={profile.github} target="_blank" rel="noreferrer">GitHub</a></li>
          <li><a href="/Carol_Pinto_Resume.pdf" download>Download résumé (PDF)</a></li>
          <li><span>Mangaluru, India</span></li>
        </ul>
      </div>
    </section>
  );
}
