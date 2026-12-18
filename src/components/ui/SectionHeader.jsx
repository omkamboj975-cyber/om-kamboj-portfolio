import { Fragment, useMemo, useRef } from "react";
import { gsap, useGSAP } from "../../lib/gsap";
import { usePrefersReducedMotion } from "../../hooks/useMediaQuery";

/**
 * Numbered editorial section header with a per-character title reveal.
 *
 * `title` is an array of entries:
 *   - string: a word or phrase
 *   - { text, accent: true }: italic gold emphasis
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
      const root = rootRef.current;
      const heading = headingRef.current;
      if (!root || !heading) return;

      const chars = heading.querySelectorAll("[data-char]");
      const line = root.querySelector("[data-rail-line]");

      const tl = gsap.timeline({
        scrollTrigger: { trigger: heading, start: "top 86%", once: true },
      });

      if (line) {
        tl.fromTo(
          line,
          { scaleX: 0 },
          { scaleX: 1, duration: 1.1, ease: "power3.out", transformOrigin: "left center" },
          0,
        );
      }

      tl.fromTo(
        chars,
        { yPercent: 118, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.017,
          ease: "power4.out",
        },
        0.08,
      );
    },
    { scope: rootRef, dependencies: [reducedMotion, plainTitle], revertOnUpdate: true },
  );

  return (
    <div ref={rootRef} className={className}>
      <div className="section-rail flex items-center gap-4">
        <span className="section-rail-index eyebrow">{index}</span>
        <span
          data-rail-line
          className="section-rail-line h-px flex-1 origin-left"
          aria-hidden="true"
        />
        <span className="eyebrow text-right">{label}</span>
      </div>

      <div className="mt-7 grid gap-x-10 gap-y-6 md:mt-9 lg:grid-cols-12 lg:items-end">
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
                        className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom"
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
