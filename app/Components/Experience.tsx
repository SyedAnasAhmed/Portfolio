import { experience } from "@/data";
import { FadeIn } from "./Ui/FadeIn";
import { SectionHeading } from "./Ui/SectionHeading";

const Experience = () => {
  return (
    <section id="experience" className="section-y">
      <div className="section-shell">
        <SectionHeading
          kicker="02 — Experience"
          title="Where the work actually happens."
          description="Production engineering first, with a focused stretch in applied AI."
        />

        <div className="relative space-y-8 before:absolute before:left-[11px] before:top-3 before:hidden before:h-[calc(100%-1.5rem)] before:w-px before:bg-white/10 md:before:block">
          {experience.map((role, index) => (
            <FadeIn key={role.id} delay={index * 0.08}>
              <article className="relative md:pl-12">
                <span className="absolute left-0 top-2 hidden h-6 w-6 items-center justify-center rounded-full border border-white/15 bg-black-100 md:flex">
                  <span className="h-2 w-2 rounded-full bg-purple" />
                </span>

                <div className="surface p-6 md:p-8">
                  <div className="flex flex-col gap-3 border-b border-white/[0.06] pb-5 md:flex-row md:items-start md:justify-between">
                    <div>
                      <p className="text-sm text-purple">{role.period}</p>
                      <h3 className="mt-1 text-xl font-semibold text-white md:text-2xl">
                        {role.title}
                      </h3>
                      <p className="mt-1 text-white-100">
                        {role.company}
                        {role.location ? (
                          <span className="text-white-200"> · {role.location}</span>
                        ) : null}
                      </p>
                    </div>
                  </div>

                  <p className="muted mt-5 text-[0.95rem]">{role.summary}</p>

                  <ul className="mt-5 space-y-2.5">
                    {role.points.map((point) => (
                      <li
                        key={point}
                        className="flex gap-3 text-sm text-white-100 md:text-[0.95rem]"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-purple" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-6 flex flex-wrap gap-2">
                    {role.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-white-200"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
