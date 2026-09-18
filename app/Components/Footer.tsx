import { site, socials } from "@/data";
import { FaLocationArrow } from "react-icons/fa";
import Button from "./Ui/MagicButton";

const Footer = () => {
  return (
    <footer id="contact" className="section-y pt-10">
      <div className="section-shell">
        <div className="surface px-6 py-12 text-center md:px-12 md:py-16">
          <p className="kicker">08 — Contact</p>
          <h2 className="heading mx-auto mt-4 max-w-2xl">
            If you want to talk about a product, an API, or an AI feature, email is the fastest path.
          </h2>
          <p className="muted mx-auto mt-4 max-w-xl">
            I read mail at {site.email}. GitHub and LinkedIn are linked below if you want the longer trail.
          </p>
          <div className="mt-8 flex justify-center">
            <Button
              title="Let's get in touch"
              href={`mailto:${site.email}`}
              icon={<FaLocationArrow />}
              position="right"
            />
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-6 border-t border-white/[0.06] pt-8 md:flex-row">
          <p className="text-sm text-white-200">
            © 2026 {site.name}
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {socials.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  target={item.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={item.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                  className="text-sm text-white-100 transition-colors hover:text-white"
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
