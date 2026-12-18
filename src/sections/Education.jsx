import { useRef } from "react";
import { Code2, GraduationCap, Trophy } from "lucide-react";
import { gsap, useGSAP } from "../lib/gsap";
import { usePrefersReducedMotion } from "../hooks/useMediaQuery";
import { achievements, educationEntries } from "../data/journey";
import SectionHeader from "../components/ui/SectionHeader";

const ICONS = {
  code: Code2,
  trophy: Trophy,
  graduation: GraduationCap,
};

export function Education() {
  const sectionRef = useRef(null);
  const educationRef = useRef(null);
  const achievementsRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;

      const rows = educationRef.current?.querySelectorAll("[data-edu-row]");
      if (rows && rows.length > 0) {
        gsap.fromTo(
          rows,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: educationRef.current,
              start: "top 78%",
              once: true,
            },
          },
        );
      }

      const cards = achievementsRef.current?.querySelectorAll("[data-edu-card]");
      if (cards && cards.length > 0) {
        gsap.fromTo(
          cards,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: achievementsRef.current,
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
      id="education"
      className="relative py-20 md:py-28 lg:py-32"
    >
      <div className="container-x">
        <SectionHeader
          index="06"
          label="Education & Achievements"
          title={["Learning,", { text: "formally.", accent: true }]}
          description="Degrees, scores and a couple of milestones I'm proud of along the way."
        />

        <ol ref={educationRef} className="mt-12 border-t border-ink/12 md:mt-16">
          {educationEntries.map((entry, index) => (
            <li
              key={entry.institution}
              data-edu-row
              className="grid gap-4 border-b border-ink/12 py-7 md:py-9 lg:grid-cols-12 lg:items-start lg:gap-8"
            >
              <div className="lg:col-span-5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="eyebrow text-gold-deep">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {entry.current ? (
                    <span className="eyebrow inline-flex items-center gap-1.5 rounded-full border border-gold-deep/25 bg-gold/10 px-2.5 py-1 text-[10px] text-gold-deep">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-gold-deep"
                        aria-hidden="true"
                      />
                      In progress
                    </span>
                  ) : null}
                </div>
                <h3 className="mt-3 text-[clamp(1.65rem,2.6vw,2.35rem)] leading-[1.08] font-light tracking-[-0.035em] text-ink">
                  {entry.institution}
                </h3>
                {entry.location ? (
                  <p className="mt-1.5 text-sm text-ink/60">{entry.location}</p>
                ) : null}
              </div>

              <div className="lg:col-span-4">
                <p className="text-[0.98rem] font-medium text-ink/85">
                  {entry.qualification}
                </p>
                {entry.note ? (
                  <p className="section-copy mt-2 text-sm leading-[1.65]">
                    {entry.note}
                  </p>
                ) : null}
              </div>

              <div className="flex items-baseline justify-between gap-4 lg:col-span-3 lg:flex-col lg:items-end lg:justify-start lg:gap-2 lg:text-right">
                <span className="text-[clamp(1.6rem,2.4vw,2.2rem)] leading-none font-light tracking-[-0.03em] text-ink">
                  {entry.score}
                </span>
                {entry.period ? (
                  <span className="eyebrow text-ink/60">{entry.period}</span>
                ) : null}
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-16 md:mt-24">
          <div className="flex flex-col gap-4 border-t border-ink/12 pt-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow text-gold-deep">Achievements</p>
              <h3 className="mt-2 max-w-2xl text-[clamp(1.8rem,3.2vw,2.8rem)] leading-[1.08] font-light tracking-[-0.035em] text-ink">
                A few moments worth noting.
              </h3>
            </div>
            <p className="section-copy max-w-sm text-sm leading-[1.65]">
              Proof that consistency outside the classroom matters as much as
              the marks inside it.
            </p>
          </div>

          <div
            ref={achievementsRef}
            className="mt-8 grid gap-4 md:grid-cols-3"
          >
            {achievements.map((achievement) => {
              const Icon = ICONS[achievement.icon] ?? Trophy;

              return (
                <article
                  key={achievement.index}
                  data-edu-card
                  className="section-dark group relative flex flex-col overflow-hidden rounded-[1.6rem] bg-ink p-6 text-paper md:p-7"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="eyebrow text-gold">
                      {achievement.index} / {achievement.label}
                    </span>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/25 bg-gold/10 text-gold transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-105">
                      <Icon className="h-[1.05rem] w-[1.05rem]" aria-hidden="true" />
                    </span>
                  </div>

                  <h4 className="mt-12 text-[clamp(1.5rem,2.3vw,2rem)] leading-[1.1] font-light tracking-[-0.03em] text-paper">
                    {achievement.title}
                  </h4>
                  <p className="section-copy mt-3 text-[0.94rem] leading-[1.62]">
                    {achievement.body}
                  </p>

                  <span
                    className="pointer-events-none absolute -right-14 -bottom-20 h-48 w-48 rounded-full border border-gold/10 transition-transform duration-700 group-hover:scale-110"
                    aria-hidden="true"
                  />
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;
