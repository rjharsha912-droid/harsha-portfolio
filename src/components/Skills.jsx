import { motion } from "framer-motion";
import Section from "./Section";
import Card from "./Card";
import { skills } from "../data/content";
import { icons } from "./iconMap";

export default function Skills() {
  return (
    <Section id="skills" title="Technical skills" intro="The languages, concepts and tools I work with.">
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {skills.map((s, i) => {
          const Icon = icons[s.icon];
          return (
            <motion.li key={s.name} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: (i % 4) * 0.06 }} whileHover={{ y: -4 }}>
              <Card className="flex items-center gap-3 p-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-violet-500/25 to-blue-500/25 text-violet-200">
                  {Icon && <Icon size={20} />}
                </span>
                <span>
                  <span className="block text-sm font-medium">{s.name}</span>
                  <span className="block text-xs text-white/45">{s.group}</span>
                </span>
              </Card>
            </motion.li>
          );
        })}
      </ul>
    </Section>
  );
}
