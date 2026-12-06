import Section from "./Section";
import Card from "./Card";
import { about } from "../data/content";

export default function About() {
  return (
    <Section id="about" title="Curious by default. Builder by habit.">
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-5 leading-relaxed text-white/70">
          {about.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
        </div>
        <Card className="p-6">
          <h3 className="font-display text-lg font-semibold">What I'm into</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {about.interests.map((t) => (
              <li key={t} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-white/75">{t}</li>
            ))}
          </ul>
        </Card>
      </div>
    </Section>
  );
}
