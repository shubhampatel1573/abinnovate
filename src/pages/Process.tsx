import { motion, useReducedMotion } from 'framer-motion';
import { AnimatedHeadline } from '../components/AnimatedHeadline';
import { ActionButton } from '../components/Button';
import { SectionIndicator } from '../components/SectionIndicator';
import { processData } from '../data/process';

export function Process() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div>
      {/* Main Two-Column Process Layout matching reference */}
      <section className="pt-10 sm:pt-14 lg:pt-16 pb-16 lg:pb-24 relative overflow-hidden">
        {/* Subtle thin circular arc matching reference bottom-right */}
        <div
          className="hidden lg:block absolute -bottom-32 -right-24 w-96 h-96 rounded-full border border-[#215BFF]/20 pointer-events-none"
          aria-hidden="true"
        />

        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
          <div className="flex items-start gap-6 lg:gap-10">
            <SectionIndicator active="01" className="pt-10 shrink-0" />

            <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left Sticky Column */}
              <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-28">
                <AnimatedHeadline
                  lines={['Our', 'process.']}
                  className="text-[50px] sm:text-[62px] lg:text-[68px]"
                />
                <p className="text-[13px] sm:text-[14px] leading-relaxed text-[#333333] max-w-[260px]">
                  A simple process, big results.
                </p>
                <div className="pt-1">
                  <ActionButton to="/get-a-quote" variant="link" icon="right">
                    Let&apos;s Start
                  </ActionButton>
                </div>
              </div>

              {/* Right Vertical Numbered Steps */}
              <div className="lg:col-span-7">
                <div className="relative">
                  {processData.map((step, index) => (
                    <motion.div
                      key={step.number}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.35, delay: prefersReducedMotion ? 0 : index * 0.05 }}
                      className="relative flex items-start gap-5 sm:gap-6 pb-9 last:pb-0"
                    >
                      {index < processData.length - 1 && (
                        <span
                          className="absolute left-[21px] top-12 bottom-1 w-[1px] bg-[#E5E7EB]"
                          aria-hidden="true"
                        />
                      )}

                      <div className="relative z-10 w-11 h-11 rounded-full border border-[#215BFF]/30 bg-[#F8F9FC] text-[#215BFF] text-[13px] font-semibold flex items-center justify-center shrink-0">
                        {step.number}
                      </div>

                      <div className="flex-1 rounded-2xl border border-[#E5E7EB] bg-white p-5 sm:p-6 space-y-2 hover:border-[#215BFF]/40 transition-colors">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h2 className="text-[18px] font-semibold text-[#111111]">
                            {step.title}
                          </h2>
                          <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#F8F9FC] border border-[#E5E7EB] text-[#666666]">
                            {step.deliverable}
                          </span>
                        </div>
                        <p className="text-[13px] font-medium text-[#111111]">
                          {step.shortDescription}
                        </p>
                        <p className="text-[13px] text-[#666666] leading-relaxed">
                          {step.detailDescription}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 border-t border-[#E5E7EB] bg-[#F8F9FC]/60">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h2 className="editorial-headline text-[38px] sm:text-[48px]">
              Let&apos;s Start Your Project.
            </h2>
            <p className="text-[14px] text-[#666666]">
              Book a discovery call or share your product requirements to get started.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ActionButton to="/get-a-quote" variant="black" icon="right">
              Get a Free Quote
            </ActionButton>
            <ActionButton to="/contact" variant="blue" icon="right">
              Contact Us
            </ActionButton>
          </div>
        </div>
      </section>
    </div>
  );
}
