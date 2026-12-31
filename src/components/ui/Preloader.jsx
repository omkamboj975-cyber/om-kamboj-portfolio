import { useEffect, useRef } from "react";
import { gsap, useGSAP } from "../../lib/gsap";
import { markPreloaderSeen } from "../../lib/preloader";
import { useSmoothScroll } from "../../hooks/useSmoothScroll";

/**
 * Brief first-visit intro. Two layers lift away like a curtain and hand off to
 * the hero entrance animation. Skipped entirely for reduced motion or repeats.
 */
export function Preloader({ onReveal, onComplete }) {
  const rootRef = useRef(null);
  const panelRef = useRef(null);
  const curtainRef = useRef(null);
  const wordRef = useRef(null);
  const numRef = useRef(null);
  const barRef = useRef(null);
  const callbacksRef = useRef({ onReveal, onComplete });
  const { lockScroll, unlockScroll } = useSmoothScroll();

  useEffect(() => {
    callbacksRef.current = { onReveal, onComplete };
  }, [onReveal, onComplete]);

  useEffect(() => {
    lockScroll();
    return unlockScroll;
  }, [lockScroll, unlockScroll]);

  useGSAP(
    () => {
      const counter = { value: 0 };

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: () => {
          markPreloaderSeen();
          callbacksRef.current.onComplete?.();
        },
      });

      tl.fromTo(
        wordRef.current,
        { yPercent: 116 },
        { yPercent: 0, duration: 0.75, ease: "power4.out" },
        0.05,
      )
        .fromTo(
          panelRef.current.querySelectorAll("[data-fade]"),
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.5, stagger: 0.08 },
          0.1,
        )
        .to(
          counter,
          {
            value: 100,
            duration: 0.9,
            ease: "power2.inOut",
            onUpdate: () => {
              const value = Math.round(counter.value);
              if (numRef.current) {
                numRef.current.textContent = String(value).padStart(3, "0");
              }
              if (barRef.current) {
                barRef.current.style.transform = `scaleX(${value / 100})`;
              }
            },
          },
          0.1,
        )
        .to(
          panelRef.current,
          {
            yPercent: -100,
            duration: 0.78,
            ease: "power4.inOut",
            onStart: () => callbacksRef.current.onReveal?.(),
          },
          "+=0.1",
        )
        .to(
          curtainRef.current,
          { yPercent: -100, duration: 0.78, ease: "power4.inOut" },
          "<0.08",
        );
    },
    { scope: rootRef },
  );

  return (
    <div
      ref={rootRef}
      data-preloader
      className="fixed inset-0 z-[100] overflow-hidden"
      aria-hidden="true"
    >
      <div ref={curtainRef} className="absolute inset-0 bg-gold" />

      <div
        ref={panelRef}
        className="absolute inset-0 flex flex-col justify-between bg-ink px-5 py-5 text-paper sm:px-8 sm:py-7 lg:px-12 lg:py-9"
      >
        <div
          data-fade
          className="flex items-center justify-between text-[0.82rem] text-paper/60"
        >
          <span>Om Kamboj — Portfolio</span>
          <span>2026</span>
        </div>

        <div className="overflow-hidden pb-[0.06em] -mb-[0.06em]">
          <div
            ref={wordRef}
            className="flex flex-col text-[clamp(3.3rem,15.5vw,15.5rem)] leading-[0.82] font-black tracking-[-0.055em] uppercase will-change-transform sm:block"
          >
            <span>Om</span>{" "}
            <span className="text-gold">Kamboj</span>
          </div>
        </div>

        <div className="flex items-end justify-between gap-6">
          <div data-fade className="max-w-xs">
            <p className="text-[0.86rem] text-paper/65">Full-Stack Developer</p>
            <p className="mt-2 hidden font-serif text-[0.98rem] leading-snug italic text-paper/65 sm:block">
              Engineering ideas into products people use.
            </p>
          </div>

          <div data-fade className="flex items-baseline gap-1.5">
            <span
              ref={numRef}
              className="text-4xl leading-none font-light tracking-[-0.03em] text-paper tabular-nums sm:text-6xl"
            >
              000
            </span>
            <span className="font-serif text-2xl leading-none italic text-gold sm:text-3xl">
              %
            </span>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 h-[2px] bg-paper/10">
          <div
            ref={barRef}
            className="h-full w-full origin-left scale-x-0 bg-gold"
          />
        </div>
      </div>
    </div>
  );
}

export default Preloader;
