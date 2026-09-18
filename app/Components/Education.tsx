import { education } from "@/data";
import { FadeIn } from "./Ui/FadeIn";
import { SectionHeading } from "./Ui/SectionHeading";

const Education = () => {
  return (
    <section id="education" className="section-y">
      <div className="section-shell">
        <SectionHeading
          kicker="06 — Education"
          title="Graduate study on top of a CS degree."
        />

        <div className="grid gap-4 md:grid-cols-2">
          {education.map((item, index) => (
            <FadeIn key={item.id} delay={index * 0.08}>
              <article className="surface h-full p-6 md:p-8">
                <p className="text-sm text-purple">{item.period}</p>
                <h3 className="mt-2 text-xl font-semibold text-white md:text-2xl">
                  {item.school}
                </h3>
                <p className="mt-1 text-white-100">{item.degree}</p>
                <p className="muted mt-4 text-sm">{item.note}</p>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
