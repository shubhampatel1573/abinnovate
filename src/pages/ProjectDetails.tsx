import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { ActionButton } from '../components/Button';
import {
  InteractiveCaseStudyShowcase,
  ProjectDeviceHeroMockup,
} from '../components/DeviceMockups';
import { SectionIndicator } from '../components/SectionIndicator';
import { projectsData } from '../data/projects';
import { NotFound } from './NotFound';

export function ProjectDetails() {
  const { slug } = useParams<{ slug: string }>();
  const project = projectsData.find((item) => item.slug === slug);

  if (!project) {
    return <NotFound />;
  }

  const relatedProjects = projectsData.filter((p) => p.slug !== project.slug);

  const renderTitle = () => {
    if (project.accentWord && project.title.endsWith(project.accentWord)) {
      const base = project.title.slice(0, -project.accentWord.length);
      return (
        <h1 className="text-[42px] sm:text-[54px] lg:text-[62px] font-bold tracking-tight text-[#111111] leading-[1.05]">
          {base}
          <span className="text-[#215BFF]">{project.accentWord}</span>
        </h1>
      );
    }
    return (
      <h1 className="text-[42px] sm:text-[54px] lg:text-[62px] font-bold tracking-tight text-[#111111] leading-[1.05]">
        {project.title}
      </h1>
    );
  };

  return (
    <div>
      {/* Case Study Hero matching bottom-left CareerLens AI mockup */}
      <section className="pt-10 sm:pt-14 pb-16 lg:pb-20 overflow-hidden">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-start gap-6 lg:gap-10">
            <SectionIndicator
              active={project.number}
              items={['01', '02', '03', '04']}
              className="pt-16 shrink-0"
            />

            <div className="flex-1 space-y-8">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 text-[12px] font-medium text-[#666666] hover:text-[#215BFF] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Projects</span>
              </Link>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
                {/* Left Copy */}
                <div className="lg:col-span-5 space-y-5">
                  <span className="inline-block text-[11px] font-semibold uppercase tracking-widest text-[#215BFF]">
                    {project.category}
                  </span>

                  {renderTitle()}

                  <p className="text-[15px] sm:text-[17px] font-medium text-[#111111]">
                    {project.subtitle}
                  </p>

                  <p className="text-[13px] sm:text-[14px] leading-relaxed text-[#666666] max-w-md">
                    {project.shortDescription}
                  </p>

                  <div className="flex flex-wrap items-center gap-5 pt-2">
                    <ActionButton href="#live-preview" variant="black" icon="right">
                      Interactive Demo
                    </ActionButton>
                    <ActionButton href="#case-study-details" variant="link" icon="down">
                      View Case Study
                    </ActionButton>
                  </div>
                </div>

                {/* Right Laptop Mockup + Blue Asterisk */}
                <div className="lg:col-span-7">
                  <ProjectDeviceHeroMockup project={project} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Case Study Breakdown */}
      <section id="case-study-details" className="py-16 sm:py-20 border-t border-[#E5E7EB]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
          {/* Overview + Tech Stack */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-[11px] font-semibold uppercase tracking-widest text-[#215BFF]">
                Project Overview
              </span>
              <h2 className="editorial-sub-headline text-[34px] sm:text-[42px]">
                Turning complexity into clarity.
              </h2>
              <p className="text-[14px] sm:text-[15px] text-[#333333] leading-relaxed">
                {project.overview}
              </p>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-[#E5E7EB] bg-[#F8F9FC] p-6 sm:p-7 space-y-4">
              <h3 className="text-[12px] font-semibold uppercase tracking-widest text-[#666666]">
                Technology Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.technologyStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3.5 py-1.5 rounded-full bg-white border border-[#E5E7EB] text-[12px] font-medium text-[#111111]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Problem Statement & Our Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#E5E7EB]">
            <div className="rounded-2xl border border-[#E5E7EB] p-7 space-y-3 bg-white">
              <span className="text-[11px] font-semibold uppercase tracking-widest text-[#666666]">
                01 / Problem Statement
              </span>
              <h3 className="text-xl font-semibold text-[#111111]">The Challenge</h3>
              <p className="text-[13px] sm:text-[14px] text-[#666666] leading-relaxed">
                {project.problemStatement}
              </p>
            </div>

            <div className="rounded-2xl border border-[#215BFF]/25 p-7 space-y-3 bg-[#F8F9FC]">
              <span className="text-[11px] font-semibold uppercase tracking-widest text-[#215BFF]">
                02 / Our Solution
              </span>
              <h3 className="text-xl font-semibold text-[#111111]">The Approach</h3>
              <p className="text-[13px] sm:text-[14px] text-[#333333] leading-relaxed">
                {project.ourSolution}
              </p>
            </div>
          </div>

          {/* Main Features */}
          <div className="space-y-6">
            <div className="space-y-2">
              <span className="text-[11px] font-semibold uppercase tracking-widest text-[#215BFF]">
                Main Features
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#111111]">
                Core Product Architecture
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {project.mainFeatures.map((feature, idx) => (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-[#E5E7EB] p-6 bg-white space-y-2"
                >
                  <span className="text-[11px] font-semibold text-[#215BFF]">
                    0{idx + 1}
                  </span>
                  <h3 className="text-[16px] font-semibold text-[#111111]">{feature.title}</h3>
                  <p className="text-[13px] text-[#666666] leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Screenshots / Device Mockups */}
          <InteractiveCaseStudyShowcase project={project} />

          {/* User Experience & Project Impact */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
            <div className="lg:col-span-5 rounded-2xl border border-[#E5E7EB] p-7 space-y-3 bg-white">
              <span className="text-[11px] font-semibold uppercase tracking-widest text-[#215BFF]">
                User Experience
              </span>
              <h3 className="text-xl font-semibold text-[#111111]">Design Philosophy</h3>
              <p className="text-[13px] sm:text-[14px] text-[#666666] leading-relaxed">
                {project.userExperience}
              </p>
            </div>

            <div className="lg:col-span-7 rounded-2xl border border-[#E5E7EB] p-7 space-y-4 bg-white">
              <span className="text-[11px] font-semibold uppercase tracking-widest text-[#215BFF]">
                Project Impact
              </span>
              <h3 className="text-xl font-semibold text-[#111111]">Outcomes &amp; Execution</h3>
              <ul className="space-y-3">
                {project.projectImpact.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-3 text-[13px] sm:text-[14px] text-[#333333]">
                    <CheckCircle2 className="w-4 h-4 text-[#215BFF] shrink-0 mt-0.5" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Related Projects */}
          <div className="pt-10 border-t border-[#E5E7EB] space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-widest text-[#215BFF]">
                  Keep Exploring
                </span>
                <h2 className="text-2xl font-semibold text-[#111111] mt-1">Related Projects</h2>
              </div>
              <ActionButton to="/projects" variant="link" icon="right">
                All Projects
              </ActionButton>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedProjects.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/projects/${rel.slug}`}
                  className="group rounded-2xl border border-[#E5E7EB] p-6 hover:border-[#215BFF] transition-colors flex flex-col justify-between space-y-4 bg-white"
                >
                  <div className="space-y-2">
                    <span className="text-[11px] font-medium text-[#215BFF]">
                      {rel.number} • {rel.category}
                    </span>
                    <h3 className="text-lg font-semibold text-[#111111] group-hover:text-[#215BFF] transition-colors">
                      {rel.title}
                    </h3>
                    <p className="text-[13px] text-[#666666] leading-relaxed">
                      {rel.subtitle}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#111111] group-hover:text-[#215BFF]">
                    <span>View Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 border-t border-[#E5E7EB] bg-[#F8F9FC]/60">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h2 className="editorial-headline text-[38px] sm:text-[48px]">
              Want something similar?
            </h2>
            <p className="text-[14px] text-[#666666]">
              Tell us about your product goals and we&apos;ll scope an architecture built to scale.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ActionButton to="/get-a-quote" variant="black" icon="right">
              Start Your Project
            </ActionButton>
            <ActionButton to="/contact" variant="blue" icon="right">
              Let&apos;s Talk
            </ActionButton>
          </div>
        </div>
      </section>
    </div>
  );
}
