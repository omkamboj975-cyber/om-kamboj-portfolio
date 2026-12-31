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
    <section ref={sectionRef} id="journey" className="section-pad relative">
      <div className="container-x">
        <SectionHeader
          index="05"
          label="Development Journey"
          title={["How I got here"]}
          description="A short, honest timeline of what I've shipped so far — and what I'm sharpening next."
        />

        <ol ref={timelineRef} className="mt-12 border-t border-ink/12 md:mt-14">
          {journeyEntries.map((entry, index) => {
            const isNow = index === journeyEntries.length - 1;

            return (
              <li
                key={entry.title}
                data-journey-row
                className="grid gap-3 border-b border-ink/12 py-8 md:py-9 lg:grid-cols-12 lg:gap-8"
              >
                <div className="lg:col-span-3">
                  <p
                    className={`font-serif text-[1.08rem] leading-none italic ${
                      isNow ? "text-gold-deep" : "text-ink/70"
                    }`}
                  >
                    {entry.period}
                  </p>
                  <p className="mt-2 text-sm text-ink/65">{entry.role}</p>
                </div>

                <div className="lg:col-span-4">
                  <h3 className="text-[clamp(1.55rem,2.5vw,2.3rem)] leading-[1.1] font-light tracking-[-0.03em] text-ink">
                    {entry.title}
                  </h3>
                </div>

                <div className="lg:col-span-5">
                  <p className="section-copy text-[0.97rem] leading-[1.68]">
                    {entry.body}
                  </p>
                  <ul className="dot-list mt-3.5 text-[0.86rem] leading-[1.6] text-ink/65">
                    {entry.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="mt-16 md:mt-24">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-serif text-[1.05rem] leading-none italic text-gold-deep">
                How I build
              </p>
              <h3 className="mt-3 max-w-2xl text-[clamp(1.7rem,2.9vw,2.5rem)] leading-[1.12] font-light tracking-[-0.03em] text-ink">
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
            className="mt-9 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4"
          >
            {principles.map((principle) => (
              <article
                key={principle.index}
                data-principle
                className="border-t border-ink/15 pt-4"
              >
                <span className="font-serif text-[1rem] leading-none italic text-gold-deep">
                  {principle.index}
                </span>
                <h4 className="mt-3 text-[1.18rem] leading-snug tracking-[-0.015em] text-ink">
                  {principle.title}
                </h4>
                <p className="section-copy mt-2 text-[0.9rem] leading-[1.62]">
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
