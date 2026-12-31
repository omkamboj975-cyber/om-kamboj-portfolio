import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import ProjectScreens from "./ProjectScreens";

function StackList({ stack }) {
  return (
    <ul className="dot-list text-[0.9rem] leading-[1.7] text-ink/75">
      {stack.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function ProjectLinks({ project, small = false }) {
  const size = small ? " btn-sm" : "";

  return (
    <div className="flex flex-wrap items-center gap-3">
      <a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`btn btn-primary${size}`}
      >
        Visit live site
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </a>
      <a
        href={project.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`btn btn-outline${size}`}
      >
        <FaGithub className="h-4 w-4" aria-hidden="true" />
        View source
      </a>
    </div>
  );
}

/** Full-width case study for the primary project (Vibetree). */
export function FeaturedProject({ project }) {
  return (
    <article id={`project-${project.id}`} className="scroll-mt-24">
      <div className="border-t border-ink/12 pt-8 md:pt-10">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-ink/65">
              <span className="font-serif text-[1.08rem] leading-none italic text-gold-deep">
                {project.index}
              </span>
              <span>Featured build</span>
              <span className="hidden h-3 w-px bg-ink/20 sm:block" aria-hidden="true" />
              <span>{project.timeline}</span>
              <span className="hidden h-3 w-px bg-ink/20 sm:block" aria-hidden="true" />
              <span>{project.subtitle}</span>
            </div>

            <h3 className="mt-4 text-[clamp(2.8rem,6vw,5.4rem)] leading-[0.95] font-light tracking-[-0.045em] text-ink">
              {project.name}
            </h3>
            <p className="mt-3 font-serif text-[1.2rem] leading-snug italic text-ink/65">
              {project.tagline}
            </p>
          </div>

          <div className="lg:pb-2">
            <ProjectLinks project={project} />
          </div>
        </div>

        <div className="mt-8 md:mt-10">
          <ProjectScreens project={project} eager />
        </div>

        <div className="mt-12 grid gap-10 xl:mt-14 xl:grid-cols-12 xl:gap-12">
          <div className="xl:col-span-5">
            <h4 className="font-serif text-[1.18rem] leading-none italic text-gold-deep">
              Overview
            </h4>
            <div className="mt-4 max-w-[44rem] space-y-4">
              {project.overview.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 24)}
                  className="text-prose section-copy"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-7">
              <p className="label text-ink/60">Stack</p>
              <div className="mt-2">
                <StackList stack={project.stack} />
              </div>
            </div>

            <p className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm text-ink/72">
              <span className="label text-ink/60">Role</span>
              <span>{project.role}</span>
            </p>
          </div>

          <div className="xl:col-span-7">
            <h4 className="font-serif text-[1.18rem] leading-none italic text-gold-deep">
              Highlights
            </h4>
            <div className="mt-4 grid gap-x-8 gap-y-6 md:grid-cols-3">
              {project.highlights.map((highlight, index) => (
                <div
                  key={highlight.title}
                  className="border-t border-ink/15 pt-4"
                >
                  <span className="label text-ink/60">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h5 className="mt-2.5 text-[1.06rem] leading-snug tracking-[-0.012em] text-ink">
                    {highlight.title}
                  </h5>
                  <p className="section-copy mt-2 text-[0.9rem] leading-[1.62]">
                    {highlight.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <h4 className="font-serif text-[1.18rem] leading-none italic text-gold-deep">
                Under the hood
              </h4>
              <ol className="mt-4 divide-y divide-ink/10 border-t border-ink/15">
                {project.underTheHood.map((note, index) => (
                  <li
                    key={note.slice(0, 24)}
                    className="grid grid-cols-[1.75rem_1fr] gap-4 py-3.5"
                  >
                    <span className="label pt-0.5 text-ink/60">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[0.92rem] leading-[1.66] text-ink/72">
                      {note}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

/** Alternating two-column case study for supporting projects. */
export function CompactProject({ project, reversed = false }) {
  const isTeam = Boolean(project.teamNote);

  return (
    <article
      id={`project-${project.id}`}
      className="scroll-mt-24 border-t border-ink/12 pt-12 md:pt-16"
    >
      <div className="grid gap-9 lg:grid-cols-12 lg:items-center lg:gap-12 xl:gap-16">
        <div
          className={`order-1 ${
            reversed
              ? "lg:order-2 lg:col-span-7"
              : "lg:order-1 lg:col-span-7"
          }`}
        >
          <ProjectScreens project={project} />
        </div>

        <div
          className={`order-2 ${
            reversed
              ? "lg:order-1 lg:col-span-5"
              : "lg:order-2 lg:col-span-5"
          }`}
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-ink/65">
            <span className="font-serif text-[1.08rem] leading-none italic text-gold-deep">
              {project.index}
            </span>
            <span>{project.year}</span>
            <span className="hidden h-3 w-px bg-ink/20 sm:block" aria-hidden="true" />
            <span>{project.timeline}</span>
            <span className="hidden h-3 w-px bg-ink/20 sm:block" aria-hidden="true" />
            <span>{isTeam ? "Team of 4" : "Solo build"}</span>
          </div>

          <h3 className="mt-4 text-[clamp(2.4rem,4.7vw,4.2rem)] leading-[0.98] font-light tracking-[-0.045em] text-ink">
            {project.name}
          </h3>
          <p className="mt-2.5 font-serif text-[1.1rem] leading-snug italic text-ink/65">
            {project.subtitle} — {project.tagline}
          </p>

          <p className="text-prose section-copy mt-4">{project.overview[0]}</p>

          {isTeam ? (
            <div className="mt-5 border-y border-ink/12 py-4 text-sm leading-[1.65] text-ink/75">
              <span className="mr-1.5 font-serif text-[1.03rem] italic text-gold-deep">
                Team project.
              </span>
              {project.teamNote}
            </div>
          ) : null}

          {project.highlights ? (
            <div className="mt-6 border-t border-ink/12 pt-5">
              <h4 className="font-serif text-[1.15rem] leading-none italic text-gold-deep">
                What makes it interesting
              </h4>
              <ul className="mt-4 space-y-3.5">
                {project.highlights.map((highlight, index) => (
                  <li
                    key={highlight.title}
                    className="grid grid-cols-[1.75rem_1fr] gap-2.5"
                  >
                    <span className="label pt-0.5 text-ink/60">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="text-[0.93rem] leading-[1.62] text-ink/72">
                      <span className="text-ink">{highlight.title}.</span>{" "}
                      {highlight.body}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {project.contributions ? (
            <div className="mt-6 border-t border-ink/12 pt-5">
              <h4 className="font-serif text-[1.15rem] leading-none italic text-gold-deep">
                What I worked on
              </h4>
              <ul className="mt-4 space-y-2.5">
                {project.contributions.map((item) => (
                  <li
                    key={item.slice(0, 18)}
                    className="grid grid-cols-[1rem_1fr] gap-2 text-[0.93rem] leading-[1.62] text-ink/72"
                  >
                    <span
                      className="mt-[0.6rem] h-1 w-1 rounded-full bg-gold-deep"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="mt-6 border-t border-ink/12 pt-5">
            <p className="label text-ink/60">Stack</p>
            <div className="mt-2">
              <StackList stack={project.stack} />
            </div>
          </div>

          <div className="mt-7">
            <ProjectLinks project={project} small />
          </div>
        </div>
      </div>
    </article>
  );
}
