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
      className="section-pad-bottom relative"
    >
      <div className="container-x">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-t border-ink/12 pt-5">
          <span className="font-serif text-[1.05rem] leading-none italic text-gold-deep">
            Approach
          </span>
          <span className="text-sm text-ink/60">From idea to production</span>
        </div>

        <p
          ref={textRef}
          className="text-statement mt-8 max-w-[72rem] text-ink md:mt-10"
        >
          {words.map((word, index) => {
            const clean = word.replace(/[^\w]/g, "");
            const isAccent = ACCENT_WORDS.has(clean);

            return (
              <Fragment key={`${word}-${index}`}>
                <span
                  data-word
                  className={`inline-block will-change-[opacity] ${
                    isAccent ? "accent" : ""
                  }`}
                >
                  {word}
                </span>{" "}
              </Fragment>
            );
          })}
        </p>

        <div className="mt-10 flex flex-col gap-4 border-t border-ink/12 pt-5 sm:flex-row sm:items-baseline sm:justify-between md:mt-12">
          <p className="text-sm text-ink/65">
            Schema-first · Real-time by default · Built to ship
          </p>
          <ul className="dot-list text-sm text-ink/70">
            <li>
              <span className="mr-1.5 font-serif italic text-gold-deep">01</span>
              Model
            </li>
            <li>
              <span className="mr-1.5 font-serif italic text-gold-deep">02</span>
              Build
            </li>
            <li>
              <span className="mr-1.5 font-serif italic text-gold-deep">03</span>
              Ship
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Statement;
