import { AnimatedHeadline } from '../components/AnimatedHeadline';
import { BlueAsterisk, SparkleStar } from '../components/BrandMark';
import { ActionButton } from '../components/Button';
import { SectionIndicator } from '../components/SectionIndicator';
import { agencyInfo } from '../data/agency';

const studioDifferentiators = [
  {
    number: '01',
    title: 'Editorial Design Meets Real Engineering',
    description:
      'We do not separate visual craft from software architecture. Every interface is designed with production responsiveness, performance, and maintainability in mind.',
  },
  {
    number: '02',
    title: 'Built for Modern Founders & Creators',
    description:
      'Whether you are validating an early startup MVP or modernizing a growing business, we move with clarity, speed, and zero corporate bloat.',
  },
  {
    number: '03',
    title: 'Practical AI & Scalable Foundations',
    description:
      'From clean component systems to purposeful Google Gemini AI workflows, we adopt modern technologies where they create tangible user value.',
  },
];

const studioValues = [
  {
    title: 'Intentional Simplicity',
    detail: 'Generous whitespace, crisp hierarchy, and software stripped of unnecessary clutter.',
  },
  {
    title: 'Transparent Collaboration',
    detail: 'Clear milestones, honest technical trade-offs, and direct communication with the builders.',
  },
  {
    title: 'Craft in Every Detail',
    detail: 'Typography, micro-interactions, error states, and mobile responsiveness treated as first-class.',
  },
  {
    title: 'Long-Term Scalability',
    detail: 'Modular TypeScript codebases and clean design tokens ready to evolve with your business.',
  },
];

export function About() {
  return (
    <div>
      {/* Top Two-Column Editorial Hero */}
      <section className="pt-10 sm:pt-14 lg:pt-16 pb-16 lg:pb-20 relative overflow-hidden">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-start gap-6 lg:gap-10">
            <SectionIndicator active="01" className="pt-12 shrink-0" />

            <div className="flex-1 space-y-12">
              {/* Centered Editorial Intro */}
              <div className="max-w-2xl mx-auto text-center space-y-5 pt-2">
                <AnimatedHeadline
                  lines={['About AB Innovate.']}
                  className="text-[46px] sm:text-[58px] lg:text-[66px]"
                />

                <div className="space-y-3 text-[13px] sm:text-[14px] leading-relaxed text-[#333333] max-w-xl mx-auto">
                  <p>
                    We&apos;re a young and passionate team of developers, designers and creators, on a mission to build impactful digital experiences.
                  </p>
                  <p className="text-[#666666]">
                    From startups to growing businesses, we help turn ideas into scalable products with modern technology and a creative mindset.
                  </p>
                </div>

                <div className="pt-1 flex justify-center">
                  <ActionButton href="#our-journey" variant="link" icon="down">
                    Our Journey
                  </ActionButton>
                </div>
              </div>

              {/* Compact Bottom Studio Mindset + 01/02 Cards */}
              <div className="max-w-5xl mx-auto relative space-y-4">
                <div className="rounded-2xl bg-[#215BFF] text-white px-6 py-5 sm:px-8 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-[0_14px_34px_rgba(33,91,255,0.18)]">
                  <div className="space-y-1">
                    <span className="inline-block text-[10px] font-semibold uppercase tracking-widest text-white/80">
                      {agencyInfo.location} • Digital Product Studio
                    </span>
                    <h2 className="text-[18px] sm:text-[22px] font-semibold leading-snug tracking-tight">
                      Editorial UI craft meets full-stack engineering to turn ideas into real software.
                    </h2>
                  </div>
                  <SparkleStar size={18} color="#FFFFFF" className="shrink-0" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[#E5E7EB]">
                  <div className="p-5 sm:p-6 border-r border-b border-[#E5E7EB] bg-white space-y-1.5">
                    <span className="text-[11px] font-semibold text-[#215BFF]">01 / Focus</span>
                    <p className="text-[15px] font-semibold text-[#111111]">
                      Founders, Creators &amp; Modern Teams
                    </p>
                    <p className="text-[12px] sm:text-[13px] text-[#666666] leading-relaxed">
                      Partnering with early-stage startups and growing businesses ready to stand out.
                    </p>
                  </div>

                  <div className="p-5 sm:p-6 border-r border-b border-[#E5E7EB] bg-white space-y-1.5">
                    <span className="text-[11px] font-semibold text-[#215BFF]">02 / Execution</span>
                    <p className="text-[15px] font-semibold text-[#111111]">
                      Web, Mobile, SaaS &amp; AI
                    </p>
                    <p className="text-[12px] sm:text-[13px] text-[#666666] leading-relaxed">
                      Production interfaces, scalable backends, and applied Google Gemini AI workflows.
                    </p>
                  </div>
                </div>

                <div className="hidden sm:block absolute -bottom-7 -right-7 pointer-events-none">
                  <BlueAsterisk size={74} />
                </div>
              </div>

              {/* Minimalist Horizontal Strip (Non-numeric verified brand statements) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 border-t border-b border-[#E5E7EB] py-7">
                {agencyInfo.aboutPillars.map((pillar, idx) => (
                  <div
                    key={pillar.headline}
                    className={`py-3 sm:py-1 sm:px-8 first:sm:pl-0 ${
                      idx < agencyInfo.aboutPillars.length - 1
                        ? 'border-b sm:border-b-0 sm:border-r border-[#E5E7EB]'
                        : ''
                    }`}
                  >
                    <p className="text-2xl sm:text-[30px] font-bold tracking-tight text-[#111111]">
                      {pillar.headline}
                    </p>
                    <p className="text-[12px] text-[#666666] mt-1">{pillar.subtext}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story & Our Vision */}
      <section id="our-journey" className="py-16 sm:py-20 border-t border-[#E5E7EB] bg-[#F8F9FC]/60">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-start gap-6 lg:gap-10">
            <SectionIndicator active="02" className="pt-2 shrink-0" />

            <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
              <div className="lg:col-span-6 space-y-4">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-[#215BFF]">
                  Our Story
                </span>
                <h2 className="editorial-sub-headline text-[36px] sm:text-[42px]">
                  Born to bridge design &amp; code.
                </h2>
                <p className="text-[14px] leading-relaxed text-[#333333]">
                  AB Innovate started in {agencyInfo.location} with a straightforward observation: ambitious founders and growing brands rarely get both strong editorial design and reliable, modern software engineering in one cohesive team.
                </p>
                <p className="text-[14px] leading-relaxed text-[#666666]">
                  We bridge that gap—combining product strategy, expressive UI/UX, full-stack web and mobile engineering, and applied AI into a focused studio built for the next wave of digital companies.
                </p>
              </div>

              <div className="lg:col-span-6 space-y-4">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-[#215BFF]">
                  Our Vision
                </span>
                <h2 className="editorial-sub-headline text-[36px] sm:text-[42px]">
                  Thoughtful software, unmistakable identity.
                </h2>
                <p className="text-[14px] leading-relaxed text-[#333333]">
                  Our vision is to help startups, creators, and forward-looking businesses launch digital products that look distinctive, feel effortless to use, and scale cleanly as demand grows.
                </p>
                <p className="text-[14px] leading-relaxed text-[#666666]">
                  Every project is treated like a flagship release—no bloated templates, no generic layouts, and no shortcuts on user experience.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What Makes Us Different + Our Values + Our Approach */}
      <section className="py-16 sm:py-20 border-t border-[#E5E7EB]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16 lg:space-y-20">
          {/* What Makes Us Different */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4 space-y-3">
              <span className="text-[11px] font-semibold uppercase tracking-widest text-[#215BFF]">
                What Makes Us Different
              </span>
              <h2 className="editorial-sub-headline text-[36px] sm:text-[44px]">
                Creative rigor, startup speed.
              </h2>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#E5E7EB] border-t border-b border-[#E5E7EB]">
              {studioDifferentiators.map((item) => (
                <div key={item.number} className="py-6 flex flex-col sm:flex-row gap-4 sm:gap-8">
                  <span className="text-[12px] font-semibold text-[#215BFF] shrink-0 pt-1">
                    {item.number}
                  </span>
                  <div className="space-y-1.5">
                    <h3 className="text-[17px] font-semibold text-[#111111]">{item.title}</h3>
                    <p className="text-[13px] sm:text-[14px] leading-relaxed text-[#666666]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Our Values & Our Approach */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-4 border-t border-[#E5E7EB]">
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-[#215BFF]">
                  Our Values
                </span>
                <h2 className="editorial-sub-headline text-[34px] sm:text-[40px]">
                  Principles behind every pixel.
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {studioValues.map((val) => (
                  <div
                    key={val.title}
                    className="rounded-2xl border border-[#E5E7EB] p-5 bg-white space-y-2"
                  >
                    <h3 className="text-[15px] font-semibold text-[#111111]">{val.title}</h3>
                    <p className="text-[13px] text-[#666666] leading-relaxed">{val.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-3xl border border-[#E5E7EB] bg-[#F8F9FC] p-7 sm:p-9 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-[#215BFF]">
                  Our Approach
                </span>
                <h2 className="editorial-sub-headline text-[34px] sm:text-[40px]">
                  From concept to launch.
                </h2>
                <p className="text-[13px] sm:text-[14px] text-[#333333] leading-relaxed">
                  We work in focused sprints—starting with product discovery and UX architecture, moving into clean TypeScript implementation, and finishing with real-device QA and deployment.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <ActionButton to="/process" variant="black" icon="right">
                  See Our Process
                </ActionButton>
                <ActionButton to="/contact" variant="outline" icon="right">
                  Talk to Us
                </ActionButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 border-t border-[#E5E7EB]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h2 className="editorial-headline text-[38px] sm:text-[48px]">
              Ready to build together?
            </h2>
            <p className="text-[14px] text-[#666666]">
              Share your vision and let&apos;s map out the cleanest path to launch.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ActionButton to="/get-a-quote" variant="black" icon="right">
              Start a Project
            </ActionButton>
            <ActionButton to="/projects" variant="blue" icon="right">
              View Our Work
            </ActionButton>
          </div>
        </div>
      </section>
    </div>
  );
}
