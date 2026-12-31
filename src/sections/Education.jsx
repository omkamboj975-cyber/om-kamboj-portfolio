import { useRef } from "react";
import { gsap, useGSAP } from "../lib/gsap";
import { usePrefersReducedMotion } from "../hooks/useMediaQuery";
import { achievements, educationEntries } from "../data/journey";
import SectionHeader from "../components/ui/SectionHeader";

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
    <section ref={sectionRef} id="education" className="section-pad relative">
      <div className="container-x">
        <SectionHeader
          index="06"
          label="Education & Achievements"
          title={["Learning, formally."]}
          description="Degrees, scores and a couple of milestones I'm proud of along the way."
        />

        <ol ref={educationRef} className="mt-12 border-t border-ink/12 md:mt-14">
          {educationEntries.map((entry, index) => (
            <li
              key={entry.institution}
              data-edu-row
              className="grid gap-4 border-b border-ink/12 py-7 md:py-9 lg:grid-cols-12 lg:items-start lg:gap-8"
            >
              <div className="lg:col-span-5">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                  <span className="font-serif text-[1.05rem] leading-none italic text-gold-deep">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {entry.current ? (
                    <span className="inline-flex items-center gap-1.5 text-[0.82rem] text-gold-deep">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-gold-deep"
                        aria-hidden="true"
                      />
                      In progress
                    </span>
                  ) : null}
                </div>
                <h3 className="mt-3 text-[clamp(1.55rem,2.5vw,2.25rem)] leading-[1.1] font-light tracking-[-0.03em] text-ink">
                  {entry.institution}
                </h3>
                {entry.location ? (
                  <p className="mt-1.5 text-sm text-ink/65">{entry.location}</p>
                ) : null}
              </div>

              <div className="lg:col-span-4">
                <p className="text-[0.97rem] text-ink">
                  {entry.qualification}
                </p>
                {entry.note ? (
                  <p className="section-copy mt-2 text-sm leading-[1.65]">
                    {entry.note}
                  </p>
                ) : null}
              </div>

              <div className="flex items-baseline justify-between gap-4 lg:col-span-3 lg:flex-col lg:items-end lg:justify-start lg:gap-2 lg:text-right">
                <span className="text-[clamp(1.5rem,2.2vw,2rem)] leading-none font-light tracking-[-0.02em] text-ink">
                  {entry.score}
                </span>
                {entry.period ? (
                  <span className="label text-ink/60">{entry.period}</span>
                ) : null}
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-16 md:mt-24">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-serif text-[1.05rem] leading-none italic text-gold-deep">
                Achievements
              </p>
              <h3 className="mt-3 max-w-2xl text-[clamp(1.7rem,2.9vw,2.5rem)] leading-[1.12] font-light tracking-[-0.03em] text-ink">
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
            className="mt-9 grid gap-x-8 gap-y-8 md:grid-cols-3"
          >
            {achievements.map((achievement) => (
              <article
                key={achievement.index}
                data-edu-card
                className="border-t border-ink/15 pt-4"
              >
                <p className="flex items-baseline gap-2.5">
                  <span className="font-serif text-[1rem] leading-none italic text-gold-deep">
                    {achievement.index}
                  </span>
                  <span className="label text-ink/60">{achievement.label}</span>
                </p>

                <h4 className="mt-3 text-[clamp(1.3rem,1.9vw,1.65rem)] leading-[1.2] font-light tracking-[-0.022em] text-ink">
                  {achievement.title}
                </h4>
                <p className="section-copy mt-2.5 text-[0.92rem] leading-[1.62]">
                  {achievement.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;
