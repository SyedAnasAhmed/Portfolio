import { about } from "@/data";
import { FadeIn } from "./Ui/FadeIn";
import { SectionHeading } from "./Ui/SectionHeading";

const About = () => {
  return (
    <section id="about" className="section-y">
      <div className="section-shell">
        <SectionHeading kicker={about.kicker} title={about.title} />

        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <FadeIn>
            <div className="space-y-5">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph} className="muted text-base md:text-[1.05rem]">
                  {paragraph}
                </p>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.12}>
            <dl className="surface divide-y divide-white/[0.06] overflow-hidden">
              {about.snapshot.map((item) => (
                <div
                  key={item.label}
                  className="grid grid-cols-[7.5rem_1fr] gap-4 px-5 py-4 sm:grid-cols-[9rem_1fr] sm:px-6"
                >
                  <dt className="text-xs uppercase tracking-[0.16em] text-white-200">
                    {item.label}
                  </dt>
                  <dd className="text-sm font-medium text-white sm:text-base">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default About;
