import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import ProjectScreens from "./ProjectScreens";
import TechIcon from "../ui/TechIcon";

function StackList({ stack }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {stack.map((item) => (
        <li key={item} className="chip">
          <TechIcon name={item} className="h-3.5 w-3.5 text-gold-deep" />
          {item}
        </li>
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
        <ArrowUpRight className="icon-shift h-4 w-4" aria-hidden="true" />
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
            <div className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-2 text-ink/60">
              <span className="text-gold-deep">
                {project.index} / Featured build
              </span>
              <span className="hidden h-px w-6 bg-ink/20 sm:block" aria-hidden="true" />
              <span>{project.timeline}</span>
              <span className="hidden h-px w-6 bg-ink/20 sm:block" aria-hidden="true" />
              <span>{project.subtitle}</span>
            </div>

            <h3 className="mt-4 text-[clamp(3.4rem,8vw,7.5rem)] leading-[0.88] font-light tracking-[-0.055em] text-ink">
              {project.name}
              <span className="text-gold-deep">.</span>
            </h3>
            <p className="mt-3 text-lg text-ink/60 italic">{project.tagline}</p>
          </div>

          <div className="lg:pb-2">
            <ProjectLinks project={project} />
          </div>
        </div>

        <div className="mt-8 md:mt-10">
          <ProjectScreens project={project} eager />
        </div>

        <div className="mt-12 grid gap-10 xl:mt-16 xl:grid-cols-12 xl:gap-12">
          <div className="xl:col-span-5">
            <p className="eyebrow text-gold-deep">Overview</p>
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
              <p className="eyebrow text-ink/60">Stack</p>
              <div className="mt-3">
                <StackList stack={project.stack} />
              </div>
            </div>

            <p className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm text-ink/65">
              <span className="eyebrow text-ink/60">Role</span>
              <span>{project.role}</span>
            </p>
          </div>

          <div className="xl:col-span-7">
            <p className="eyebrow text-gold-deep">Highlights</p>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {project.highlights.map((highlight, index) => (
                <div
                  key={highlight.title}
                  className="rounded-2xl border border-ink/12 bg-paper-soft/65 p-5"
                >
                  <span className="eyebrow text-gold-deep">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h4 className="mt-3 text-[1.12rem] leading-snug font-medium tracking-[-0.02em] text-ink">
                    {highlight.title}
                  </h4>
                  <p className="section-copy mt-2.5 text-[0.9rem] leading-[1.62]">
                    {highlight.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-[1.5rem] bg-ink p-6 text-paper sm:p-7 lg:mt-8 lg:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="eyebrow text-gold">Under the hood</p>
                <span className="eyebrow text-paper/60">Engineering notes</span>
              </div>
              <ul className="mt-5 space-y-4">
                {project.underTheHood.map((note) => (
                  <li
                    key={note.slice(0, 24)}
                    className="flex gap-3.5 text-[0.93rem] leading-[1.66] text-paper/78"
                  >
                    <span
                      className="mt-[0.62rem] h-1 w-1 shrink-0 rounded-full bg-gold"
                      aria-hidden="true"
                    />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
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
          <div className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-2 text-ink/60">
            <span className="text-gold-deep">
              {project.index} / {project.year}
            </span>
            <span className="hidden h-px w-6 bg-ink/20 sm:block" aria-hidden="true" />
            <span>{project.timeline}</span>
            <span className="hidden h-px w-6 bg-ink/20 sm:block" aria-hidden="true" />
            <span>{isTeam ? "Team of 4" : "Solo build"}</span>
          </div>

          <h3 className="mt-4 text-[clamp(2.8rem,5.2vw,4.8rem)] leading-[0.9] font-light tracking-[-0.055em] text-ink">
            {project.name}
            <span className="text-gold-deep">.</span>
          </h3>
          <p className="mt-2.5 text-base text-ink/60 italic">
            {project.subtitle} — {project.tagline}
          </p>

          <p className="text-prose section-copy mt-4">{project.overview[0]}</p>

          {isTeam ? (
            <div className="mt-4 rounded-2xl border border-gold-deep/20 bg-gold/10 px-4 py-3.5 text-sm leading-relaxed text-ink/80">
              <span className="eyebrow mr-2 text-gold-deep">Team project</span>
              {project.teamNote}
            </div>
          ) : null}

          {project.highlights ? (
            <div className="mt-6 border-t border-ink/12 pt-5">
              <p className="eyebrow text-gold-deep">
                What makes it interesting
              </p>
              <ul className="mt-4 space-y-3.5">
                {project.highlights.map((highlight, index) => (
                  <li
                    key={highlight.title}
                    className="grid grid-cols-[1.75rem_1fr] gap-2.5"
                  >
                    <span className="eyebrow pt-1 text-ink/60">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="text-[0.93rem] leading-[1.62] text-ink/70">
                      <span className="font-medium text-ink">
                        {highlight.title}.
                      </span>{" "}
                      {highlight.body}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {project.contributions ? (
            <div className="mt-6 border-t border-ink/12 pt-5">
              <p className="eyebrow text-gold-deep">What I worked on</p>
              <ul className="mt-4 space-y-2.5">
                {project.contributions.map((item) => (
                  <li
                    key={item.slice(0, 18)}
                    className="flex gap-3 text-[0.93rem] leading-[1.6] text-ink/75"
                  >
                    <span
                      className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-gold-deep"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="mt-6">
            <p className="eyebrow text-ink/60">Stack</p>
            <div className="mt-3">
              <StackList stack={project.stack} />
            </div>
          </div>

          <div className="mt-6">
            <ProjectLinks project={project} small />
          </div>
        </div>
      </div>
    </article>
  );
}
