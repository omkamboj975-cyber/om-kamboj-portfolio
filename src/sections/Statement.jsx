import { Fragment, useMemo, useRef } from "react";
import { gsap, useGSAP } from "../lib/gsap";
import { usePrefersReducedMotion } from "../hooks/useMediaQuery";
import { statementLines } from "../data/about";

const ACCENT_WORDS = new Set(["ideas", "products", "schemas", "APIs", "interfaces"]);

/**
 * Kinetic scroll statement: words brighten one by one as the reader moves
 * through the section. Under reduced motion the full sentence is simply shown.
 */
export function Statement() {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  const words = useMemo(
    () => statementLines.join(" ").split(/\s+/).filter(Boolean),
    [],
  );

  useGSAP(
    () => {
      if (reducedMotion) return;
      const wordEls = textRef.current?.querySelectorAll("[data-word]");
      if (!wordEls || wordEls.length === 0) return;

      gsap.fromTo(
        wordEls,
        { opacity: 0.14 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.08,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 76%",
            end: "bottom 66%",
            scrub: 0.6,
          },
        },
      );
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  );

  return (
    <section
      ref={sectionRef}
      aria-label="How I approach building products"
      className="relative pb-20 md:pb-28 lg:pb-32"
    >
      <div className="container-x">
        <div className="section-rail flex items-center gap-4 border-t border-ink/12 pt-5">
          <span className="section-rail-index eyebrow">Approach</span>
          <span className="section-rail-line h-px flex-1" aria-hidden="true" />
          <span className="eyebrow">From idea to production</span>
        </div>

        <p
          ref={textRef}
          className="text-statement mt-9 max-w-[74rem] text-ink md:mt-12"
        >
          {words.map((word, index) => {
            const clean = word.replace(/[^\w]/g, "");
            const isAccent = ACCENT_WORDS.has(clean);

            return (
              <Fragment key={`${word}-${index}`}>
                <span
                  data-word
                  className={`inline-block will-change-[opacity] ${
                    isAccent ? "text-gold-deep italic" : ""
                  }`}
                >
                  {word}
                </span>{" "}
              </Fragment>
            );
          })}
        </p>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-ink/12 pt-5 md:mt-16">
          <p className="eyebrow text-ink/60">
            Schema-first · Real-time by default · Built to ship
          </p>
          <div className="flex flex-wrap gap-2">
            <span className="chip">01 — Model</span>
            <span className="chip">02 — Build</span>
            <span className="chip">03 — Ship</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Statement;
