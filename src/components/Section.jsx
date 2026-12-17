import { motion } from "framer-motion";
export default function Section({ id, title, intro, children }) {
  return (
    <section id={id} className="relative px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.6 }}
          className="mb-12 max-w-2xl"
        >
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">{title}</h2>
          {intro && <p className="mt-4 leading-relaxed text-white/60">{intro}</p>}
        </motion.div>
        {children}
      </div>
    </section>
  );
}
