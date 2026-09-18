import { skillGroups } from "@/data";
import { FadeIn } from "./Ui/FadeIn";
import { SectionHeading } from "./Ui/SectionHeading";

const Skills = () => {
  return (
    <section id="skills" className="section-y">
      <div className="section-shell">
        <SectionHeading
          kicker="05 — Skills"
          title="Full-stack first, with AI as a working layer."
          description="The core of the work is still product engineering: clients, APIs, and data. GenAI sits on top of that, not instead of it."
        />

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group, index) => (
            <FadeIn key={group.title} delay={index * 0.05}>
              <div className="surface h-full p-5 md:p-6">
                <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-purple">
                  {group.title}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg border border-white/10 bg-white/[0.02] px-3 py-1.5 text-sm text-white-100 transition-colors hover:border-purple/40 hover:text-white"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
