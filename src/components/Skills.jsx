import { motion } from "framer-motion";
import Section from "./Section";
import Card from "./Card";
import { skills } from "../data/content";
import { icons } from "./iconMap";

const groups = [...new Set(skills.map((s) => s.group))];

const container = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };
const item = {
  hidden: { opacity: 0, scale: 0.8, y: 16 },
  show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 260, damping: 18 } },
};

function Chip({ s }) {
  const Icon = icons[s.icon];
  return (
    <motion.li variants={item} whileHover={{ y: -6, scale: 1.05 }} whileTap={{ scale: 0.97 }} className="list-none">
      <Card className="flex items-center gap-3 px-4 py-3">
        <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-violet-500/25 to-blue-500/25 text-violet-200">
          {Icon && <Icon size={18} />}
        </span>
        <span className="text-sm font-medium">{s.name}</span>
      </Card>
    </motion.li>
  );
}

function Marquee() {
  const row = [...skills, ...skills];
  return (
    <div
      className="relative mt-14 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_15%,#000_85%,transparent)]"
      aria-hidden="true"
    >
      <motion.div
        className="flex w-max"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 30, ease: "linear", repeat: Infinity }}
      >
        {row.map((s, i) => (
          <span key={i} className="glass mr-4 whitespace-nowrap rounded-full px-5 py-2 text-sm text-white/70">
            {s.name}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export default function Skills() {
  return (
    <Section id="skills" title="Technical skills" intro="The languages, concepts and tools I work with.">
      <div className="grid gap-10 md:grid-cols-2">
        {groups.map((g) => (
          <div key={g}>
            <h3 className="mb-4 font-display text-lg font-semibold text-white/80">{g}</h3>
            <motion.ul
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              className="flex flex-wrap gap-3"
            >
              {skills.filter((s) => s.group === g).map((s) => (
                <Chip key={s.name} s={s} />
              ))}
            </motion.ul>
          </div>
        ))}
      </div>
      <Marquee />
    </Section>
  );
}
