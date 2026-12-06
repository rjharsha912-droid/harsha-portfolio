import { motion } from "framer-motion";
import { Trophy } from "lucide-react";
import Section from "./Section";
import Card from "./Card";
import { achievements } from "../data/content";

export default function Achievements() {
  return (
    <Section id="achievements" title="Hackathons & recognition">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {achievements.map((a, i) => (
          <motion.li key={a.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: (i % 3) * 0.08 }} whileHover={{ y: -4 }}>
            <Card className="h-full p-6">
              <Trophy className="text-violet-300" size={22} />
              <p className="grad-text mt-4 font-display text-2xl font-bold">{a.result}</p>
              <h3 className="mt-1 font-medium">{a.title}</h3>
              <p className="text-sm text-white/50">{a.detail}</p>
            </Card>
          </motion.li>
        ))}
      </ul>
    </Section>
  );
}
