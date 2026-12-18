import { useCallback, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useSmoothScroll } from "../../hooks/useSmoothScroll";

/**
 * Accessible screenshot gallery rendered in a portal. Mount it conditionally:
 * presence means open. Handles scroll lock, focus trap, Escape and arrow keys.
 */
export function Lightbox({ shots, index, title, liveUrl, onClose, onNavigate }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const { lockScroll, unlockScroll } = useSmoothScroll();

  const shot = shots[index];
  const total = shots.length;

  const go = useCallback(
    (direction) => {
      onNavigate((index + direction + total) % total);
    },
    [index, onNavigate, total],
  );

  // Lock scrolling, move focus into the dialog and restore it on close.
  useEffect(() => {
    const previous = document.activeElement;
    lockScroll();
    closeRef.current?.focus();

    return () => {
      unlockScroll();
      if (previous instanceof HTMLElement) previous.focus();
    };
  }, [lockScroll, unlockScroll]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "ArrowRight" && total > 1) {
        event.preventDefault();
        go(1);
        return;
      }

      if (event.key === "ArrowLeft" && total > 1) {
        event.preventDefault();
        go(-1);
        return;
      }

      if (event.key === "Tab") {
        const nodes = dialogRef.current?.querySelectorAll("a[href], button:not([disabled])");
        if (!nodes || nodes.length === 0) return;
        const focusable = Array.from(nodes);
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [go, onClose, total]);

  const handleBackdrop = (event) => {
    if (event.target === event.currentTarget) onClose();
  };

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${title} screenshots`}
      className="theme-dark fixed inset-0 z-[120] flex flex-col bg-ink/95 text-paper backdrop-blur-md"
    >
      <div className="flex items-center justify-between gap-4 border-b border-paper/10 px-5 py-4 sm:px-8">
        <div className="min-w-0">
          <p className="eyebrow text-gold">{title}</p>
          <p className="mt-1 truncate text-sm text-paper/60">
            {shot.label} — {String(index + 1).padStart(2, "0")} /{" "}
            {String(total).padStart(2, "0")}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          {liveUrl ? (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-light btn-sm hidden sm:inline-flex"
            >
              Open live site
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : null}

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="icon-link"
            aria-label="Close screenshot viewer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        className="relative flex min-h-0 flex-1 items-center justify-center px-4 py-5 sm:px-20 sm:py-8"
        onClick={handleBackdrop}
      >
        {total > 1 ? (
          <button
            type="button"
            onClick={() => go(-1)}
            className="icon-link absolute left-2 top-1/2 z-10 -translate-y-1/2 bg-ink/60 backdrop-blur-sm sm:left-6"
            aria-label="Previous screenshot"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : null}

        <figure
          className="flex min-h-0 max-w-full flex-col items-center gap-4"
          onClick={(event) => event.stopPropagation()}
        >
          <img
            key={shot.src}
            src={shot.src}
            alt={shot.alt}
            width={1440}
            height={900}
            className="lightbox-image max-h-[64vh] w-auto max-w-full rounded-xl border border-paper/10 object-contain shadow-2xl"
          />
          <figcaption className="max-w-2xl px-2 text-center" aria-live="polite">
            <p className="text-sm text-paper/80">{shot.caption}</p>
            <p className="eyebrow mt-2 text-[10px] text-paper/60">
              Use ← → to browse · Esc to close
            </p>
          </figcaption>
        </figure>

        {total > 1 ? (
          <button
            type="button"
            onClick={() => go(1)}
            className="icon-link absolute right-2 top-1/2 z-10 -translate-y-1/2 bg-ink/60 backdrop-blur-sm sm:right-6"
            aria-label="Next screenshot"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : null}
      </div>
    </div>,
    document.body,
  );
}

export default Lightbox;
