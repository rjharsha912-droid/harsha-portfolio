import { Github, Instagram, Linkedin } from "lucide-react";
import { profile } from "../data/content";

const dead = (href) => (href === "#" ? (e) => e.preventDefault() : undefined);

export default function Footer() {
  const socials = [
    { label: "LinkedIn", href: profile.linkedin, icon: Linkedin },
    { label: "GitHub", href: profile.github, icon: Github },
    { label: "Instagram", href: profile.instagram, icon: Instagram },
  ];
  return (
    <footer className="border-t border-white/10 px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-sm text-white/50">© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        <ul className="flex gap-2">
          {socials.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <a href={href} onClick={dead(href)} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" aria-label={label}
                className="grid h-10 w-10 place-items-center rounded-full text-white/60 transition hover:bg-white/10 hover:text-white">
                <Icon size={18} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
