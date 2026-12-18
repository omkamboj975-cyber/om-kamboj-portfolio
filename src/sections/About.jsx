import { useRef } from "react";
import { ArrowUpRight, Download } from "lucide-react";
import { gsap, useGSAP } from "../lib/gsap";
import { usePrefersReducedMotion } from "../hooks/useMediaQuery";
import { useSmoothScroll } from "../hooks/useSmoothScroll";
import { aboutFacts, aboutParagraphs } from "../data/about";
import { profile } from "../data/site";
import SectionHeader from "../components/ui/SectionHeader";

export function About() {
  const sectionRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const { scrollTo } = useSmoothScroll();

  useGSAP(
    () => {
      if (reducedMotion) return;

      gsap.fromTo(
        "[data-about-reveal]",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.09,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 64%",
            once: true,
          },
        },
      );
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  );

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-20 md:py-28 lg:py-32"
    >
      <div className="container-x">
        <SectionHeader
          index="01"
          label="About"
          title={["The whole stack,", { text: "end to end.", accent: true }]}
          description="Where I am right now, how I think about building software, and what I want to work on next."
        />

        <div className="mt-12 grid gap-10 md:mt-16 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Narrative — first in reading order, right column on desktop */}
          <div className="order-1 lg:order-2 lg:col-span-7 lg:pt-1">
            <p
              data-about-reveal
              className="text-[clamp(1.45rem,2.15vw,2.05rem)] leading-[1.32] font-light tracking-[-0.022em] text-ink text-pretty"
            >
              {aboutParagraphs[0]}
            </p>

            <div className="mt-6 space-y-5">
              {aboutParagraphs.slice(1).map((paragraph) => (
                <p
                  key={paragraph.slice(0, 24)}
                  data-about-reveal
                  className="text-prose section-copy max-w-[38rem]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div
              data-about-reveal
              className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-ink/12 pt-6"
            >
              <span className="eyebrow text-ink/60">Currently</span>
              <span className="inline-flex items-center gap-2.5 text-sm font-medium text-ink/85">
                <span className="status-dot" aria-hidden="true" />
                Open to SDE &amp; Full-Stack internships
              </span>
              <a
                href="#contact"
                onClick={(event) => {
                  event.preventDefault();
                  scrollTo("contact", { duration: 1.2 });
                }}
                className="link-underline ml-auto inline-flex items-center gap-1.5 text-sm font-medium text-ink"
              >
                Let&apos;s talk
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Profile snapshot card — decorative anchor, left column on desktop */}
          <div className="order-2 lg:order-1 lg:col-span-5">
            <aside
              data-about-reveal
              className="relative overflow-hidden rounded-[1.75rem] border border-ink/12 bg-paper-soft/70 p-6 sm:p-8"
              aria-label="Profile snapshot"
            >
              <div
                className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full border border-gold-deep/15"
                aria-hidden="true"
              >
                <div className="absolute inset-7 rounded-full border border-gold-deep/10" />
              </div>

              <div className="eyebrow relative flex items-center justify-between text-ink/60">
                <span>Profile</span>
                <span>Third year · 2026</span>
              </div>

              <div className="relative mt-8 flex items-end justify-between gap-4 border-b border-ink/10 pb-7">
                <div>
                  <p className="text-[clamp(4.25rem,7.5vw,6.5rem)] leading-[0.8] font-light tracking-[-0.07em] text-ink">
                    OK<span className="text-gold-deep">.</span>
                  </p>
                  <p className="mt-4 text-sm text-ink/60">
                    Om Kamboj — Full-Stack Developer
                  </p>
                </div>

                <div
                  className="hidden h-24 w-24 shrink-0 items-center justify-center rounded-full border border-gold-deep/30 bg-gold/10 sm:flex"
                  aria-hidden="true"
                >
                  <div className="text-center leading-none">
                    <span className="block font-mono text-[9px] tracking-[0.18em] text-gold-deep uppercase">
                      CGPA
                    </span>
                    <span className="mt-1.5 block font-mono text-xl tracking-tight text-gold-deep">
                      9.04
                    </span>
                  </div>
                </div>
              </div>

              <dl className="relative mt-2 divide-y divide-ink/10">
                {aboutFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="grid grid-cols-[5.5rem_1fr] gap-4 py-3.5 sm:grid-cols-[7rem_1fr]"
                  >
                    <dt className="eyebrow pt-1 text-ink/60">{fact.label}</dt>
                    <dd className="text-[0.95rem] leading-snug text-ink/85">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="relative mt-6 flex flex-wrap items-center gap-x-4 gap-y-3">
                <a
                  href={profile.resumeUrl}
                  download="Om_Kamboj_Resume.pdf"
                  className="btn btn-primary btn-sm"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Resume
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  className="link-underline text-sm text-ink/65 hover:text-ink"
                >
                  {profile.email}
                </a>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
