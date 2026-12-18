import { Layers, Rocket, Sparkles, Zap } from "lucide-react";
import { services } from "../data/services";
import SectionHeader from "../components/ui/SectionHeader";

const ICONS = {
  layers: Layers,
  zap: Zap,
  sparkles: Sparkles,
  rocket: Rocket,
};

/**
 * "What I do" — four capabilities as sticky, stacked dark cards. On smaller
 * screens the cards fall back to a regular vertical stack so their content
 * always stays reachable.
 */
export function Services() {
  return (
    <section
      id="services"
      className="section-dark relative rounded-t-[2rem] pt-20 pb-16 md:rounded-t-[3rem] md:pt-28 md:pb-20 lg:pt-32"
    >
      <div className="container-x">
        <SectionHeader
          index="02"
          label="Services"
          title={["What I", { text: "do", accent: true }]}
          description="Four ways I help turn an idea into a product that holds up in production — not just in a demo."
        />
      </div>

      <div className="container-x mt-12 md:mt-16">
        <div className="relative">
          {services.map((service, index) => {
            const Icon = ICONS[service.icon] ?? Layers;

            return (
              <article
                key={service.index}
                className="group relative mb-5 overflow-hidden rounded-[1.75rem] border border-paper/10 bg-ink-card p-6 transition-colors duration-500 last:mb-0 hover:border-gold/25 sm:p-8 md:p-10 lg:sticky lg:mb-6 lg:p-12"
                style={{
                  top: `calc(5.25rem + ${index * 1.05}rem)`,
                  zIndex: index + 1,
                }}
              >
                {/* Decorative brass orbit + index watermark */}
                <div
                  className="pointer-events-none absolute -right-24 -bottom-32 h-72 w-72 rounded-full border border-gold/10"
                  aria-hidden="true"
                >
                  <div className="absolute inset-8 rounded-full border border-gold/[0.07]" />
                </div>
                <span
                  className="pointer-events-none absolute right-5 -bottom-5 text-[7.5rem] leading-none font-black tracking-tighter text-paper/[0.035] select-none sm:right-8 sm:text-[10rem]"
                  aria-hidden="true"
                >
                  {service.index}
                </span>

                <div className="relative grid gap-8 lg:grid-cols-12 lg:gap-10">
                  <div className="flex flex-col lg:col-span-7">
                    <div className="flex items-center justify-between gap-4">
                      <span className="eyebrow text-gold">
                        {service.index} / {String(services.length).padStart(2, "0")}
                      </span>
                      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/25 bg-gold/10 text-gold transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-105">
                        <Icon className="h-[1.15rem] w-[1.15rem]" aria-hidden="true" />
                      </span>
                    </div>

                    <h3 className="mt-7 text-[clamp(2rem,4.1vw,3.8rem)] leading-[1.02] font-light tracking-[-0.04em] text-paper md:mt-9">
                      {service.title}
                    </h3>

                    <p className="section-copy mt-4 max-w-xl text-[1.02rem] leading-[1.66]">
                      {service.summary}
                    </p>
                  </div>

                  <div className="flex flex-col justify-end lg:col-span-5">
                    <p className="eyebrow text-paper/60">In practice</p>
                    <ul className="mt-3.5 divide-y divide-paper/10 border-t border-paper/10">
                      {service.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 py-3 text-[0.94rem] leading-snug text-paper/80"
                        >
                          <span
                            className="mt-[0.5rem] h-1 w-1 shrink-0 rounded-full bg-gold"
                            aria-hidden="true"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Services;
