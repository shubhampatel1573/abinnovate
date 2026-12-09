import { Link } from 'react-router-dom';
import { ArrowUpRight, Disc3, Play } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import type { ProjectCaseStudy } from '../data/projects';

interface ProjectCardProps {
  project: ProjectCaseStudy;
  variant?: 'blue' | 'dark' | 'phone' | 'light-editorial';
  className?: string;
}

export function ProjectCard({
  project,
  variant = project.cardTheme,
  className = '',
}: ProjectCardProps) {
  const prefersReducedMotion = useReducedMotion();

  if (variant === 'blue') {
    return (
      <motion.div
        whileHover={prefersReducedMotion ? undefined : { y: -3 }}
        transition={{ duration: 0.25 }}
        className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1B4FFF] via-[#215BFF] to-[#2563EB] p-7 sm:p-8 text-white flex flex-col justify-between min-h-[210px] shadow-[0_14px_34px_rgba(33,91,255,0.2)] ${className}`}
      >
        <Link to={`/projects/${project.slug}`} className="absolute inset-0 z-10" aria-label={`View ${project.title} case study`} />

        {/* Subtle geometric highlight */}
        <div
          className="absolute -right-10 -top-10 w-44 h-44 rounded-full bg-white/10 blur-2xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-0 space-y-2.5 max-w-[260px]">
          <span className="inline-block text-[10px] uppercase tracking-widest text-white/75 font-medium">
            {project.number} / {project.category}
          </span>
          <h3 className="text-2xl sm:text-[28px] font-semibold tracking-tight leading-tight">
            {project.title}
          </h3>
          <p className="text-[13px] text-white/90 leading-snug">
            {project.subtitle}
          </p>
        </div>

        <div className="relative z-0 mt-6 flex items-end justify-between gap-4">
          <div className="flex flex-wrap gap-1.5">
            {project.technologyStack.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="text-[10px] px-2.5 py-1 rounded-full bg-white/15 text-white/95 backdrop-blur-sm"
              >
                {tech}
              </span>
            ))}
          </div>

          <span className="w-9 h-9 rounded-full bg-white text-[#215BFF] inline-flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>
      </motion.div>
    );
  }

  if (variant === 'dark') {
    return (
      <motion.div
        whileHover={prefersReducedMotion ? undefined : { y: -3 }}
        transition={{ duration: 0.25 }}
        className={`group relative overflow-hidden rounded-2xl bg-[#111111] praxes-stripes p-7 sm:p-8 text-white flex flex-col justify-between min-h-[185px] ${className}`}
      >
        <Link to={`/projects/${project.slug}`} className="absolute inset-0 z-10" aria-label={`View ${project.title} case study`} />

        <div className="relative z-0 space-y-2">
          <span className="inline-block text-[10px] uppercase tracking-widest text-white/55 font-medium">
            {project.number} / {project.category}
          </span>
          <h3 className="text-2xl sm:text-[28px] font-semibold tracking-tight">
            {project.title}
          </h3>
          <p className="text-[13px] text-white/75 leading-snug max-w-[230px]">
            Tech &amp; Cultural Festival Registration Platform
          </p>
        </div>

        <div className="relative z-0 mt-6 flex items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1.5">
            {project.technologyStack.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="text-[10px] px-2.5 py-1 rounded-full border border-white/15 text-white/80"
              >
                {tech}
              </span>
            ))}
          </div>
          <span className="w-8 h-8 rounded-full border border-white/25 text-white inline-flex items-center justify-center shrink-0 group-hover:bg-[#215BFF] group-hover:border-[#215BFF] transition-colors">
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>
      </motion.div>
    );
  }

  if (variant === 'phone') {
    return (
      <motion.div
        whileHover={prefersReducedMotion ? undefined : { y: -4 }}
        transition={{ duration: 0.25 }}
        className={`group relative overflow-hidden rounded-[26px] border-[7px] border-[#18181B] bg-[#18181B] text-white shadow-[0_20px_50px_rgba(17,17,17,0.16)] flex flex-col justify-between min-h-[290px] sm:min-h-[395px] ${className}`}
      >
        <Link to={`/projects/${project.slug}`} className="absolute inset-0 z-20" aria-label={`View ${project.title} case study`} />

        {project.heroImage && (
          <img
            src={project.heroImage}
            alt="Wanderlust travel destination backdrop"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A]/80 via-[#0F172A]/25 to-[#0F172A]/85" />

        {/* Subtle phone notch */}
        <div className="relative z-10 pt-2.5 flex justify-center">
          <div className="w-20 h-4 rounded-full bg-black/80" />
        </div>

        <div className="relative z-10 p-6 flex-1 flex flex-col justify-between">
          <div className="space-y-3 pt-2">
            <p className="text-[11px] uppercase tracking-widest text-white/75 font-medium">
              {project.title}
            </p>
            <h3 className="text-2xl sm:text-[26px] font-semibold leading-[1.15] tracking-tight">
              Discover Your Next Destination
            </h3>
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {project.technologyStack.slice(0, 3).map((tech) => (
                <span
                  key={tech}
                  className="text-[10px] px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-md text-white"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="flex items-center justify-between pt-1">
              <span className="text-[12px] font-medium text-white/90">View Project</span>
              <span className="w-8 h-8 rounded-full bg-[#215BFF] text-white inline-flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  // Light-editorial variant (Spotify Clone)
  return (
    <motion.div
      whileHover={prefersReducedMotion ? undefined : { y: -3 }}
      transition={{ duration: 0.25 }}
      className={`group relative overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#F8F9FC] p-7 sm:p-8 flex flex-col justify-between min-h-[260px] transition-colors hover:border-[#215BFF]/40 ${className}`}
    >
      <Link to={`/projects/${project.slug}`} className="absolute inset-0 z-10" aria-label={`View ${project.title} case study`} />

      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1.5">
          <span className="inline-block text-[10px] uppercase tracking-widest text-[#666666] font-medium">
            {project.number} / {project.category}
          </span>
          <h3 className="text-2xl sm:text-[28px] font-semibold tracking-tight text-[#111111] group-hover:text-[#215BFF] transition-colors">
            {project.title}
          </h3>
          <p className="text-[13px] text-[#666666]">{project.subtitle}</p>
        </div>

        <span className="w-9 h-9 rounded-full border border-[#E5E7EB] bg-white text-[#111111] inline-flex items-center justify-center shrink-0 group-hover:bg-[#215BFF] group-hover:border-[#215BFF] group-hover:text-white transition-colors">
          <ArrowUpRight className="w-4 h-4" />
        </span>
      </div>

      {/* Clean embedded mini player mockup */}
      <div className="mt-6 rounded-xl bg-[#111111] text-white p-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-lg bg-[#215BFF] flex items-center justify-center shrink-0">
            <Disc3 className="w-5 h-5 text-white" />
          </div>
          <div className="min-w-0">
            <p className="text-[12px] font-medium truncate">Late Night Studio Mix</p>
            <p className="text-[11px] text-white/60 truncate">Curated Queue • Web Audio UI</p>
          </div>
        </div>
        <div className="w-8 h-8 rounded-full bg-white text-[#111111] flex items-center justify-center shrink-0">
          <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {project.technologyStack.slice(0, 4).map((tech) => (
          <span
            key={tech}
            className="text-[10px] px-2.5 py-1 rounded-full border border-[#E5E7EB] bg-white text-[#666666]"
          >
            {tech}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
