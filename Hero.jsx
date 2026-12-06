import { motion } from "framer-motion";
import { ArrowDown, Download, Send } from "lucide-react";
import { profile } from "../data/content";

const codeLines = [
  [["const ", "text-violet-300"], ["harsha", "text-sky-300"], [" = {", "text-white/70"]],
  [["  role", "text-sky-300"], [": ", "text-white/70"], ['"AI & Data Science"', "text-emerald-300"], [",", "text-white/70"]],
  [["  stack", "text-sky-300"], [": ", "text-white/70"], ['["Python", "Java", "C"]', "text-emerald-300"], [",", "text-white/70"]],
  [["  focus", "text-sky-300"], [": ", "text-white/70"], ['["ML", "DL", "DSA"]', "text-emerald-300"], [",", "text-white/70"]],
  [["  status", "text-sky-300"], [": ", "text-white/70"], ['"building. shipping."', "text-emerald-300"]],
  [["};", "text-white/70"]],
];

function Avatar() {
  return profile.image ? (
    <img src={profile.image} alt={`Portrait of ${profile.name}`} className="h-full w-full object-cover" />
  ) : (
    <div className="grid h-full w-full place-items-center bg-gradient-to-br from-violet-600/40 to-blue-600/30 font-display text-3xl font-bold" role="img" aria-label="Profile photo placeholder">
      HRJ
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden px-5 pb-16 pt-28 sm:px-8">
      <div className="grid-bg absolute inset-0" aria-hidden />
      <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-violet-600/25 blur-[120px]" aria-hidden />
      <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]" aria-hidden />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="glass mb-6 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm text-white/70">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" /> Gemini Student Ambassador 2026
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Hi, I'm {profile.name}
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}
            className="grad-text mt-4 font-display text-2xl font-semibold leading-tight sm:text-3xl md:text-4xl">
            {profile.headline}
          </motion.p>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-6 max-w-xl leading-relaxed text-white/65">
            {profile.intro}
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="grad-bg inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium shadow-lg shadow-violet-600/30 transition hover:scale-[1.03] hover:shadow-violet-500/50">
              Explore My Work <ArrowDown size={16} />
            </a>
            <a href="#contact" className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition hover:bg-white/10">
              Let's Connect <Send size={16} />
            </a>
            {profile.resume && (
              <a href={profile.resume} download className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm text-white/70 hover:text-white">
                <Download size={16} /> Resume
              </a>
            )}
          </motion.div>
        </div>

        {/* Visual: code window + profile + floating chips */}
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.3 }} className="relative mx-auto w-full max-w-md">
          <div className="absolute -right-4 -top-10 z-10 h-24 w-24 animate-float overflow-hidden rounded-2xl border border-white/15 shadow-xl shadow-violet-600/30 sm:h-28 sm:w-28">
            <Avatar />
          </div>
          <div className="glass overflow-hidden rounded-2xl shadow-2xl shadow-violet-900/30">
            <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-red-400/80" /><span className="h-3 w-3 rounded-full bg-yellow-400/80" /><span className="h-3 w-3 rounded-full bg-green-400/80" />
              <span className="ml-3 text-xs text-white/40">harsha.js</span>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-7 sm:text-sm" aria-label="Code snippet describing Harsha">
              {codeLines.map((line, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8 + i * 0.28 }}>
                  {line.map(([t, c], j) => <span key={j} className={c}>{t}</span>)}
                  {i === codeLines.length - 1 && <span className="animate-blink text-violet-300">▍</span>}
                </motion.div>
              ))}
            </pre>
          </div>
          <span className="glass absolute -bottom-5 -left-4 animate-float rounded-xl px-3 py-2 text-xs text-white/80 [animation-delay:1s]">MediaPipe · OpenCV</span>
          <span className="glass absolute -bottom-8 right-6 animate-float rounded-xl px-3 py-2 text-xs text-white/80 [animation-delay:2s]">CNN</span>
        </motion.div>
      </div>
    </section>
  );
}
