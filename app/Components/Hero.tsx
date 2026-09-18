import { hero, site } from "@/data";
import { FaFileDownload, FaLocationArrow } from "react-icons/fa";
import Button from "./Ui/MagicButton";
import { Spotlight } from "./Ui/Spotlight";

const Hero = () => {
  const [beforeAccent] = splitHeadline(hero.headline, hero.headlineAccent);

  return (
    <section id="top" className="relative overflow-hidden pt-28 md:pt-36">
      <div className="pointer-events-none absolute inset-0">
        <Spotlight
          className="-left-20 -top-40 h-[80vh] w-[80vw] opacity-40 md:-left-10 md:-top-20"
          fill="white"
        />
        <Spotlight
          className="left-1/3 top-10 hidden h-[60vh] w-[50vw] opacity-30 lg:block"
          fill="#CBACF9"
        />
        <div className="absolute inset-0 bg-grid-white/[0.025] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
      </div>

      <div className="section-shell relative z-10 flex min-h-[72vh] flex-col justify-center pb-20 md:min-h-[78vh] md:pb-28">
        <p className="kicker mb-6">{hero.eyebrow}</p>
        <h1 className="max-w-4xl text-[2.15rem] font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
          {beforeAccent}
          <span className="text-purple">
            <span className="whitespace-nowrap">AI-powered</span> experiences.
          </span>
        </h1>
        <p className="muted mt-6 max-w-2xl text-base md:text-lg">{hero.body}</p>
        <p className="mt-4 text-sm text-white-200">{hero.current}</p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button
            title="View my work"
            href="#work"
            icon={<FaLocationArrow />}
            position="right"
          />
          <Button
            title="Download resume"
            href={site.resume}
            icon={<FaFileDownload />}
            position="left"
            variant="secondary"
            external
            className="min-w-[180px]"
          />
        </div>
      </div>
    </section>
  );
};

function splitHeadline(headline: string, accent: string) {
  if (!headline.endsWith(accent)) return [headline + " ", ""] as const;
  return [headline.slice(0, headline.length - accent.length), accent] as const;
}

export default Hero;
