import { useRef } from "react";
import { gsap, useGSAP } from "../lib/gsap";
import { usePrefersReducedMotion } from "../hooks/useMediaQuery";
import { coreCS, skillGroups } from "../data/skills";
import SectionHeader from "../components/ui/SectionHeader";
import TechIcon from "../components/ui/TechIcon";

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
      className="section-dark relative rounded-b-[2rem] border-t border-paper/10 pb-20 md:rounded-b-[3rem] md:pb-28"
    >
      <div className="container-x pt-20 md:pt-24 lg:pt-28">
        <SectionHeader
          index="03"
          label="Toolkit"
          title={["Technical", { text: "skills", accent: true }]}
          description="The stack I reach for, grouped by where it shows up in a product — no percentages, no buzzword bingo."
        />

        <div
          ref={gridRef}
          className="mt-12 grid gap-x-10 md:mt-16 md:grid-cols-2 xl:grid-cols-3 xl:gap-x-12"
        >
          {skillGroups.map((group) => (
            <article
              key={group.index}
              data-skill-group
              className="group flex flex-col border-t border-paper/12 py-7 md:py-9"
            >
              <div className="flex items-baseline justify-between gap-4">
                <span className="eyebrow text-gold">{group.index}</span>
                <span className="eyebrow text-paper/60">
                  {String(group.skills.length).padStart(2, "0")} items
                </span>
              </div>

              <h3 className="mt-4 text-[1.7rem] leading-tight font-light tracking-[-0.03em] text-paper transition-colors duration-500 group-hover:text-gold md:text-[1.9rem]">
                {group.title}
              </h3>

              <p className="section-copy mt-2.5 text-[0.95rem] leading-[1.62]">
                {group.description}
              </p>

              <ul className="mt-6 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li key={skill} className="chip">
                    <TechIcon name={skill} className="h-3.5 w-3.5 text-gold" />
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-paper/10 bg-paper/[0.03] px-5 py-5 sm:flex-row sm:items-center sm:justify-between md:px-7">
          <p className="eyebrow shrink-0 text-gold">Core CS fundamentals</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-paper/70">
            {coreCS.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span
                  className="h-1 w-1 shrink-0 rounded-full bg-gold"
                  aria-hidden="true"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Skills;
