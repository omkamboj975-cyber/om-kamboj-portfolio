import { ArrowUp } from "lucide-react";
import { profile } from "../data/site";
import { useSmoothScroll } from "../hooks/useSmoothScroll";

export function Footer() {
  const { scrollTo } = useSmoothScroll();
  const year = new Date().getFullYear();

  return (
    <footer className="section-dark relative overflow-hidden pt-10 pb-8 md:pt-12 md:pb-9">
      <div className="container-x">
        <div className="flex flex-col gap-7 border-t border-paper/12 pt-8 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-2xl font-serif text-[clamp(1.35rem,2vw,1.7rem)] leading-[1.32] italic text-pretty text-paper/90">
            Let&apos;s make something people want to come back to.
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              href={`mailto:${profile.email}`}
              className="link-underline text-sm text-paper/70 hover:text-paper"
            >
              {profile.email}
            </a>
            <button
              type="button"
              onClick={() => scrollTo("home", { duration: 1.4 })}
              className="inline-flex items-center gap-1.5 py-1.5 -my-1.5 text-sm text-paper/80 transition-colors duration-300 hover:text-gold"
            >
              Back to top
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          className="mt-10 overflow-hidden select-none md:mt-12"
          aria-hidden="true"
        >
          <p className="footer-wordmark flex items-baseline leading-[0.8] font-black tracking-[-0.055em] whitespace-nowrap text-paper uppercase">
            Om Kamboj
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-paper/10 pt-5 text-xs text-paper/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Om Kamboj. All rights reserved.</p>
          <p>Built with React, Tailwind CSS, GSAP and Three.js.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
