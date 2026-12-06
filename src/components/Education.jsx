import { GraduationCap } from "lucide-react";
import Section from "./Section";
import Card from "./Card";
import { education } from "../data/content";

export default function Education() {
  return (
    <Section id="education" title="Education">
      <Card className="flex items-start gap-5 p-6 sm:p-8">
        <span className="grad-bg grid h-12 w-12 shrink-0 place-items-center rounded-xl"><GraduationCap size={24} /></span>
        <div>
          <h3 className="font-display text-xl font-semibold">{education.degree}</h3>
          <p className="mt-1 text-white/65">{education.school}</p>
          <p className="mt-1 text-sm text-violet-300">{education.year}</p>
        </div>
      </Card>
    </Section>
  );
}
