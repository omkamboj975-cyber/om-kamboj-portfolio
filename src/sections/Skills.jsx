import { useRef } from "react";
import { gsap, useGSAP } from "../lib/gsap";
import { usePrefersReducedMotion } from "../hooks/useMediaQuery";
import { coreCS, skillGroups } from "../data/skills";
import SectionHeader from "../components/ui/SectionHeader";

/**
 * Technical skills grouped by where they show up in a product. No progress
 * bars, no percentages — just the tools and the context they belong to.
 */
export function Skills() {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;
      const groups = gridRef.current?.querySelectorAll("[data-skill-group]");
      if (!groups || groups.length === 0) return;

      gsap.fromTo(
        groups,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 84%",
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
      id="skills"
      className="section-dark relative border-t border-paper/10 pb-20 md:pb-28 lg:pb-32"
    >
      <div className="container-x pt-16 md:pt-20 lg:pt-24">
        <SectionHeader
          index="03"
          label="Toolkit"
          title={["Technical skills"]}
          description="The stack I reach for, grouped by where it shows up in a product — no percentages, no buzzword bingo."
        />

        <div
          ref={gridRef}
          className="mt-12 grid gap-x-10 md:mt-14 md:grid-cols-2 xl:grid-cols-3 xl:gap-x-12"
        >
          {skillGroups.map((group) => (
            <article
              key={group.index}
              data-skill-group
              className="flex flex-col border-t border-paper/15 py-7 md:py-8"
            >
              <span className="font-serif text-[1.05rem] leading-none italic text-gold">
                {group.index}
              </span>

              <h3 className="mt-4 text-[1.6rem] leading-tight font-light tracking-[-0.025em] text-paper md:text-[1.75rem]">
                {group.title}
              </h3>

              <p className="section-copy mt-2.5 text-[0.95rem] leading-[1.62]">
                {group.description}
              </p>

              <ul className="dot-list mt-5 text-[0.92rem] leading-[1.6] text-paper/85">
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-paper/15 pt-6 sm:flex-row sm:items-baseline sm:gap-8">
          <p className="shrink-0 text-sm text-gold">Core CS fundamentals</p>
          <ul className="dot-list text-sm text-paper/75">
            {coreCS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Skills;
