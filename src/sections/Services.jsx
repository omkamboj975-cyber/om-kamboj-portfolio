import { services } from "../data/services";
import SectionHeader from "../components/ui/SectionHeader";

/**
 * "What I do" — four capabilities as sticky, full-width rows on desktop.
 * Every row pins at the same offset so the next one slides over it; on
 * smaller screens they fall back to a plain vertical stack.
 */
export function Services() {
  return (
    <section id="services" className="section-dark relative pt-20 md:pt-28 lg:pt-32">
      <div className="container-x">
        <SectionHeader
          index="02"
          label="Services"
          title={["What I do"]}
          description="Four ways I help turn an idea into a product that holds up in production — not just in a demo."
        />
      </div>

      <div className="container-x mt-12 md:mt-16">
        <div className="relative">
          {services.map((service, index) => (
            <article
              key={service.index}
              className="relative border-t border-paper/15 bg-ink pt-8 pb-10 md:pt-10 md:pb-12 lg:sticky lg:top-[5.25rem]"
              style={{ zIndex: index + 1 }}
            >
              <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-5">
                  <span className="font-serif text-[1.08rem] leading-none italic text-gold">
                    {service.index}
                  </span>
                  <h3 className="mt-4 text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.05] font-light tracking-[-0.03em] text-paper">
                    {service.title}
                  </h3>
                </div>

                <div className="lg:col-span-7">
                  <p className="max-w-xl text-[1.04rem] leading-[1.66] text-paper/80">
                    {service.summary}
                  </p>

                  <div className="mt-6">
                    <p className="label text-paper/60">In practice</p>
                    <ul className="mt-2.5 grid gap-x-10 sm:grid-cols-2">
                      {service.items.map((item) => (
                        <li
                          key={item}
                          className="border-t border-paper/12 py-3 text-[0.94rem] leading-snug text-paper/80"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
