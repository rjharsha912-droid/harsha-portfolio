import { motion } from "framer-motion";
import Section from "./Section";
import Card from "./Card";
import { experience } from "../data/content";

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="relative ml-3 space-y-8 border-l border-white/10 pl-8">
        {experience.map((e) => (
          <motion.li key={e.role + e.org} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.5 }} className="relative">
            <span className="grad-bg absolute -left-[2.45rem] top-6 h-3 w-3 rounded-full ring-4 ring-ink" aria-hidden />
            <Card className="p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-xl font-semibold">{e.role}</h3>
                <span className="text-sm text-violet-300">{e.period}</span>
              </div>
              <p className="mt-1 text-white/55">{e.org}</p>
              <p className="mt-4 leading-relaxed text-white/70">{e.description}</p>
            </Card>
          </motion.li>
        ))}
      </ol>
    </Section>
  );
}
