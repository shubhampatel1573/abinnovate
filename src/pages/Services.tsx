import { AnimatedHeadline } from '../components/AnimatedHeadline';
import { ActionButton } from '../components/Button';
import { SectionIndicator } from '../components/SectionIndicator';
import { ServiceItem } from '../components/ServiceItem';
import { servicesData } from '../data/services';

export function Services() {
  return (
    <div>
      {/* Main Two-Column Editorial Services Layout matching reference */}
      <section className="pt-10 sm:pt-14 lg:pt-16 pb-16 lg:pb-24">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-start gap-6 lg:gap-10">
            <SectionIndicator active="01" className="pt-10 shrink-0" />

            <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left Sticky Column */}
              <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
                <AnimatedHeadline
                  lines={['Our', 'services.']}
                  className="text-[50px] sm:text-[62px] lg:text-[68px]"
                />

                <p className="text-[13px] sm:text-[14px] leading-relaxed text-[#333333] max-w-[300px]">
                  Everything you need to build, grow and scale your digital presence.
                </p>

                <div className="pt-1 flex flex-wrap items-center gap-5">
                  <ActionButton to="/get-a-quote" variant="link" icon="right">
                    Get a Free Quote
                  </ActionButton>
                </div>

                <div className="pt-4 border-t border-[#E5E7EB] max-w-[290px] space-y-2">
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-[#666666]">
                    How We Engage
                  </p>
                  <p className="text-[12px] text-[#666666] leading-relaxed">
                    Select any service to inspect deliverables, technical capabilities, and stack details.
                  </p>
                </div>
              </div>

              {/* Right Minimalist 6-Service Hairline Grid */}
              <div className="lg:col-span-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 border-t border-l border-[#E5E7EB]">
                  {servicesData.map((service, index) => (
                    <div key={service.id} className="border-r border-b border-[#E5E7EB]">
                      <ServiceItem service={service} index={index} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Studio CTA */}
      <section className="py-16 border-t border-[#E5E7EB] bg-[#F8F9FC]/60">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-[#215BFF]">
              Custom Scope
            </span>
            <h2 className="editorial-sub-headline text-[36px] sm:text-[46px]">
              Need a tailored product team?
            </h2>
            <p className="text-[14px] text-[#666666] max-w-lg">
              Combine UI/UX design, web or mobile engineering, and AI automation into one cohesive engagement.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <ActionButton to="/get-a-quote" variant="black" icon="right">
              Get a Free Quote
            </ActionButton>
            <ActionButton to="/contact" variant="blue" icon="right">
              Contact Studio
            </ActionButton>
          </div>
        </div>
      </section>
    </div>
  );
}
