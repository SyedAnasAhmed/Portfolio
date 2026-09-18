import { howIWork } from "@/data";
import { FadeIn } from "./Ui/FadeIn";
import { SectionHeading } from "./Ui/SectionHeading";

const HowIWork = () => {
  return (
    <section id="approach" className="section-y">
      <div className="section-shell">
        <SectionHeading
          kicker="07 — How I work"
          title="Ownership when the spec is incomplete."
        />

        <div className="grid gap-4 md:grid-cols-3">
          {howIWork.map((item, index) => (
            <FadeIn key={item.step} delay={index * 0.08}>
              <article className="surface h-full p-6 md:p-7">
                <p className="font-mono text-sm text-purple">{item.step}</p>
                <h3 className="mt-4 text-xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="muted mt-3 text-sm md:text-[0.95rem]">{item.body}</p>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowIWork;
