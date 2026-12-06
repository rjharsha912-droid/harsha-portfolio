import { useState } from "react";
import { Github, Instagram, Linkedin, Mail, Send } from "lucide-react";
import Section from "./Section";
import Card from "./Card";
import { profile } from "../data/content";

const dead = (href) => (href === "#" ? (e) => e.preventDefault() : undefined);
const field = "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition placeholder:text-white/30 focus:border-violet-400/60 focus:bg-white/[0.07]";

export default function Contact() {
  const [sent, setSent] = useState(false);

  // No backend needed: opens the visitor's email app with the message pre-filled.
  const onSubmit = (e) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Portfolio message from ${d.get("name")}`);
    const body = encodeURIComponent(`${d.get("message")}\n\n— ${d.get("name")} (${d.get("email")})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const links = [
    { label: "Email", href: `mailto:${profile.email}`, icon: Mail, text: profile.email },
    { label: "LinkedIn", href: profile.linkedin, icon: Linkedin, text: "harsha-r-j" },
    { label: "GitHub", href: profile.github, icon: Github, text: "GitHub" },
    { label: "Instagram", href: profile.instagram, icon: Instagram, text: "Instagram" },
  ];

  return (
    <Section id="contact" title="Let's build something together."
      intro="I'm preparing for software engineering roles and open to internships, collaborations and hackathon teams. If you have an idea or an opening, I'd love to hear from you.">
      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <ul className="space-y-3">
          {links.map(({ label, href, icon: Icon, text }) => (
            <li key={label}>
              <a href={href} onClick={dead(href)} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" aria-label={label}
                className="glass flex items-center gap-4 rounded-2xl p-4 transition hover:border-violet-400/40 hover:bg-white/[0.06]">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/5 text-violet-300"><Icon size={20} /></span>
                <span><span className="block text-sm font-medium">{label}</span><span className="block text-xs text-white/50">{text}</span></span>
              </a>
            </li>
          ))}
        </ul>
        <Card className="p-6 sm:p-8">
          <form onSubmit={onSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block"><span className="sr-only">Your name</span><input required name="name" placeholder="Your name" className={field} autoComplete="name" /></label>
              <label className="block"><span className="sr-only">Your email</span><input required type="email" name="email" placeholder="Your email" className={field} autoComplete="email" /></label>
            </div>
            <label className="block"><span className="sr-only">Message</span><textarea required name="message" rows={5} placeholder="Tell me about your project or opportunity" className={field} /></label>
            <button type="submit" className="grad-bg inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition hover:scale-[1.03]">
              Send message <Send size={16} />
            </button>
            {sent && <p role="status" className="text-sm text-emerald-300">Opening your email app with the message ready to send.</p>}
          </form>
        </Card>
      </div>
    </Section>
  );
}
