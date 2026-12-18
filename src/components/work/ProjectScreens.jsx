import { useCallback, useRef, useState } from "react";
import { Maximize2 } from "lucide-react";
import BrowserFrame from "../ui/BrowserFrame";
import Lightbox from "../ui/Lightbox";

/**
 * Browser-framed screenshots with keyboard-accessible tabs, a lightbox
 * viewer, and state synced between the two.
 */
export function ProjectScreens({ project, eager = false }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const tabRefs = useRef([]);

  const total = project.screenshots.length;
  const active = project.screenshots[activeIndex];
  const host = project.liveUrl
    .replace(/^https?:\/\//, "")
    .replace(/\/$/, "");

  const openLightbox = () => setLightboxIndex(activeIndex);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const handleLightboxNavigate = useCallback((nextIndex) => {
    setLightboxIndex(nextIndex);
    setActiveIndex(nextIndex);
  }, []);

  const handleTabKeyDown = (event) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const next = (activeIndex + direction + total) % total;
    setActiveIndex(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div>
      <div
        role="tabpanel"
        id={`shots-panel-${project.id}`}
        aria-labelledby={`shots-tab-${project.id}-${activeIndex}`}
      >
        <BrowserFrame
          url={host}
          image={active.src}
          alt={active.alt}
          onClick={openLightbox}
          label={`Open ${project.name} screenshot in viewer: ${active.alt}`}
          eager={eager}
        />
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-5 gap-y-3">
        <div
          role="tablist"
          aria-label={`${project.name} screenshots`}
          className="flex flex-wrap items-center gap-2"
          onKeyDown={handleTabKeyDown}
        >
          {project.screenshots.map((shot, index) => {
            const selected = index === activeIndex;

            return (
              <button
                key={shot.label}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={`shots-tab-${project.id}-${index}`}
                aria-selected={selected}
                aria-controls={`shots-panel-${project.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveIndex(index)}
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[0.78rem] font-medium transition-all duration-300 ${
                  selected
                    ? "border-ink bg-ink text-paper"
                    : "border-ink/15 text-ink/60 hover:border-ink/40 hover:text-ink"
                }`}
              >
                <span
                  className={`font-mono text-[10px] tracking-wider ${
                    selected ? "text-gold" : "text-ink/60"
                  }`}
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                {shot.label}
              </button>
            );
          })}
        </div>

        <p className="hidden items-center gap-1.5 text-[0.78rem] font-medium text-ink/60 sm:inline-flex">
          <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
          Select the image to enlarge
        </p>
      </div>

      {lightboxIndex !== null ? (
        <Lightbox
          shots={project.screenshots}
          index={lightboxIndex}
          title={project.name}
          liveUrl={project.liveUrl}
          onClose={closeLightbox}
          onNavigate={handleLightboxNavigate}
        />
      ) : null}
    </div>
  );
}

export default ProjectScreens;
