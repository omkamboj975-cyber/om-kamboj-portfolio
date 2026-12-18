import { useEffect, useState } from "react";

/**
 * Tracks which section is currently in the reader's focus band.
 * Returns "home" when the hero is in view.
 */
export function useActiveSection(sectionIds) {
  const [active, setActive] = useState("home");

  useEffect(() => {
    let frame = null;

    const update = () => {
      frame = null;
      const marker = window.scrollY + window.innerHeight * 0.38;
      const doc = document.documentElement;
      const atBottom = window.scrollY + window.innerHeight >= doc.scrollHeight - 4;

      if (atBottom) {
        setActive(sectionIds[sectionIds.length - 1]);
        return;
      }

      let current = "home";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) current = id;
      }
      setActive(current);
    };

    const onScroll = () => {
      if (frame === null) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      if (frame !== null) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [sectionIds]);

  return active;
}
