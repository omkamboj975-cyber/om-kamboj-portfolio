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
    <section ref={sectionRef} id="about" className="section-pad relative">
      <div className="container-x">
        <SectionHeader
          index="01"
          label="About"
          title={["The whole stack,", { text: "end to end.", accent: true }]}
          description="Where I am right now, how I think about building software, and what I want to work on next."
        />

        <div className="mt-12 grid gap-12 md:mt-14 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Narrative — first in reading order, right column on desktop */}
          <div className="order-1 lg:order-2 lg:col-span-7">
            <p
              data-about-reveal
              className="text-[clamp(1.4rem,2.05vw,1.95rem)] leading-[1.34] font-light tracking-[-0.02em] text-ink text-pretty"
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
              className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-ink/12 pt-5"
            >
              <span className="label text-ink/60">Currently</span>
              <span className="inline-flex items-center gap-2.5 text-sm text-ink/85">
                <span className="status-dot" aria-hidden="true" />
                Open to SDE &amp; Full-Stack internships
              </span>
              <a
                href="#contact"
                onClick={(event) => {
                  event.preventDefault();
                  scrollTo("contact", { duration: 1.2 });
                }}
                className="link-underline ml-auto inline-flex items-center gap-1.5 text-sm text-ink"
              >
                Let&apos;s talk
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Profile colophon — open editorial column, left on desktop */}
          <div className="order-2 lg:order-1 lg:col-span-5">
            <aside data-about-reveal aria-label="Profile snapshot">
              <div className="flex items-baseline justify-between gap-4 border-b border-ink/15 pb-3">
                <span className="label text-ink/60">Profile</span>
                <span className="label text-ink/60">Third year · 2026</span>
              </div>

              <div className="mt-7 flex items-end justify-between gap-6">
                <div>
                  <p className="text-[clamp(4rem,7vw,5.75rem)] leading-[0.82] font-light tracking-[-0.06em] text-ink">
                    OK
                  </p>
                  <p className="mt-4 text-sm text-ink/65">
                    Om Kamboj — Full-Stack Developer
                  </p>
                </div>

                <div className="shrink-0 text-right">
                  <p className="font-serif text-[clamp(2.4rem,3.6vw,3.15rem)] leading-[0.9] italic text-gold-deep">
                    9.04
                  </p>
                  <p className="label mt-2 text-ink/60">CGPA, out of 10</p>
                </div>
              </div>

              <dl className="mt-7 divide-y divide-ink/10 border-t border-ink/15">
                {aboutFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="grid grid-cols-[5.5rem_1fr] gap-4 py-3.5 sm:grid-cols-[7.5rem_1fr]"
                  >
                    <dt className="label pt-0.5 text-ink/60">{fact.label}</dt>
                    <dd className="text-[0.95rem] leading-snug text-ink/85">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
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
                  className="link-underline text-sm text-ink/68 hover:text-ink"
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
