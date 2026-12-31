import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Download, X } from "lucide-react";
import { navLinks, profile } from "../data/site";
import { useActiveSection } from "../hooks/useActiveSection";
import { useSmoothScroll } from "../hooks/useSmoothScroll";
import { SocialLinks } from "../components/ui/SocialLinks";

const SECTION_IDS = navLinks.map((link) => link.id);

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  const menuRef = useRef(null);
  const closeButtonRef = useRef(null);
  const lastScrollRef = useRef(0);
  const revealUntilRef = useRef(0);

  const active = useActiveSection(SECTION_IDS);
  const { scrollTo, lockScroll, unlockScroll } = useSmoothScroll();

  // Hide the bar while reading down, reveal it as soon as the user scrolls up.
  useEffect(() => {
    let frame = null;
    lastScrollRef.current = window.scrollY;

    const update = () => {
      frame = null;
      const y = window.scrollY;
      setScrolled(y > 28);

      if (open) {
        setHidden(false);
      } else if (performance.now() < revealUntilRef.current) {
        // Scrolls started from the navigation itself keep the bar in view, so
        // the active link (and keyboard focus) never lands off-screen.
        setHidden(false);
      } else if (y > lastScrollRef.current && y > 180) {
        setHidden(true);
      } else {
        setHidden(false);
      }

      lastScrollRef.current = y;
    };

    const onScroll = () => {
      if (frame === null) frame = window.requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (frame !== null) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [open]);

  // Lock scroll while the overlay is open, move focus in and restore it on close.
  useEffect(() => {
    if (!open) return undefined;

    const previous = document.activeElement;
    lockScroll();
    // Move focus once the overlay is visible; the visibility switch must not
    // animate on open or focus() lands on a still-hidden element.
    closeButtonRef.current?.focus({ preventScroll: true });

    return () => {
      unlockScroll();
      if (previous instanceof HTMLElement) {
        previous.focus({ preventScroll: true });
      }
    };
  }, [open, lockScroll, unlockScroll]);

  // Escape closes; Tab is trapped inside the dialog.
  useEffect(() => {
    if (!open) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        return;
      }

      if (event.key === "Tab") {
        const nodes = menuRef.current?.querySelectorAll(
          'a[href], button:not([disabled])',
        );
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
  }, [open]);

  // If the viewport grows into desktop while the overlay is open, close it so
  // the page does not stay scroll-locked behind a hidden dialog.
  useEffect(() => {
    if (!open) return undefined;
    const mql = window.matchMedia("(min-width: 1024px)");
    const onChange = (event) => {
      if (event.matches) setOpen(false);
    };
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [open]);

  const goTo = useCallback(
    (event, id) => {
      if (event) event.preventDefault();
      setOpen(false);
      setHidden(false);
      // Covers the queued scroll after the menu closes plus its 1.15s tween.
      revealUntilRef.current = performance.now() + 1600;
      scrollTo(id, { duration: 1.15 });
    },
    [scrollTo],
  );

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[60] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div
          className={`border-b transition-[background-color,border-color] duration-500 ${
            scrolled && !open
              ? "border-ink/10 bg-paper"
              : "border-transparent bg-transparent"
          }`}
        >
          <div className="container-x flex h-[4.5rem] items-center justify-between gap-5 md:h-20">
            <a
              href="#home"
              onClick={(event) => goTo(event, "home")}
              className="shrink-0 text-[1.05rem] leading-none font-black tracking-[-0.03em] uppercase"
              aria-label="Om Kamboj — back to top"
            >
              Om Kamboj
            </a>

            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="flex items-center gap-6 xl:gap-8">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      className="nav-link"
                      data-active={active === link.id}
                      aria-current={active === link.id ? "location" : undefined}
                      onClick={(event) => goTo(event, link.id)}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex shrink-0 items-center gap-3">
              <a
                href={profile.resumeUrl}
                download="Om_Kamboj_Resume.pdf"
                className="hidden items-center gap-1.5 py-2 -my-2 text-[0.85rem] text-ink/70 transition-colors duration-300 hover:text-ink sm:inline-flex"
                aria-label="Download Om Kamboj's resume (PDF)"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Resume
              </a>

              <a
                href="#contact"
                onClick={(event) => goTo(event, "contact")}
                className="btn btn-primary btn-sm hidden sm:inline-flex"
              >
                Let&apos;s talk
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => {
                  setHidden(false);
                  setOpen(true);
                }}
                className="inline-flex items-center gap-2.5 py-2 text-[0.88rem] text-ink transition-colors duration-300 hover:text-gold-deep lg:hidden"
                aria-expanded={open}
                aria-controls="site-menu"
                aria-haspopup="dialog"
              >
                Menu
                <span className="flex w-4 flex-col gap-[5px]" aria-hidden="true">
                  <span className="h-px w-full bg-current" />
                  <span className="h-px w-full bg-current" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Full-screen mobile / tablet menu */}
      <div
        id="site-menu"
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!open}
        inert={!open}
        className={`theme-dark fixed inset-0 z-[70] bg-ink text-paper lg:hidden ${
          open
            ? "visible opacity-100 [transition:opacity_500ms_cubic-bezier(0.16,1,0.3,1),visibility_0s]"
            : "pointer-events-none invisible opacity-0 [transition:opacity_500ms_cubic-bezier(0.16,1,0.3,1),visibility_0s_linear_500ms]"
        }`}
      >
        <div
          className={`absolute inset-0 flex flex-col overflow-y-auto transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            open ? "translate-y-0" : "-translate-y-5"
          }`}
        >
          <div className="container-x relative flex h-[4.5rem] shrink-0 items-center justify-between border-b border-paper/10 md:h-20">
            <span className="text-[1.05rem] leading-none font-black tracking-[-0.03em] text-paper uppercase">
              Om Kamboj
            </span>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setOpen(false)}
              className="icon-link"
              aria-label="Close menu"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile" className="container-x relative flex-1 py-7 sm:py-10">
            <ul>
              {navLinks.map((link, index) => (
                <li
                  key={link.id}
                  className={`border-b border-paper/10 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    open ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
                  }`}
                  style={{ transitionDelay: open ? `${120 + index * 40}ms` : "0ms" }}
                >
                  <a
                    href={`#${link.id}`}
                    onClick={(event) => goTo(event, link.id)}
                    className={`flex items-baseline gap-4 py-3 transition-colors duration-300 sm:gap-5 sm:py-4 ${
                      active === link.id ? "text-gold" : "text-paper hover:text-gold/80"
                    }`}
                    aria-current={active === link.id ? "location" : undefined}
                  >
                    <span className="w-7 shrink-0 font-serif text-[1.05rem] italic text-gold">
                      {link.index}
                    </span>
                    <span className="text-[clamp(2rem,8vw,3.4rem)] leading-[1.05] font-light tracking-[-0.03em]">
                      {link.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="container-x relative shrink-0 border-t border-paper/10 py-5 sm:py-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="label text-paper/60">Get in touch</p>
                <a
                  href={`mailto:${profile.email}`}
                  className="link-underline mt-1 inline-block text-base text-paper/85 sm:text-lg"
                >
                  {profile.email}
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <SocialLinks iconClassName="h-4 w-4" />
                <a
                  href={profile.resumeUrl}
                  download="Om_Kamboj_Resume.pdf"
                  className="btn btn-gold btn-sm"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Resume
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Navbar;
