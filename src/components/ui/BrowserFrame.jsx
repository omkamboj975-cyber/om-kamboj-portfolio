import { Lock, Maximize2 } from "lucide-react";

/**
 * Quiet browser chrome for real product screenshots. When `onClick` is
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
      className="lightbox-image h-full w-full object-cover object-top"
    />
  );

  return (
    <div
      className={`group/frame relative overflow-hidden rounded-[4px] border border-ink/15 bg-ink ${className}`}
    >
      <div className="flex items-center gap-3 border-b border-paper/10 bg-ink-soft px-4 py-2.5">
        <span className="flex min-w-0 items-center gap-1.5 text-[0.78rem] text-paper/65">
          <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
          <span className="truncate">{url}</span>
        </span>

        {onClick ? (
          <Maximize2
            className="ml-auto h-3.5 w-3.5 shrink-0 text-paper/60 transition-colors duration-300 group-hover/frame:text-gold"
            aria-hidden="true"
          />
        ) : (
          <span className="ml-auto h-3.5 w-3.5 shrink-0" aria-hidden="true" />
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
