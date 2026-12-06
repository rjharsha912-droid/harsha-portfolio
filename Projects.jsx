import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import Section from "./Section";
import Card from "./Card";
import { projects } from "../data/content";
import { icons } from "./iconMap";

const dead = (href) => (href === "#" ? (e) => e.preventDefault() : undefined);

export default function Projects() {
  return (
    <Section id="projects" title="Projects" intro="Things I've built to solve real problems.">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => {
          const Icon = icons[p.icon];
          return (
            <motion.article key={p.name} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }} transition={{ delay: (i % 2) * 0.1 }} whileHover={{ y: -8 }}>
              <Card className="group h-full">
                <div className={`grid h-36 place-items-center bg-gradient-to-br ${p.gradient}`}>
                  {Icon && <Icon size={44} className="text-white/85 transition-transform duration-500 group-hover:scale-125 group-hover:rotate-6" />}
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-semibold">{p.name}</h3>
                  <p className="mt-3 leading-relaxed text-white/65">{p.description}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {p.stack.map((t) => <li key={t} className="rounded-full bg-white/5 px-2.5 py-1 text-xs text-violet-200">{t}</li>)}
                  </ul>
                  <div className="mt-6 flex gap-4 text-sm">
                    <a href={p.github} onClick={dead(p.github)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-white/70 hover:text-white">
                      <Github size={16} /> GitHub
                    </a>
                    <a href={p.demo} onClick={dead(p.demo)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-white/70 hover:text-white">
                      <ExternalLink size={16} /> Live demo
                    </a>
                  </div>
                </div>
              </Card>
            </motion.article>
          );
        })}
      </div>
    </Section>
  );
}
