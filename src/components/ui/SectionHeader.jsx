import { Fragment, useMemo, useRef } from "react";
import { gsap, useGSAP } from "../../lib/gsap";
import { usePrefersReducedMotion } from "../../hooks/useMediaQuery";

/**
 * Editorial section header: a quiet index + label line, a large display title
 * with an optional serif-italic accent, and an optional standfirst.
 *
 * `title` is an array of entries:
 *   - string: a word or phrase
 *   - { text, accent: true }: serif italic emphasis
 *   - { br: true }: manual line break
 */
export function SectionHeader({ index, label, title, description, className = "" }) {
  const rootRef = useRef(null);
  const headingRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  const { plainTitle, tokens } = useMemo(() => {
    const out = [];
    const plainParts = [];
    let key = 0;

    for (const entry of title) {
      if (typeof entry === "object" && entry?.br) {
        out.push({ type: "br", key: `br-${key++}` });
        plainParts.push(" ");
        continue;
      }

      const text = typeof entry === "string" ? entry : entry.text;
      const accent = typeof entry === "object" && Boolean(entry.accent);
      plainParts.push(text);

      const words = text.split(" ").filter(Boolean);
      words.forEach((word) => {
        out.push({ type: "word", word, accent, key: `w-${key++}` });
      });
    }

    return { plainTitle: plainParts.join(" ").replace(/\s+/g, " ").trim(), tokens: out };
  }, [title]);

  useGSAP(
    () => {
      if (reducedMotion) return;
      const heading = headingRef.current;
      if (!heading) return;

      const chars = heading.querySelectorAll("[data-char]");

      gsap.fromTo(
        chars,
        { yPercent: 118, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.017,
          ease: "power4.out",
          scrollTrigger: { trigger: heading, start: "top 86%", once: true },
        },
      );
    },
    { scope: rootRef, dependencies: [reducedMotion, plainTitle], revertOnUpdate: true },
  );

  return (
    <div ref={rootRef} className={className}>
      <div className="flex items-baseline gap-3">
        <span className="section-index font-serif text-[1.02rem] leading-none italic">
          {index}
        </span>
        <span className="label section-copy">{label}</span>
      </div>

      <div className="mt-5 grid gap-x-10 gap-y-5 md:mt-6 lg:grid-cols-12 lg:items-end">
        <h2
          ref={headingRef}
          aria-label={plainTitle}
          className="text-display lg:col-span-8"
        >
          <span aria-hidden="true">
            {tokens.map((token) => {
              if (token.type === "br") {
                return <br key={token.key} className="hidden sm:block" />;
              }

              return (
                <Fragment key={token.key}>
                  <span
                    className={`inline-block whitespace-nowrap align-bottom ${
                      token.accent ? "accent" : ""
                    }`}
                  >
                    {Array.from(token.word).map((char, charIndex) => (
                      <span
                        key={charIndex}
                        className={`inline-block overflow-hidden align-bottom ${
                          token.accent
                            ? "pb-[0.22em] -mb-[0.22em]"
                            : "pb-[0.16em] -mb-[0.16em]"
                        }`}
                      >
                        <span data-char className="inline-block will-change-transform">
                          {char}
                        </span>
                      </span>
                    ))}
                  </span>{" "}
                </Fragment>
              );
            })}
          </span>
        </h2>

        {description ? (
          <div className="lg:col-span-4 lg:pb-2">
            <p className="section-copy text-prose max-w-md lg:ml-auto">{description}</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default SectionHeader;
