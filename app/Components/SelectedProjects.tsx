import { selectedProjects } from "@/data";
import Image from "next/image";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { FadeIn } from "./Ui/FadeIn";

const SelectedProjects = () => {
  return (
    <section id="projects" className="section-y pt-4 md:pt-8">
      <div className="section-shell">
        <div className="mb-10 max-w-2xl md:mb-14">
          <p className="kicker mb-3">04 — Selected projects</p>
          <h2 className="heading">Earlier work, kept in context.</h2>
          <p className="muted mt-4 text-base md:text-lg">
            Supporting projects that show how I was already shipping web products before the current role.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {selectedProjects.map((project, index) => (
            <FadeIn key={project.id} delay={index * 0.06}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] transition-colors hover:border-white/20">
                <div className="relative aspect-[16/10] overflow-hidden bg-[#13162D]">
                  <Image
                    src={project.img}
                    alt={`${project.title} screenshot`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5 md:p-6">
                  <h3 className="text-lg font-semibold text-white md:text-xl">
                    {project.title}
                  </h3>
                  <p className="muted mt-2 flex-1 text-sm md:text-[0.95rem]">
                    {project.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-white-200"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 text-sm text-purple transition-colors hover:text-white"
                  >
                    View project
                    <FaArrowRight className="text-xs" />
                  </Link>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SelectedProjects;
