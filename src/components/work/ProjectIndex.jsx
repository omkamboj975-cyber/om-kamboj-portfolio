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
      <div className="flex items-baseline justify-between gap-4 py-4">
        <p className="label text-ink/60">
          Project index — {String(projects.length).padStart(2, "0")} builds
        </p>
        <p className="hidden font-serif text-[0.98rem] leading-none italic text-ink/65 lg:inline-block">
          Hover to preview, select to open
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
              <span className="w-7 shrink-0 font-serif text-[1.02rem] leading-none italic text-gold-deep md:w-9">
                {project.index}
              </span>

              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span className="text-[clamp(1.9rem,4.2vw,3.9rem)] leading-[1.02] font-light tracking-[-0.035em] text-ink transition-colors duration-300 group-hover:text-gold-deep">
                    {project.name}
                  </span>
                  <span className="label text-ink/60">{project.year}</span>
                  <span className="sr-only"> — open case study</span>
                </span>
                <span className="mt-1.5 block text-sm text-ink/65">
                  {project.indexCategory}
                </span>
              </span>

              <ArrowUpRight
                className="h-5 w-5 shrink-0 text-ink/45 transition-colors duration-300 group-hover:text-gold-deep"
                aria-hidden="true"
              />
            </button>
          </li>
        ))}
      </ul>

      {/* Cursor-following preview */}
      <div
        ref={previewRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-40 hidden w-[clamp(240px,22vw,320px)] transition-opacity duration-300 lg:block ${
          activeIndex !== null ? "opacity-100" : "opacity-0"
        }`}
      >
        <div
          className={`overflow-hidden rounded-[4px] border border-ink/15 bg-ink shadow-[0_24px_48px_-26px_rgba(14,14,12,0.5)] transition-transform duration-300 ${
            activeIndex !== null ? "scale-100" : "scale-95"
          }`}
        >
          <div className="relative aspect-[16/10] bg-ink-soft">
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
        </div>
      </div>
    </div>
  );
}

export default ProjectIndex;
