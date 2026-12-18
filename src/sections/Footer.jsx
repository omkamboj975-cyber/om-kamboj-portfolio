import { ArrowUp } from "lucide-react";
import { profile } from "../data/site";
import { useSmoothScroll } from "../hooks/useSmoothScroll";
import SocialLinks from "../components/ui/SocialLinks";

export function Footer() {
  const { scrollTo } = useSmoothScroll();
  const year = new Date().getFullYear();

  return (
    <footer className="section-dark relative overflow-hidden pt-12 pb-7 md:pt-16 md:pb-9">
      <div className="container-x">
        <div className="flex flex-col gap-8 border-t border-paper/12 pt-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow text-gold">Thanks for scrolling</p>
            <p className="mt-4 max-w-md text-[1.45rem] leading-[1.3] font-light tracking-[-0.02em] text-paper">
              Let&apos;s make something people want to come back to.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
            <a
              href={`mailto:${profile.email}`}
              className="link-underline text-sm text-paper/70 hover:text-paper"
            >
              {profile.email}
            </a>
            <SocialLinks iconClassName="h-4 w-4" />
            <button
              type="button"
              onClick={() => scrollTo("home", { duration: 1.4 })}
              className="btn btn-outline-light btn-sm"
            >
              Back to top
              <ArrowUp className="icon-shift h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-10 overflow-hidden select-none md:mt-14" aria-hidden="true">
          <p className="footer-wordmark flex items-baseline leading-[0.8] font-black tracking-[-0.055em] whitespace-nowrap text-paper uppercase">
            Om Kamboj<span className="text-gold">.</span>
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-paper/10 pt-5 text-xs text-paper/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Om Kamboj. All rights reserved.</p>
          <p>Designed &amp; built with React, Tailwind CSS, GSAP and Three.js.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
