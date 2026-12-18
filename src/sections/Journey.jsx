import { useRef } from "react";
import { gsap, useGSAP } from "../lib/gsap";
import { usePrefersReducedMotion } from "../hooks/useMediaQuery";
import { journeyEntries } from "../data/journey";
import { principles } from "../data/services";
import SectionHeader from "../components/ui/SectionHeader";

export function Journey() {
  const sectionRef = useRef(null);
  const timelineRef = useRef(null);
  const principlesRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;

      const rows = timelineRef.current?.querySelectorAll("[data-journey-row]");
      if (rows && rows.length > 0) {
        gsap.fromTo(
          rows,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: timelineRef.current,
              start: "top 76%",
              once: true,
            },
          },
        );
      }

      const cards = principlesRef.current?.querySelectorAll("[data-principle]");
      if (cards && cards.length > 0) {
        gsap.fromTo(
          cards,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: principlesRef.current,
              start: "top 82%",
              once: true,
            },
          },
        );
      }
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  );

  return (
    <section
      ref={sectionRef}
      id="journey"
      className="relative py-20 md:py-28 lg:py-32"
    >
      <div className="container-x">
        <SectionHeader
          index="05"
          label="Development Journey"
          title={["How I got", { text: "here", accent: true }]}
          description="A short, honest timeline of what I've shipped so far — and what I'm sharpening next."
        />

        <ol ref={timelineRef} className="mt-12 border-t border-ink/12 md:mt-16">
          {journeyEntries.map((entry, index) => {
            const isNow = index === journeyEntries.length - 1;

            return (
              <li
                key={entry.title}
                data-journey-row
                className="group grid gap-4 border-b border-ink/12 py-8 md:py-10 lg:grid-cols-12 lg:gap-8"
              >
                <div className="lg:col-span-3">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`h-2 w-2 shrink-0 rounded-full transition-colors duration-300 group-hover:bg-gold-deep ${
                        isNow ? "bg-gold-deep" : "bg-ink/25"
                      }`}
                      aria-hidden="true"
                    />
                    <span className="eyebrow text-gold-deep">{entry.period}</span>
                  </div>
                  <p className="mt-2 pl-[1.15rem] text-sm text-ink/60">
                    {entry.role}
                  </p>
                </div>

                <div className="lg:col-span-4">
                  <h3 className="text-[clamp(1.7rem,2.8vw,2.6rem)] leading-[1.05] font-light tracking-[-0.035em] text-ink">
                    {entry.title}
                  </h3>
                </div>

                <div className="lg:col-span-5">
                  <p className="section-copy text-[0.98rem] leading-[1.68]">
                    {entry.body}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {entry.tags.map((tag) => (
                      <li key={tag} className="chip">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="mt-20 md:mt-28">
          <div className="flex flex-col gap-4 border-t border-ink/12 pt-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow text-gold-deep">How I build</p>
              <h3 className="mt-2 max-w-2xl text-[clamp(1.8rem,3.2vw,2.8rem)] leading-[1.08] font-light tracking-[-0.035em] text-ink">
                Four principles I keep coming back to.
              </h3>
            </div>
            <p className="section-copy max-w-sm text-sm leading-[1.65]">
              They show up in small decisions — an index here, a validation
              schema there — long before they become features.
            </p>
          </div>

          <div
            ref={principlesRef}
            className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {principles.map((principle) => (
              <article
                key={principle.index}
                data-principle
                className="flex flex-col rounded-2xl border border-ink/12 bg-paper-soft/55 p-5 transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-gold-deep/30 md:p-6"
              >
                <span className="eyebrow text-gold-deep">{principle.index}</span>
                <h4 className="mt-6 text-[1.25rem] leading-snug font-medium tracking-[-0.025em] text-ink">
                  {principle.title}
                </h4>
                <p className="section-copy mt-2.5 text-[0.9rem] leading-[1.62]">
                  {principle.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Journey;
