import { featuredProject } from "@/data";
import { FadeIn } from "./Ui/FadeIn";
import { SectionHeading } from "./Ui/SectionHeading";

const caseStudy = [
  { label: "Problem", body: featuredProject.problem },
  { label: "Solution", body: featuredProject.solution },
  { label: "Technology", body: featuredProject.technology },
  { label: "Result", body: featuredProject.result },
];

const FeaturedWork = () => {
  return (
    <section id="work" className="section-y">
      <div className="section-shell">
        <SectionHeading
          kicker="03 — Featured work"
          title="AgroSense, built end to end."
          description="The primary case study: an AI mobile product for crop diagnosis, not a tutorial clone."
        />

        <FadeIn>
          <article className="overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.02]">
            <div className="grid lg:grid-cols-[0.92fr_1.08fr]">
              <AgroSensePanel />

              <div className="flex flex-col p-6 md:p-10">
                <p className="kicker">{featuredProject.tagline}</p>
                <h3 className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl">
                  {featuredProject.title}
                </h3>
                <p className="muted mt-4">{featuredProject.description}</p>
                <p className="mt-3 text-sm text-white-200">{featuredProject.role}</p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {caseStudy.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-white/[0.07] bg-black-100/40 p-4"
                    >
                      <p className="text-[11px] uppercase tracking-[0.18em] text-purple">
                        {item.label}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-white-100">
                        {item.body}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid gap-8 border-t border-white/[0.07] p-6 md:grid-cols-2 md:p-10">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-white-200">
                  Features
                </p>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {featuredProject.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm text-white-100"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-purple" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-6">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-white-200">
                    Supported crops
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {featuredProject.crops.map((crop) => (
                      <li
                        key={crop}
                        className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-100"
                      >
                        {crop}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-white-200">
                    Stack
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {featuredProject.stack.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-white/10 px-3 py-1 text-xs text-white-200"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </article>
        </FadeIn>
      </div>
    </section>
  );
};

const AgroSensePanel = () => {
  return (
    <div className="relative min-h-[22rem] overflow-hidden border-b border-white/[0.07] bg-[radial-gradient(120%_80%_at_20%_0%,rgba(52,211,153,0.16),transparent_55%),linear-gradient(180deg,#07140f_0%,#05060f_100%)] lg:min-h-full lg:border-b-0 lg:border-r">
      <div className="absolute inset-0 bg-grid-white/[0.04] opacity-40" />
      <div className="relative flex h-full flex-col justify-between p-6 md:p-8">
        <div>
          <p className="font-mono text-xs text-emerald-200/80">mobile · vision · marketplace</p>
          <p className="mt-6 font-mono text-sm text-white-200">camera → MobileNetV3 → diagnosis</p>
        </div>

        <div className="mx-auto w-full max-w-[17rem] rounded-[1.75rem] border border-white/15 bg-black/50 p-4 shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur-sm">
          <div className="rounded-2xl border border-white/10 bg-[#0b1511] p-4">
            <p className="text-[10px] uppercase tracking-[0.22em] text-emerald-200/70">
              AgroSense
            </p>
            <p className="mt-2 text-lg font-semibold text-white">Crop scan</p>
            <p className="mt-1 text-xs text-white-200">
              Point the camera. Get a classification in about a second.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {["Leaf capture", "Disease class", "Care notes", "Weather"].map(
                (label) => (
                  <div
                    key={label}
                    className="rounded-xl border border-white/10 bg-white/[0.04] px-2 py-3 text-center text-[11px] text-white-100"
                  >
                    {label}
                  </div>
                )
              )}
            </div>
          </div>
        </div>

        <p className="mt-6 text-xs text-white-200">
          5 crops · 5000+ test images · sub-second inference
        </p>
      </div>
    </div>
  );
};

export default FeaturedWork;
