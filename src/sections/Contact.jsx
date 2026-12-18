import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Download } from "lucide-react";
import { gsap, useGSAP } from "../lib/gsap";
import { usePrefersReducedMotion } from "../hooks/useMediaQuery";
import { profile } from "../data/site";
import SectionHeader from "../components/ui/SectionHeader";
import SocialLinks from "../components/ui/SocialLinks";

export function Contact() {
  const sectionRef = useRef(null);
  const timeoutRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(
    () => () => {
      window.clearTimeout(timeoutRef.current);
    },
    [],
  );

  useGSAP(
    () => {
      if (reducedMotion) return;
      const items = sectionRef.current?.querySelectorAll("[data-contact-reveal]");
      if (!items || items.length === 0) return;

      gsap.fromTo(
        items,
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.09,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 62%",
            once: true,
          },
        },
      );
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="section-dark relative rounded-t-[2rem] pt-20 md:rounded-t-[3rem] md:pt-28 lg:pt-32"
    >
      <div className="container-x">
        <SectionHeader
          index="07"
          label="Contact"
          title={[
            "Let's build",
            { br: true },
            "something",
            { text: "worth shipping.", accent: true },
          ]}
          description="Have a role, a project or an idea worth exploring? I'd love to hear about it."
        />

        <div className="mt-12 grid gap-10 border-t border-paper/12 pt-10 md:mt-16 md:pt-12 lg:grid-cols-12 lg:gap-12">
          <div data-contact-reveal className="lg:col-span-7">
            <p className="eyebrow text-gold">Say hello</p>
            <a
              href={`mailto:${profile.email}`}
              className="group mt-4 block text-[clamp(1.5rem,4vw,3.9rem)] leading-[1.08] font-light tracking-[-0.035em] break-all text-paper sm:break-normal"
            >
              <span className="link-underline">{profile.email}</span>
              <ArrowUpRight
                className="ml-2 inline-block h-[0.62em] w-[0.62em] text-gold transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                aria-hidden="true"
              />
            </a>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopy}
                className="btn btn-outline-light btn-sm"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {copied ? "Email copied" : "Copy email"}
              </button>
              <a
                href={`mailto:${profile.email}`}
                className="btn btn-gold btn-sm"
              >
                Write an email
                <ArrowUpRight className="icon-shift h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <span role="status" aria-live="polite" className="sr-only">
                {copied ? "Email address copied to clipboard" : ""}
              </span>
            </div>
          </div>

          <div data-contact-reveal className="lg:col-span-5">
            <p className="text-[1.14rem] leading-[1.68] font-light text-paper/85">
              I&apos;m currently looking for SDE and full-stack internship
              opportunities. Whether you&apos;re a recruiter with a role, a
              developer who wants to compare notes on real-time systems, or a
              team looking for an extra pair of hands — my inbox is open.
            </p>

            <div className="mt-7 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-paper/12 pt-6">
              <div>
                <p className="eyebrow text-paper/60">Location</p>
                <p className="mt-2 text-sm text-paper/80">{profile.location}</p>
              </div>
              <div>
                <p className="eyebrow text-paper/60">Availability</p>
                <p className="mt-2 inline-flex items-center gap-2 text-sm text-paper/80">
                  <span className="status-dot" aria-hidden="true" />
                  Open to internships
                </p>
              </div>
            </div>

            <div
              data-contact-reveal
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <SocialLinks />
              <a
                href={profile.resumeUrl}
                download="Om_Kamboj_Resume.pdf"
                className="btn btn-outline-light btn-sm"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Resume
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
