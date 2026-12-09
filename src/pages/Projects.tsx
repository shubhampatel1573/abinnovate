import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { AnimatedHeadline } from '../components/AnimatedHeadline';
import { BlueAsterisk } from '../components/BrandMark';
import { ActionButton } from '../components/Button';
import { ProjectCard } from '../components/ProjectCard';
import { SectionIndicator } from '../components/SectionIndicator';
import { projectsData } from '../data/projects';

const categories = ['All', 'AI & EdTech Platform', 'Event & Registration Platform', 'Travel & Hospitality Product', 'Media & Audio Experience'];

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const careerLens = projectsData[0];
  const praxes = projectsData[1];
  const wanderlust = projectsData[2];
  const spotify = projectsData[3];

  const filteredProjects =
    selectedCategory === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === selectedCategory);

  return (
    <div>
      {/* Top Asymmetrical Showcase matching Reference Image */}
      <section className="pt-10 sm:pt-14 lg:pt-16 pb-16 lg:pb-20 relative overflow-hidden">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-start gap-6 lg:gap-10">
            <SectionIndicator active="01" className="pt-10 shrink-0" />

            <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-4 space-y-5">
                <AnimatedHeadline
                  lines={['Our', 'projects.']}
                  className="text-[50px] sm:text-[62px] lg:text-[68px]"
                />
                <p className="text-[13px] sm:text-[14px] leading-relaxed text-[#333333] max-w-[260px]">
                  Ideas we&apos;ve turned into reality.
                </p>
                <div className="pt-1">
                  <ActionButton href="#all-projects" variant="link" icon="down">
                    Explore Case Studies
                  </ActionButton>
                </div>
              </div>

              {/* Asymmetrical Bento Collage */}
              <div className="lg:col-span-8 relative">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
                  <div className="md:col-span-7 flex flex-col gap-5">
                    <ProjectCard project={careerLens} variant="blue" />
                    <ProjectCard project={praxes} variant="dark" />
                  </div>
                  <div className="md:col-span-5 relative flex items-center">
                    <ProjectCard
                      project={wanderlust}
                      variant="phone"
                      className="w-full md:-rotate-1 hover:rotate-0 transition-transform duration-300"
                    />
                    <div className="hidden sm:block absolute -bottom-8 -right-8 pointer-events-none z-0">
                      <BlueAsterisk size={96} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete Portfolio Index + Spotify Clone Highlight */}
      <section id="all-projects" className="py-16 sm:py-20 border-t border-[#E5E7EB] bg-[#F8F9FC]/60">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <span className="text-[11px] font-semibold uppercase tracking-widest text-[#215BFF]">
                Selected Case Studies
              </span>
              <h2 className="editorial-sub-headline text-[36px] sm:text-[44px]">
                Built with purpose &amp; polish.
              </h2>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-[12px] font-medium transition-colors cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#111111] text-white'
                      : 'bg-white border border-[#E5E7EB] text-[#666666] hover:text-[#111111]'
                  }`}
                >
                  {cat === 'All' ? 'All Work' : cat.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="rounded-3xl border border-[#E5E7EB] bg-white p-6 sm:p-8 flex flex-col justify-between gap-6 hover:border-[#215BFF]/40 transition-colors"
              >
                <div className="space-y-4">
                  <ProjectCard
                    project={project}
                    variant={project.id === 'wanderlust' ? 'phone' : project.cardTheme}
                    className={project.id === 'wanderlust' ? 'min-h-[260px]' : ''}
                  />

                  <div className="space-y-2 pt-2">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[11px] font-semibold uppercase tracking-widest text-[#215BFF]">
                        {project.number} • {project.category}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-[#111111]">{project.title}</h3>
                    <p className="text-[13px] text-[#666666] leading-relaxed">
                      {project.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#F3F4F6] flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologyStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] px-2.5 py-1 rounded-full bg-[#F8F9FC] border border-[#E5E7EB] text-[#666666]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <Link
                    to={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#111111] hover:text-[#215BFF] transition-colors"
                  >
                    <span>View Project</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Dedicated spotlight note if filtered away from Spotify Clone */}
          {selectedCategory === 'All' && (
            <div className="pt-4 hidden">
              <ProjectCard project={spotify} variant="light-editorial" />
            </div>
          )}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 border-t border-[#E5E7EB]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h2 className="editorial-headline text-[38px] sm:text-[48px]">
              Have an idea next?
            </h2>
            <p className="text-[14px] text-[#666666]">
              Let&apos;s design and build your next web, mobile, or AI product.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ActionButton to="/get-a-quote" variant="black" icon="right">
              Start a Project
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
