import { useCallback, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP } from "../../lib/gsap";
import { usePrefersReducedMotion } from "../../hooks/useMediaQuery";

/**
 * Interactive project index. Hovering a row surfaces a preview card that
 * follows the cursor (desktop only); selecting a row scrolls to its case study.
 */
export function ProjectIndex({ projects, onSelect }) {
  const rootRef = useRef(null);
  const previewRef = useRef(null);
  const quickRef = useRef({ x: null, y: null });
  const visibleRef = useRef(false);
  const [activeIndex, setActiveIndex] = useState(null);
  const reducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;

      quickRef.current.x = gsap.quickTo(previewRef.current, "x", {
        duration: 0.55,
        ease: "power3",
      });
      quickRef.current.y = gsap.quickTo(previewRef.current, "y", {
        duration: 0.55,
        ease: "power3",
      });

      gsap.fromTo(
        "[data-work-row]",
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.09,
          ease: "power3.out",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top 82%",
            once: true,
          },
        },
      );
    },
    { scope: rootRef, dependencies: [reducedMotion] },
  );

  const handlePointerMove = useCallback(
    (event) => {
      const preview = previewRef.current;
      if (!preview) return;

      const x = event.clientX - preview.offsetWidth / 2;
      const y = event.clientY - preview.offsetHeight / 2 - 18;

      if (!visibleRef.current) {
        visibleRef.current = true;
        gsap.set(preview, { x, y });
      }

      if (reducedMotion || !quickRef.current.x) {
        preview.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      } else {
        quickRef.current.x(x);
        quickRef.current.y(y);
      }
    },
    [reducedMotion],
  );

  const handlePointerLeave = () => {
    visibleRef.current = false;
    setActiveIndex(null);
  };

  return (
    <div
      ref={rootRef}
      className="relative border-t border-ink/12"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="flex items-center justify-between gap-4 py-4">
        <p className="eyebrow text-ink/60">
          Project index — {String(projects.length).padStart(2, "0")} builds
        </p>
        <p className="eyebrow hidden items-center gap-2 text-ink/60 lg:inline-flex">
          <span className="h-1.5 w-1.5 rounded-full bg-gold-deep" aria-hidden="true" />
          Hover to preview · Select to open
        </p>
      </div>

      <ul className="border-t border-ink/12">
        {projects.map((project, index) => (
          <li key={project.id} data-work-row className="border-b border-ink/12">
            <button
              type="button"
              onClick={() => onSelect(project.id)}
              onPointerEnter={() => setActiveIndex(index)}
              onFocus={() => setActiveIndex(null)}
              className="group flex w-full items-center gap-4 py-6 text-left md:gap-6 md:py-8"
            >
              <span className="eyebrow w-6 shrink-0 text-gold-deep md:w-8">
                {project.index}
              </span>

              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span className="text-[clamp(2rem,4.6vw,4.4rem)] leading-[1] font-light tracking-[-0.045em] text-ink transition-[transform,color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2 group-hover:text-gold-deep">
                    {project.name}
                  </span>
                  <span className="eyebrow text-ink/60">{project.year}</span>
                  <span className="sr-only"> — open case study</span>
                </span>
                <span className="mt-2 block text-sm text-ink/60">
                  {project.indexCategory}
                </span>
              </span>

              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink/15 text-ink transition-all duration-500 group-hover:border-gold-deep group-hover:bg-gold-deep group-hover:text-paper sm:h-12 sm:w-12">
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            </button>
          </li>
        ))}
      </ul>

      {/* Cursor-following preview */}
      <div
        ref={previewRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-40 hidden w-[clamp(250px,23vw,350px)] transition-opacity duration-300 lg:block ${
          activeIndex !== null ? "opacity-100" : "opacity-0"
        }`}
      >
        <div
          className={`rotate-[-2.5deg] rounded-2xl border border-paper/15 bg-ink p-2 shadow-[0_30px_60px_-20px_rgba(14,14,12,0.55)] transition-transform duration-500 ${
            activeIndex !== null ? "scale-100" : "scale-90"
          }`}
        >
          <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-ink-soft">
            {projects.map((project, index) => (
              <img
                key={project.id}
                src={project.screenshots[0].src}
                alt=""
                width={1440}
                height={900}
                loading="eager"
                decoding="async"
                className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-300 ${
                  index === activeIndex ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>
          <div className="flex items-center justify-between px-2.5 py-2.5 text-paper">
            <span className="text-sm font-medium">
              {activeIndex !== null ? projects[activeIndex].name : ""}
            </span>
            <span className="eyebrow text-gold">
              {activeIndex !== null ? projects[activeIndex].index : ""}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectIndex;
