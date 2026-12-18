import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "../lib/gsap";
import { SmoothScrollContext } from "./smooth-scroll-context";
import { usePrefersReducedMotion } from "../hooks/useMediaQuery";

export function SmoothScrollProvider({ children }) {
  const reducedMotion = usePrefersReducedMotion();
  const lenisRef = useRef(null);
  const lockCountRef = useRef(0);
  const pendingScrollRef = useRef(null);
  const performScrollRef = useRef(null);
  const [lockCount, setLockCount] = useState(0);

  // Create one Lenis instance and drive it from GSAP's ticker so that
  // ScrollTrigger, pinning and smooth scrolling all share a single frame loop.
  useEffect(() => {
    if (reducedMotion) return undefined;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.6,
      autoRaf: false,
    });

    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    if (document.fonts?.ready) {
      document.fonts.ready.then(refresh).catch(() => {});
    }

    return () => {
      window.removeEventListener("load", refresh);
      gsap.ticker.remove(tick);
      lenis.off("scroll", ScrollTrigger.update);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  // Declarative scroll lock shared by the preloader, mobile menu and lightbox.
  // A scroll requested while a lock is held (for example a link inside the
  // mobile menu) is queued and played as soon as the lock is released, so it
  // is not cancelled by Lenis restarting or by `overflow: hidden`.
  useEffect(() => {
    lockCountRef.current = lockCount;
    const locked = lockCount > 0;
    const lenis = lenisRef.current;

    if (lenis) {
      if (locked) lenis.stop();
      else lenis.start();
    }

    if (!lenis) {
      document.documentElement.style.overflow = locked ? "hidden" : "";
    }

    if (!locked && pendingScrollRef.current) {
      const pending = pendingScrollRef.current;
      pendingScrollRef.current = null;
      performScrollRef.current?.(pending.target, pending.options);
    }

    return () => {
      if (!lenisRef.current) {
        document.documentElement.style.overflow = "";
      }
    };
  }, [lockCount, reducedMotion]);

  const lockScroll = useCallback(() => {
    setLockCount((count) => count + 1);
  }, []);

  const unlockScroll = useCallback(() => {
    setLockCount((count) => Math.max(0, count - 1));
  }, []);

  const scrollTo = useCallback(
    (target, options = {}) => {
      if (lockCountRef.current > 0) {
        pendingScrollRef.current = { target, options };
        return;
      }

      let element = target;

      if (typeof target === "string") {
        const id = target.replace(/^#/, "");
        element = document.getElementById(id);
      }

      if (!element) return;

      const lenis = lenisRef.current;
      const duration = options.duration ?? 1.25;
      const offset = options.offset ?? 0;

      if (lenis) {
        lenis.scrollTo(element, {
          offset,
          duration,
          force: options.force ?? true,
          immediate: Boolean(options.immediate),
        });
      } else {
        element.scrollIntoView({
          behavior: reducedMotion || options.immediate ? "auto" : "smooth",
          block: "start",
        });
      }

      if (options.updateHash !== false && element.id) {
        window.history.replaceState(null, "", `#${element.id}`);
      }
    },
    [reducedMotion],
  );

  useEffect(() => {
    performScrollRef.current = scrollTo;
  }, [scrollTo]);

  // Land on the right section when arriving through a shared deep link such
  // as /#work. Runs after the first layout so the target already exists.
  useEffect(() => {
    const rawHash = window.location.hash.slice(1);
    if (!rawHash) return undefined;

    let id = rawHash;
    try {
      id = decodeURIComponent(rawHash);
    } catch {
      // Keep the raw fragment when it is not valid percent-encoding.
    }

    const target = document.getElementById(id);
    if (!target) return undefined;

    const frame = window.requestAnimationFrame(() => {
      const lenis = lenisRef.current;
      if (lenis) {
        lenis.scrollTo(target, { offset: 0, immediate: true, force: true });
      } else {
        target.scrollIntoView({ behavior: "auto", block: "start" });
      }
    });

    return () => window.cancelAnimationFrame(frame);
  }, [reducedMotion]);

  const value = useMemo(
    () => ({ scrollTo, lockScroll, unlockScroll }),
    [scrollTo, lockScroll, unlockScroll],
  );

  return <SmoothScrollContext.Provider value={value}>{children}</SmoothScrollContext.Provider>;
}
