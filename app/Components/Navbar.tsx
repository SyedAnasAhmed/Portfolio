"use client";

import { navItems, site } from "@/data";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled || open
          ? "border-b border-white/[0.06] bg-black-100/80 backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      <nav
        className="section-shell flex h-16 items-center justify-between md:h-[4.25rem]"
        aria-label="Primary"
      >
        <a
          href="#top"
          className="text-sm font-semibold tracking-tight text-white"
        >
          {site.shortName}
          <span className="hidden text-white-100 sm:inline"> · {site.role}</span>
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <li key={item.link}>
              <a
                href={item.link}
                className="text-sm text-white-200 transition-colors hover:text-white"
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={`mailto:${site.email}`}
          className="hidden rounded-full border border-white/15 px-4 py-1.5 text-sm text-white-100 transition-colors hover:border-purple/50 hover:text-white md:inline-flex"
        >
          Email
        </a>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-white md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <FiX size={18} /> : <FiMenu size={18} />}
        </button>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-white/[0.06] md:hidden"
          >
            <ul className="section-shell flex flex-col gap-1 py-4">
              {navItems.map((item) => (
                <li key={item.link}>
                  <a
                    href={item.link}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-2 py-3 text-base text-white-100 hover:bg-white/[0.04] hover:text-white"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${site.email}`}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-2 py-3 text-base text-purple"
                >
                  Email Anas
                </a>
              </li>
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
