import { AnimatedHeadline } from '../components/AnimatedHeadline';
import { BlueAsterisk, HeroAbstractVisual, SparkleStar } from '../components/BrandMark';
import { ActionButton } from '../components/Button';
import { ProjectCard } from '../components/ProjectCard';
import { SectionIndicator } from '../components/SectionIndicator';
import { ServiceItem } from '../components/ServiceItem';
import { agencyInfo } from '../data/agency';
import { processData } from '../data/process';
import { projectsData } from '../data/projects';
import { servicesData } from '../data/services';

export function Home() {
  const careerLens = projectsData[0];
  const praxes = projectsData[1];
  const wanderlust = projectsData[2];

  return (
    <div>
      {/* 01 — HERO SECTION */}
      <section className="relative min-h-[calc(100svh-72px)] lg:min-h-0 flex flex-col justify-between pt-8 sm:pt-12 lg:pt-16 pb-8 sm:pb-12 lg:pb-16 overflow-hidden">
        <div className="w-full max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12 relative flex-1 flex flex-col justify-between">
          <div className="flex items-start gap-6 lg:gap-10 my-auto py-4 lg:my-0 lg:py-0">
            <SectionIndicator active="01" className="pt-16 shrink-0" />

            <div className="flex-1 relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-6 items-center">
              {/* Left Copy */}
              <div className="lg:col-span-6 space-y-6 sm:space-y-7 z-10">
                <span className="xl:hidden inline-block text-[11px] font-semibold uppercase tracking-widest text-[#215BFF]">
                  01 / Digital Studio
                </span>

                <AnimatedHeadline
                  lines={['Turn', 'your idea', 'into reality.']}
                  className="text-[48px] sm:text-[66px] lg:text-[74px] xl:text-[82px]"
                />

                <p className="text-[14px] leading-relaxed text-[#333333] max-w-[350px] sm:max-w-[390px]">
                  We design and develop modern websites, mobile apps, and digital products for the next generation of businesses.
                </p>

                <div className="flex flex-col items-start sm:flex-row sm:items-center gap-4 sm:gap-5 pt-1">
                  <ActionButton to="/get-a-quote" variant="black" icon="right">
                    Start a Project
                  </ActionButton>
                  <ActionButton href="#featured-projects" variant="link" icon="down">
                    Explore Our Work
                  </ActionButton>
                </div>
              </div>

              {/* Right Abstract Blue Visual — ambient top-right on mobile, side column on desktop */}
              <div className="max-lg:absolute max-lg:-top-8 max-lg:-right-14 max-lg:w-[270px] max-lg:opacity-60 max-lg:pointer-events-none lg:col-span-6">
                <HeroAbstractVisual />
              </div>
            </div>
          </div>

          {/* Technology / Capabilities Strip */}
          <div className="mt-8 sm:mt-10 lg:mt-14 pt-5 sm:pt-6 border-t border-[#E5E7EB]/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
            <span className="text-[11px] font-medium tracking-wide text-[#666666]">
              Technologies &amp; stack we build with
            </span>
            <div className="flex flex-wrap items-center gap-x-5 sm:gap-x-6 gap-y-2 text-[12px] sm:text-[13px] font-semibold tracking-tight text-[#666666]">
              {agencyInfo.techStackStrip.map((tech) => (
                <span key={tech} className="hover:text-[#215BFF] transition-colors">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 02 — SERVICES OVERVIEW */}
      <section className="py-12 sm:py-20 lg:py-24 border-t border-[#E5E7EB]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-start gap-6 lg:gap-10">
            <SectionIndicator active="02" className="pt-4 shrink-0" />

            <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left Editorial Intro */}
              <div className="lg:col-span-4 space-y-4 sm:space-y-5 lg:sticky lg:top-28">
                <span className="xl:hidden inline-block text-[11px] font-semibold uppercase tracking-widest text-[#215BFF]">
                  02 / Services
                </span>
                <AnimatedHeadline
                  as="h2"
                  lines={['Our', 'services.']}
                  className="text-[40px] sm:text-[52px] lg:text-[58px]"
                />
                <p className="text-[13px] sm:text-[14px] leading-relaxed text-[#333333] max-w-[280px]">
                  Everything you need to build, grow and scale your digital presence.
                </p>
                <div className="pt-1 flex flex-wrap items-center gap-5">
                  <ActionButton to="/get-a-quote" variant="link" icon="right">
                    Get a Free Quote
                  </ActionButton>
                </div>
              </div>

              {/* Right 6-Service Minimalist Border Grid */}
              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 border-t border-l border-[#E5E7EB]">
                {servicesData.map((service, index) => (
                  <div key={service.id} className="border-r border-b border-[#E5E7EB]">
                    <ServiceItem service={service} index={index} compact />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03 — FEATURED PROJECTS */}
      <section
        id="featured-projects"
        className="py-12 sm:py-20 lg:py-24 border-t border-[#E5E7EB] relative overflow-hidden"
      >
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-start gap-6 lg:gap-10">
            <SectionIndicator active="03" className="pt-4 shrink-0" />

            <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Copy */}
              <div className="lg:col-span-4 space-y-4 sm:space-y-5">
                <span className="xl:hidden inline-block text-[11px] font-semibold uppercase tracking-widest text-[#215BFF]">
                  03 / Featured Work
                </span>
                <AnimatedHeadline
                  as="h2"
                  lines={['Our', 'projects.']}
                  className="text-[40px] sm:text-[52px] lg:text-[58px]"
                />
                <p className="text-[13px] sm:text-[14px] leading-relaxed text-[#333333] max-w-[260px]">
                  Ideas we&apos;ve turned into reality.
                </p>
                <div className="pt-1">
                  <ActionButton to="/projects" variant="link" icon="right">
                    View All Projects
                  </ActionButton>
                </div>
              </div>

              {/* Right Asymmetrical Collage (CareerLens AI + Praxes + Wanderlust Phone) */}
              <div className="lg:col-span-8 relative">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5 items-stretch">
                  <div className="md:col-span-7 flex flex-col gap-4 sm:gap-5">
                    <ProjectCard project={careerLens} variant="blue" />
                    <ProjectCard project={praxes} variant="dark" />
                  </div>

                  <div className="md:col-span-5 relative flex items-center">
                    <ProjectCard
                      project={wanderlust}
                      variant="phone"
                      className="w-full md:-rotate-1 hover:rotate-0 transition-transform duration-300"
                    />
                    <div className="hidden sm:block absolute -bottom-7 -right-7 pointer-events-none z-0">
                      <BlueAsterisk size={96} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04 — AGENCY INTRODUCTION (ABOUT SNAPSHOT) */}
      <section className="py-12 sm:py-20 lg:py-24 border-t border-[#E5E7EB] relative overflow-hidden">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-start gap-6 lg:gap-10">
            <SectionIndicator
              active="02"
              items={['01', '02', '03']}
              className="pt-4 shrink-0"
            />

            <div className="flex-1 space-y-8 sm:space-y-12">
              {/* Left-aligned on mobile for consistent flow, centered on tablet/desktop */}
              <div className="max-w-2xl md:mx-auto text-left md:text-center space-y-4 sm:space-y-5">
                <span className="xl:hidden inline-block text-[11px] font-semibold uppercase tracking-widest text-[#215BFF]">
                  04 / About Us
                </span>
                <AnimatedHeadline
                  as="h2"
                  lines={['About AB Innovate.']}
                  className="text-[40px] sm:text-[52px] lg:text-[58px]"
                />
                <p className="text-[13px] sm:text-[14px] leading-relaxed text-[#333333] max-w-xl md:mx-auto">
                  We&apos;re a young and passionate team of developers, designers and creators, on a mission to build impactful digital experiences.
                </p>
                <p className="text-[13px] sm:text-[14px] leading-relaxed text-[#666666] max-w-xl md:mx-auto">
                  From startups to growing businesses, we help turn ideas into scalable products with modern technology and a creative mindset.
                </p>
                <div className="pt-1 flex justify-start md:justify-center">
                  <ActionButton to="/about" variant="link" icon="right">
                    Our Story &amp; Vision
                  </ActionButton>
                </div>
              </div>

              {/* Compact Bottom Studio Mindset + 01/02 Cards */}
              <div className="max-w-5xl mx-auto relative space-y-4">
                <div className="rounded-2xl bg-[#215BFF] text-white px-5 py-5 sm:px-8 sm:py-6 flex flex-row items-center justify-between gap-4 shadow-[0_12px_30px_rgba(33,91,255,0.16)]">
                  <div className="space-y-1">
                    <span className="inline-block text-[10px] font-semibold uppercase tracking-widest text-white/80">
                      Studio Mindset
                    </span>
                    <p className="text-[16px] sm:text-[20px] font-semibold leading-snug tracking-tight">
                      Design-led software, built cleanly from first wireframe to production launch.
                    </p>
                  </div>
                  <SparkleStar size={18} color="#FFFFFF" className="shrink-0" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[#E5E7EB]">
                  <div className="p-5 sm:p-6 border-r border-b border-[#E5E7EB] bg-white space-y-1.5">
                    <span className="text-[11px] font-semibold text-[#215BFF]">01 / Focus</span>
                    <h3 className="text-[15px] font-semibold text-[#111111]">
                      Built for New-Gen Founders
                    </h3>
                    <p className="text-[12px] sm:text-[13px] text-[#666666] leading-relaxed">
                      Tailored websites, mobile apps, SaaS, and AI tools crafted for startups, creators, and modern SMBs.
                    </p>
                  </div>
                  <div className="p-5 sm:p-6 border-r border-b border-[#E5E7EB] bg-white space-y-1.5">
                    <span className="text-[11px] font-semibold text-[#215BFF]">02 / Execution</span>
                    <h3 className="text-[15px] font-semibold text-[#111111]">
                      Zero Template Compromise
                    </h3>
                    <p className="text-[12px] sm:text-[13px] text-[#666666] leading-relaxed">
                      Every layout, interaction, and architecture decision is intentional, responsive, and built to scale.
                    </p>
                  </div>
                </div>

                <div className="hidden sm:block absolute -bottom-7 -right-7 pointer-events-none">
                  <BlueAsterisk size={74} />
                </div>
              </div>

              {/* Minimalist Horizontal 3-Column Brand Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-3 border-t border-[#E5E7EB] pt-5 sm:pt-8">
                {agencyInfo.aboutPillars.map((pillar, idx) => (
                  <div
                    key={pillar.headline}
                    className={`py-3 sm:py-1 sm:px-8 first:sm:pl-0 ${
                      idx < agencyInfo.aboutPillars.length - 1
                        ? 'border-b sm:border-b-0 sm:border-r border-[#E5E7EB]'
                        : ''
                    }`}
                  >
                    <p className="text-xl sm:text-[28px] font-bold tracking-tight text-[#111111]">
                      {pillar.headline}
                    </p>
                    <p className="text-[12px] text-[#666666] mt-0.5 sm:mt-1">{pillar.subtext}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05 — OUR PROCESS OVERVIEW */}
      <section className="py-12 sm:py-20 lg:py-24 border-t border-[#E5E7EB] bg-[#F8F9FC]/60 relative overflow-hidden">
        <div
          className="hidden lg:block absolute -bottom-28 -right-24 w-80 h-80 rounded-full border border-[#215BFF]/20 pointer-events-none"
          aria-hidden="true"
        />

        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
          <div className="flex items-start gap-6 lg:gap-10">
            <SectionIndicator active="03" className="pt-4 shrink-0" />

            <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-5 space-y-4 sm:space-y-5">
                <span className="xl:hidden inline-block text-[11px] font-semibold uppercase tracking-widest text-[#215BFF]">
                  05 / Our Process
                </span>
                <AnimatedHeadline
                  as="h2"
                  lines={['Our', 'process.']}
                  className="text-[40px] sm:text-[52px] lg:text-[58px]"
                />
                <p className="text-[13px] sm:text-[14px] leading-relaxed text-[#333333] max-w-[260px]">
                  A simple process. Big results.
                </p>
                <div className="pt-1 flex flex-wrap gap-5">
                  <ActionButton to="/process" variant="link" icon="right">
                    Explore Full Process
                  </ActionButton>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="relative pl-1">
                  {processData.map((step, idx) => (
                    <div
                      key={step.number}
                      className="relative flex items-start gap-4 sm:gap-5 pb-5 sm:pb-7 last:pb-0"
                    >
                      {idx < processData.length - 1 && (
                        <span
                          className="absolute left-[18px] top-10 bottom-1 w-[1px] bg-[#E5E7EB]"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10 w-9 h-9 rounded-full border border-[#215BFF]/30 bg-white text-[#215BFF] text-[12px] font-semibold flex items-center justify-center shrink-0">
                        {step.number}
                      </span>
                      <div className="pt-1">
                        <h3 className="text-[15px] sm:text-[16px] font-semibold text-[#111111]">
                          {step.title}
                        </h3>
                        <p className="text-[12px] sm:text-[13px] text-[#666666] mt-0.5 leading-relaxed">
                          {step.shortDescription}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 06 — CONTACT CTA */}
      <section className="py-12 sm:py-24 border-t border-[#E5E7EB]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="rounded-3xl border border-[#E5E7EB] bg-white p-6 sm:p-12 lg:p-16 flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-8 relative overflow-hidden">
            <div className="space-y-3 sm:space-y-4 max-w-xl relative z-10">
              <span className="text-[11px] font-semibold uppercase tracking-widest text-[#215BFF]">
                Start Your Build
              </span>
              <h2 className="editorial-headline text-[36px] sm:text-[54px] lg:text-[62px]">
                Let&apos;s build something remarkable.
              </h2>
              <p className="text-[13px] sm:text-[14px] text-[#666666] leading-relaxed max-w-md">
                Have a startup MVP, website redesign, mobile app, or AI integration in mind? Let&apos;s turn your idea into a product users love.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4 relative z-10">
              <ActionButton to="/get-a-quote" variant="black" icon="right">
                Get a Free Quote
              </ActionButton>
              <ActionButton to="/contact" variant="blue" icon="right">
                Let&apos;s Talk
              </ActionButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
