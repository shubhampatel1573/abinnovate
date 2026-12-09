import { useState } from 'react';
import {
  CheckCircle2,
  Compass,
  Disc3,
  FileSearch,
  Pause,
  Play,
  Sparkles,
  Ticket,
} from 'lucide-react';
import type { ProjectCaseStudy } from '../data/projects';
import { BlueAsterisk } from './BrandMark';

interface ProjectDeviceHeroMockupProps {
  project: ProjectCaseStudy;
}

export function ProjectDeviceHeroMockup({ project }: ProjectDeviceHeroMockupProps) {
  return (
    <div className="relative flex items-center justify-center py-6 sm:py-10">
      {/* Signature Blue Asterisk behind/right like the reference image */}
      <div className="absolute -right-2 sm:right-2 top-4 sm:top-6 pointer-events-none opacity-95">
        <BlueAsterisk size={125} />
      </div>

      {/* Laptop Mockup */}
      <div className="relative z-10 w-full max-w-[520px]">
        {/* Screen Lid */}
        <div className="rounded-t-2xl border-[6px] border-[#18181B] bg-white shadow-[0_24px_60px_rgba(17,17,17,0.14)] overflow-hidden">
          {/* Top App Bar */}
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#F3F4F6] bg-[#FAFAFA]">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#E5E7EB]" />
              <span className="w-2 h-2 rounded-full bg-[#E5E7EB]" />
              <span className="w-2 h-2 rounded-full bg-[#E5E7EB]" />
            </div>
            <span className="text-[11px] font-semibold text-[#111111] tracking-tight">
              {project.title}
            </span>
            <span className="w-2 h-2 rounded-full bg-[#215BFF]" />
          </div>

          {/* Screen Content Customized per Project */}
          {project.slug === 'careerlens-ai' && (
            <div className="p-5 sm:p-6 bg-white grid grid-cols-12 gap-4 items-center min-h-[250px]">
              <div className="col-span-7 space-y-3">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-medium text-[#215BFF] bg-[#215BFF]/8 px-2.5 py-1 rounded-full">
                  <Sparkles className="w-3 h-3" />
                  <span>Gemini AI Engine</span>
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-[#111111] leading-tight">
                  AI-Powered Career Preparation
                </h3>
                <p className="text-[11px] text-[#666666] leading-relaxed">
                  Upload your resume and target job description for structured skill-gap insights and tailored mock interviews.
                </p>
                <div className="flex items-center gap-2 pt-1">
                  <span className="px-3 py-1.5 rounded-full bg-[#215BFF] text-white text-[10px] font-medium">
                    Analyze Resume
                  </span>
                  <span className="px-3 py-1.5 rounded-full border border-[#E5E7EB] text-[#111111] text-[10px] font-medium">
                    Mock Prep
                  </span>
                </div>
              </div>

              <div className="col-span-5 space-y-2.5">
                <div className="rounded-xl bg-[#F8F9FC] border border-[#E5E7EB] p-3 space-y-2">
                  <div className="flex items-center gap-2 text-[#215BFF]">
                    <FileSearch className="w-4 h-4" />
                    <span className="text-[11px] font-semibold text-[#111111]">JD Alignment</span>
                  </div>
                  <div className="space-y-1.5">
                    <div className="h-1.5 rounded-full bg-[#215BFF] w-4/5" />
                    <div className="h-1.5 rounded-full bg-[#E5E7EB] w-full" />
                    <div className="h-1.5 rounded-full bg-[#E5E7EB] w-2/3" />
                  </div>
                </div>
                <div className="rounded-xl bg-[#215BFF] text-white p-3 space-y-1 shadow-md">
                  <p className="text-[10px] text-white/75 uppercase tracking-wider">Interview Focus</p>
                  <p className="text-[11px] font-medium leading-snug">
                    5 tailored role prompts ready
                  </p>
                </div>
              </div>
            </div>
          )}

          {project.slug === 'praxes' && (
            <div className="p-5 sm:p-6 bg-[#111111] praxes-stripes text-white min-h-[250px] flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-widest text-white/60">
                  Annual Tech &amp; Cultural Fest
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#215BFF] text-[10px] font-medium">
                  Registrations Open
                </span>
              </div>
              <div className="my-4 space-y-2">
                <h3 className="text-2xl font-bold tracking-tight">PRAXES</h3>
                <p className="text-[11px] text-white/75 max-w-xs">
                  Hackathons, design sprints, cultural nights, and instant team pass verification in one unified portal.
                </p>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {['Hackathon', 'Design Sprint', 'Pro Night'].map((track) => (
                  <div
                    key={track}
                    className="rounded-lg border border-white/15 bg-white/5 p-2.5 text-[10px] flex items-center gap-1.5"
                  >
                    <Ticket className="w-3 h-3 text-[#215BFF]" />
                    <span>{track}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {project.slug === 'wanderlust' && (
            <div className="relative min-h-[250px] bg-[#0F172A] text-white overflow-hidden">
              {project.heroImage && (
                <img
                  src={project.heroImage}
                  alt="Wanderlust Canyon Stays"
                  className="absolute inset-0 w-full h-full object-cover opacity-85"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/90 via-[#0F172A]/50 to-transparent" />
              <div className="relative z-10 p-6 flex flex-col justify-between min-h-[250px]">
                <div className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-white/80">
                  <Compass className="w-3.5 h-3.5 text-[#60A5FA]" />
                  <span>Curated Stays</span>
                </div>
                <div className="max-w-[260px] space-y-2">
                  <h3 className="text-xl font-semibold leading-tight">
                    Discover Your Next Destination
                  </h3>
                  <p className="text-[11px] text-white/80">
                    Handpicked desert retreats, mountain cabins, and coastal architecture.
                  </p>
                </div>
                <div className="flex gap-2">
                  <span className="px-3 py-1 rounded-full bg-white text-[#111111] text-[10px] font-medium">
                    Explore Stays
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-white text-[10px]">
                    Host a Place
                  </span>
                </div>
              </div>
            </div>
          )}

          {project.slug === 'spotify-clone' && (
            <div className="p-5 sm:p-6 bg-[#111111] text-white min-h-[250px] flex flex-col justify-between">
              <div className="grid grid-cols-12 gap-4 items-center">
                <div className="col-span-4 space-y-2 border-r border-white/10 pr-3">
                  <p className="text-[10px] uppercase tracking-widest text-white/50">Library</p>
                  {['Studio Focus', 'Indie Drive', 'Midnight Synth', 'Acoustic'].map((pl, idx) => (
                    <div
                      key={pl}
                      className={`text-[11px] py-1 px-2 rounded ${
                        idx === 0 ? 'bg-[#215BFF] text-white' : 'text-white/70'
                      }`}
                    >
                      {pl}
                    </div>
                  ))}
                </div>
                <div className="col-span-8 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#215BFF] to-[#60A5FA] flex items-center justify-center">
                      <Disc3 className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-[10px] text-white/60 uppercase">Playlist</p>
                      <h3 className="text-base font-semibold">Studio Focus Mix</h3>
                    </div>
                  </div>
                  <div className="space-y-1.5 text-[11px] text-white/75">
                    <div className="flex justify-between py-1 border-b border-white/10">
                      <span>01. Electric Horizon</span>
                      <span>3:42</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-white/10">
                      <span>02. Minimalist Pulse</span>
                      <span>4:10</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px]">
                <span className="text-white/80">Now Playing • Electric Horizon</span>
                <span className="w-7 h-7 rounded-full bg-white text-[#111111] inline-flex items-center justify-center">
                  <Play className="w-3 h-3 fill-current ml-0.5" />
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Sleek Laptop Base */}
        <div className="mx-auto w-[96%] h-3 rounded-b-xl bg-gradient-to-b from-[#E5E7EB] to-[#D1D5DB] shadow-md flex justify-center items-center">
          <div className="w-16 h-1 rounded-full bg-[#9CA3AF]/60" />
        </div>
      </div>
    </div>
  );
}

export function InteractiveCaseStudyShowcase({ project }: { project: ProjectCaseStudy }) {
  const [activeTab, setActiveTab] = useState(0);
  const [isPlayingPreview, setIsPlayingPreview] = useState(false);
  const currentTab = project.previewTabs[activeTab] ?? project.previewTabs[0];

  return (
    <div id="live-preview" className="rounded-3xl border border-[#E5E7EB] bg-[#F8F9FC] p-6 sm:p-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E5E7EB]">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-widest text-[#215BFF]">
            Interactive Product Showcase
          </span>
          <h3 className="text-xl sm:text-2xl font-semibold text-[#111111] mt-1">
            Explore {project.title} Workflows
          </h3>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Product workflow views">
          {project.previewTabs.map((tab, idx) => (
            <button
              key={tab.label}
              type="button"
              role="tab"
              aria-selected={activeTab === idx}
              onClick={() => setActiveTab(idx)}
              className={`px-4 py-2 rounded-full text-[12px] font-medium transition-all cursor-pointer ${
                activeTab === idx
                  ? 'bg-[#215BFF] text-white shadow-sm'
                  : 'bg-white border border-[#E5E7EB] text-[#666666] hover:text-[#111111] hover:border-[#111111]/30'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Desktop + Mobile Dual Frame Preview */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Desktop Card View */}
        <div className="lg:col-span-8 rounded-2xl bg-white border border-[#E5E7EB] p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-center justify-between gap-4 border-b border-[#F3F4F6] pb-4">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#215BFF]" />
              <span className="text-[13px] font-semibold text-[#111111]">{currentTab.label}</span>
            </div>
            <span className="text-[11px] text-[#666666]">{project.category}</span>
          </div>

          <div className="space-y-3">
            <h4 className="text-lg sm:text-xl font-semibold text-[#111111]">
              {currentTab.headline}
            </h4>
            <p className="text-[14px] text-[#666666] leading-relaxed">
              {currentTab.summary}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            {currentTab.highlights.map((item) => (
              <div
                key={item}
                className="rounded-xl border border-[#E5E7EB] bg-[#F8F9FC] p-4 flex items-start gap-2.5"
              >
                <CheckCircle2 className="w-4 h-4 text-[#215BFF] shrink-0 mt-0.5" />
                <span className="text-[12px] text-[#111111] leading-snug">{item}</span>
              </div>
            ))}
          </div>

          {project.slug === 'spotify-clone' && (
            <div className="rounded-xl bg-[#111111] text-white p-4 flex items-center justify-between">
              <div>
                <p className="text-[11px] text-white/60">Interactive Player State</p>
                <p className="text-[13px] font-medium">
                  {isPlayingPreview ? 'Playing: Electric Horizon (Web UI)' : 'Paused: Electric Horizon'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsPlayingPreview((prev) => !prev)}
                className="w-9 h-9 rounded-full bg-[#215BFF] text-white inline-flex items-center justify-center hover:bg-[#1A4AD9] transition-colors cursor-pointer"
                aria-label={isPlayingPreview ? 'Pause preview' : 'Play preview'}
              >
                {isPlayingPreview ? (
                  <Pause className="w-4 h-4" />
                ) : (
                  <Play className="w-4 h-4 ml-0.5" />
                )}
              </button>
            </div>
          )}
        </div>

        {/* Companion Mobile Viewport */}
        <div className="lg:col-span-4 flex justify-center">
          <div className="w-[240px] rounded-[30px] border-[6px] border-[#111111] bg-white shadow-[0_20px_45px_rgba(17,17,17,0.12)] overflow-hidden">
            <div className="pt-2.5 pb-2 flex justify-center bg-[#FAFAFA] border-b border-[#F3F4F6]">
              <div className="w-16 h-3 rounded-full bg-[#111111]" />
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-[#111111]">{project.title}</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#215BFF]/10 text-[#215BFF] font-medium">
                  Mobile
                </span>
              </div>

              <div className="rounded-xl bg-[#215BFF] text-white p-4 space-y-1.5">
                <p className="text-[10px] uppercase tracking-wider text-white/75">Active View</p>
                <p className="text-[13px] font-semibold leading-snug">{currentTab.label}</p>
              </div>

              <div className="space-y-2">
                {currentTab.highlights.map((item) => (
                  <div
                    key={item}
                    className="p-2.5 rounded-lg border border-[#E5E7EB] text-[11px] text-[#111111] leading-snug"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
