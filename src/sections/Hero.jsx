import { useRef } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  MousePointer2,
} from "lucide-react";
import { gsap, useGSAP } from "../lib/gsap";
import { usePrefersReducedMotion } from "../hooks/useMediaQuery";
import { useSmoothScroll } from "../hooks/useSmoothScroll";
import { heroMeta, profile } from "../data/site";
import HeroVisual from "../components/hero/HeroVisual";
import SocialLinks from "../components/ui/SocialLinks";

function TitleLine({ text }) {
  return (
    <span className="block overflow-hidden pb-[0.045em] -mb-[0.045em]">
      <span className="inline-flex">
        {Array.from(text).map((char, index) => (
          <span
            key={`${char}-${index}`}
            data-hero-char
            className="inline-block will-change-transform"
          >
            {char}
          </span>
        ))}
      </span>
    </span>
  );
}

export function Hero({ ready = true }) {
  const sectionRef = useRef(null);
  const visualRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const { scrollTo } = useSmoothScroll();

  useGSAP(
    () => {
      if (!ready || reducedMotion) return;

      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.fromTo(
        "[data-hero-top]",
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.08, ease: "power3.out" },
        0,
      )
        .fromTo(
          "[data-hero-char]",
          { yPercent: 118, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 1.15, stagger: 0.055 },
          0.08,
        )
        .fromTo(
          visualRef.current,
          { opacity: 0, scale: 0.9, y: 24 },
          { opacity: 1, scale: 1, y: 0, duration: 1.45, ease: "power3.out" },
          0.18,
        )
        .fromTo(
          "[data-hero-copy]",
          { y: 26, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, stagger: 0.08, ease: "power3.out" },
          0.4,
        )
        .fromTo(
          "[data-hero-meta]",
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
          0.7,
        );
    },
    { scope: sectionRef, dependencies: [ready, reducedMotion], revertOnUpdate: true },
  );

  const handleNav = (event, id) => {
    event.preventDefault();
    scrollTo(id, { duration: 1.2 });
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative isolate flex min-h-[100svh] flex-col overflow-x-clip pt-[4.5rem] md:pt-20"
    >
      <div className="container-x relative flex flex-1 flex-col pt-5 pb-5 md:pt-8 md:pb-6">
        {/* Top rail */}
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
          <p data-hero-top className="eyebrow text-ink/60">
            Full-Stack Developer
            <span className="mx-1.5 text-gold-deep" aria-hidden="true">
              ·
            </span>
            B.Tech CSE, Chitkara University
          </p>
          <p
            data-hero-top
            className="eyebrow inline-flex items-center gap-2.5 text-ink/70"
          >
            <span className="status-dot" aria-hidden="true" />
            {profile.availability}
          </p>
        </div>

        {/* Main composition */}
        <div className="mt-5 grid flex-1 content-start gap-y-5 sm:mt-7 lg:grid-cols-12 lg:items-start lg:gap-x-8 xl:gap-x-10">
          {/* Artwork — first on small screens, right column on desktop */}
          <div className="order-1 flex flex-col items-center gap-3 lg:order-none lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:items-end">
            <div
              ref={visualRef}
              className="relative aspect-square h-[220px] w-[68vw] max-w-[320px] will-change-transform sm:h-[290px] sm:max-w-[380px] lg:h-auto lg:w-full lg:max-w-[470px]"
            >
              <HeroVisual />
            </div>
            {!reducedMotion ? (
              <p
                data-hero-copy
                className="eyebrow hidden items-center gap-2 text-ink/60 lg:inline-flex"
              >
                <MousePointer2 className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
                Move your cursor — the orbit follows
              </p>
            ) : null}
          </div>

          {/* Name + introduction */}
          <div className="order-2 lg:order-none lg:col-span-7 lg:col-start-1 lg:row-start-1">
            <h1 className="text-hero text-ink" aria-label="Om Kamboj">
              <span aria-hidden="true">
                <TitleLine text="OM" />
                <TitleLine text="KAMBOJ" />
              </span>
            </h1>

            <div className="mt-6 max-w-[35rem] lg:mt-7">
              <p data-hero-copy className="text-subheading text-ink">
                Engineering ideas into{" "}
                <span className="text-gold-deep italic">
                  products people use.
                </span>
              </p>

              <p
                data-hero-copy
                className="section-copy mt-4 max-w-[33rem] text-[1.02rem] leading-[1.66]"
              >
                Third-year Computer Science student at Chitkara University,
                building full-stack products end to end — from MongoDB schemas
                and Express APIs to real-time React interfaces.
              </p>

              <div
                data-hero-copy
                className="mt-6 flex flex-wrap items-center gap-3 lg:mt-7"
              >
                <a
                  href="#work"
                  onClick={(event) => handleNav(event, "work")}
                  className="btn btn-primary"
                >
                  View projects
                  <ArrowDown className="icon-drop h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#contact"
                  onClick={(event) => handleNav(event, "contact")}
                  className="btn btn-outline"
                >
                  Contact me
                  <ArrowUpRight className="icon-shift h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <div
                data-hero-copy
                className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3"
              >
                <SocialLinks />
                <span
                  className="hidden h-6 w-px bg-ink/15 sm:block"
                  aria-hidden="true"
                />
                <a
                  href={profile.resumeUrl}
                  download="Om_Kamboj_Resume.pdf"
                  className="group inline-flex items-center gap-2 text-sm font-medium text-ink/75 transition-colors duration-300 hover:text-ink"
                >
                  <Download
                    className="h-4 w-4 text-gold-deep transition-transform duration-300 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                  Download resume
                  <span className="eyebrow text-[10px] text-ink/60">PDF</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Fact strip */}
        <div
          data-hero-meta
          className="mt-8 grid grid-cols-2 gap-x-5 gap-y-4 border-t border-ink/12 pt-5 sm:grid-cols-4 lg:mt-9"
        >
          {heroMeta.map((item) => (
            <div key={item.label} className="flex flex-col gap-1">
              <span className="eyebrow text-ink/60">{item.label}</span>
              <span className="text-[0.95rem] font-medium tracking-[-0.01em] text-ink/85">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;
