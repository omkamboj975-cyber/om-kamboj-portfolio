import { useCallback } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../data/projects";
import { useSmoothScroll } from "../hooks/useSmoothScroll";
import SectionHeader from "../components/ui/SectionHeader";
import ProjectIndex from "../components/work/ProjectIndex";
import {
  CompactProject,
  FeaturedProject,
} from "../components/work/ProjectCaseStudy";

export function Work() {
  const { scrollTo } = useSmoothScroll();

  const handleSelect = useCallback(
    (id) => {
      scrollTo(`project-${id}`, {
        duration: 1.3,
        offset: -12,
        updateHash: false,
      });
    },
    [scrollTo],
  );

  const featured = projects.find((project) => project.id === "vibetree") ?? projects[0];
  const supporting = projects.filter((project) => project.id !== featured.id);

  return (
    <section id="work" className="relative py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <SectionHeader
          index="04"
          label="Selected Work"
          title={["Selected", { text: "work.", accent: true }]}
          description="Three products shipped to real URLs — and the engineering decisions that hold them together."
        />

        <div className="mt-12 md:mt-16">
          <ProjectIndex projects={projects} onSelect={handleSelect} />
        </div>

        <div className="mt-16 md:mt-24">
          <FeaturedProject project={featured} />
        </div>

        {supporting.map((project, index) => (
          <div
            key={project.id}
            className={index === 0 ? "mt-20 md:mt-28" : "mt-16 md:mt-24"}
          >
            <CompactProject project={project} reversed={index === 1} />
          </div>
        ))}

        <div className="mt-16 flex flex-col gap-4 border-t border-ink/12 pt-6 sm:flex-row sm:items-center sm:justify-between md:mt-20">
          <p className="text-sm text-ink/60">
            More experiments, utilities and works-in-progress live on GitHub.
          </p>
          <a
            href="https://github.com/omkamboj975-cyber"
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline inline-flex items-center gap-1.5 self-start text-sm font-medium text-ink sm:self-auto"
          >
            Browse repositories
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Work;
