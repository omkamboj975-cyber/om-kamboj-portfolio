import { Lock, Maximize2 } from "lucide-react";

/**
 * Minimal browser chrome for real product screenshots. When `onClick` is
 * provided the viewport becomes a button that opens the lightbox.
 */
export function BrowserFrame({
  url,
  image,
  alt,
  label,
  onClick,
  className = "",
  eager = false,
}) {
  const imageNode = (
    <img
      key={image}
      src={image}
      alt={alt}
      width={1440}
      height={900}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className="lightbox-image h-full w-full object-cover object-top transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/frame:scale-[1.02]"
    />
  );

  return (
    <div
      className={`group/frame relative overflow-hidden rounded-2xl border border-ink/10 bg-ink shadow-[0_40px_90px_-42px_rgba(14,14,12,0.6)] ${className}`}
    >
      <div className="flex items-center gap-3 border-b border-paper/10 bg-ink-soft px-4 py-3">
        <span className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#b97364]" />
          <span className="h-2.5 w-2.5 rounded-full bg-gold" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#7e916f]" />
        </span>

        <span className="mx-auto flex min-w-0 max-w-[72%] items-center gap-1.5 rounded-full bg-paper/[0.07] px-3 py-1 font-mono text-[10px] tracking-wide text-paper/55">
          <Lock className="h-2.5 w-2.5 shrink-0" aria-hidden="true" />
          <span className="truncate">{url}</span>
        </span>

        {onClick ? (
          <Maximize2
            className="h-3.5 w-3.5 shrink-0 text-paper/60 transition-colors duration-300 group-hover/frame:text-gold"
            aria-hidden="true"
          />
        ) : (
          <span className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        )}
      </div>

      {onClick ? (
        <button
          type="button"
          onClick={onClick}
          className="browser-zoom block aspect-[16/10] w-full cursor-zoom-in overflow-hidden bg-ink text-left"
          aria-label={label ?? `Enlarge screenshot: ${alt}`}
        >
          {imageNode}
        </button>
      ) : (
        <div className="aspect-[16/10] overflow-hidden bg-ink">{imageNode}</div>
      )}
    </div>
  );
}

export default BrowserFrame;
