import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "../../lib/gsap";
import { usePrefersReducedMotion } from "../../hooks/useMediaQuery";

/**
 * Infinite horizontal marquee. Duplicated track loops with GSAP and briefly
 * speeds up with scroll velocity; collapses to a static wrapped list under
 * prefers-reduced-motion.
 */
export function Marquee({
  items,
  className = "",
  itemClassName = "",
  separator = "—",
  speed = 110,
  ariaLabel = "Highlights",
}) {
  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;
      const track = trackRef.current;
      if (!track) return;

      const halfWidth = track.scrollWidth / 2;
      const duration = Math.max(18, halfWidth / speed);

      const tween = gsap.fromTo(
        track,
        { xPercent: 0 },
        { xPercent: -50, duration, ease: "none", repeat: -1 },
      );

      let resetTween;
      const trigger = ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const boost = gsap.utils.clamp(1, 4.5, 1 + Math.abs(self.getVelocity()) / 1600);
          tween.timeScale(boost);
          resetTween?.kill();
          resetTween = gsap.to(tween, { timeScale: 1, duration: 0.9, ease: "power2.out" });
        },
      });

      return () => {
        resetTween?.kill();
        trigger.kill();
        tween.kill();
      };
    },
    { scope: containerRef, dependencies: [reducedMotion, items, speed], revertOnUpdate: true },
  );

  const renderItems = (ariaHidden) => (
    <div
      className="flex shrink-0 items-center"
      aria-hidden={ariaHidden ? "true" : undefined}
    >
      {[0, 1].map((repeat) =>
        items.map((item, index) => (
          <span
            key={`${repeat}-${index}`}
            className={`flex shrink-0 items-center ${itemClassName}`}
          >
            <span className="whitespace-nowrap">{item}</span>
            <span
              className="mx-5 inline-block font-serif text-[0.9em] text-gold-deep sm:mx-8"
              aria-hidden="true"
            >
              {separator}
            </span>
          </span>
        )),
      )}
    </div>
  );

  if (reducedMotion) {
    return (
      <div
        ref={containerRef}
        className={className}
        role="group"
        aria-label={ariaLabel}
      >
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {items.map((item) => (
            <span key={item} className={`inline-flex items-center gap-5 ${itemClassName}`}>
              {item}
              <span className="text-[0.9em] text-gold-deep" aria-hidden="true">
                {separator}
              </span>
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`overflow-hidden ${className}`}
      role="group"
      aria-label={ariaLabel}
    >
      <div ref={trackRef} className="flex w-max will-change-transform">
        {renderItems(false)}
        {renderItems(true)}
      </div>
    </div>
  );
}

export default Marquee;
