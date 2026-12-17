import { GraduationCap, BookOpen, School } from "lucide-react";
import Section from "./Section";
import Card from "./Card";

const history = [
  {
    icon: GraduationCap,
    title: "B.Tech in Artificial Intelligence & Data Science",
    school: "Karpagam College of Engineering",
    place: "Coimbatore, Tamil Nadu",
    period: "Sept 2024 – May 2028",
    scoreLabel: "Cumulative GPA",
    score: "8.73",
    outOf: "/ 10",
    percent: 87.3,
    subjects: ["Artificial Intelligence", "Data Science", "Blockchain", "Cybersecurity"],
  },
  {
    icon: BookOpen,
    title: "Higher Secondary Certificate (HSC)",
    school: "RVB Matric. Hr. Sec. School",
    period: "2024",
    scoreLabel: "Percentage",
    score: "96.8",
    outOf: "%",
    percent: 96.8,
  },
  {
    icon: School,
    title: "Secondary School Leaving Certificate (SSLC)",
    school: "Vimala Matric. Hr. Sec. School",
    period: "2022",
    scoreLabel: "Percentage",
    score: "94.8",
    outOf: "%",
    percent: 94.8,
  },
];

export default function Education() {
  return (
    <Section id="education" title="Education">
      <ol className="relative space-y-6">
        {/* timeline line */}
        <span aria-hidden="true" className="absolute bottom-6 left-6 top-6 w-px bg-white/15" />

        {history.map(({ icon: Icon, ...item }) => (
          <li key={item.title} className="relative flex items-start gap-4 sm:gap-6">
            <span className="grad-bg relative grid h-12 w-12 shrink-0 place-items-center rounded-xl">
              <Icon size={22} aria-hidden="true" />
            </span>

            <Card className="min-w-0 flex-1 p-5 sm:p-7">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-sm text-violet-300">{item.period}</p>
                  <h3 className="mt-1 font-display text-lg font-semibold sm:text-xl">{item.title}</h3>
                  <p className="mt-1 text-white/65">{item.school}</p>
                  {item.place && <p className="text-sm text-white/45">{item.place}</p>}
                </div>

                <div className="shrink-0 sm:w-36 sm:text-right">
                  <p className="font-display text-3xl font-semibold">
                    {item.score}
                    <span className="ml-1 text-base text-white/50">{item.outOf}</span>
                  </p>
                  <p className="text-xs text-white/50">{item.scoreLabel}</p>
                  <div aria-hidden="true" className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div className="grad-bg h-full rounded-full" style={{ width: `${item.percent}%` }} />
                  </div>
                </div>
              </div>

              {item.subjects && (
                <div className="mt-5 border-t border-white/10 pt-4">
                  <p className="text-sm text-white/50">Core subjects</p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {item.subjects.map((subject) => (
                      <li key={subject} className="rounded-full border border-violet-300/30 px-3 py-1 text-sm text-white/80">
                        {subject}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </Card>
          </li>
        ))}
      </ol>
    </Section>
  );
}
