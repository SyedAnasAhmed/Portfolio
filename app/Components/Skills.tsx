import { skillGroups } from "@/data";
import { FadeIn } from "./Ui/FadeIn";
import { SectionHeading } from "./Ui/SectionHeading";

const Skills = () => {
  return (
    <section id="skills" className="section-y">
      <div className="section-shell">
        <SectionHeading
          kicker="05 — Skills"
          title="Full-stack engineering, with AI in the product."
          description="Clients, APIs, and data on one side. RAG, LLMs, and AI integrations on the other. The work is shipping both as one system."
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
