import { Link } from 'react-router-dom';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import type { ProjectCaseStudy } from '../data/projects';

interface ProjectCardProps {
  project: ProjectCaseStudy;
  variant?: 'blue' | 'dark' | 'light-editorial' | 'tall-blue';
  className?: string;
}

export function ProjectCard({
  project,
  variant = project.cardTheme,
  className = '',
}: ProjectCardProps) {
  const prefersReducedMotion = useReducedMotion();

  if (variant === 'tall-blue') {
    return (
      <motion.div
        whileHover={prefersReducedMotion ? undefined : { y: -4 }}
        transition={{ duration: 0.25 }}
        className={`group relative overflow-hidden rounded-2xl bg-gradient-to-b from-[#1B4FFF] via-[#215BFF] to-[#1E40AF] p-7 text-white shadow-[0_20px_50px_rgba(33,91,255,0.22)] flex flex-col justify-between min-h-[300px] sm:min-h-[395px] ${className}`}
      >
        <Link
          to={`/projects/${project.slug}`}
          className="absolute inset-0 z-20"
          aria-label={`View ${project.title} case study`}
        />

        {/* Ambient glow */}
        <div
          className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-white/15 blur-2xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-widest text-white/75 font-medium">
              {project.number} / {project.category}
            </span>
            <Sparkles className="w-4 h-4 text-white/85" />
          </div>

          <h3 className="text-2xl sm:text-[28px] font-semibold leading-tight tracking-tight">
            {project.title}
          </h3>
          <p className="text-[13px] text-white/90 leading-relaxed">
            {project.subtitle}
          </p>
        </div>

        {/* Clean embedded UI preview block inside tall card */}
        <div className="relative z-10 my-6 rounded-xl bg-white/12 backdrop-blur-md border border-white/20 p-4 space-y-2.5">
          <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-white/75">
            <span>Gemini AI Workspace</span>
            <span>Active</span>
          </div>
          <p className="text-[12px] font-medium text-white leading-snug">
            Resume analysis, JD matching &amp; tailored interview prep.
          </p>
          <div className="space-y-1.5 pt-1">
            <div className="h-1.5 rounded-full bg-white/80 w-4/5" />
            <div className="h-1.5 rounded-full bg-white/35 w-3/5" />
          </div>
        </div>

        <div className="relative z-10 space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {project.technologyStack.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="text-[10px] px-2.5 py-1 rounded-full bg-white/15 text-white"
              >
                {tech}
              </span>
            ))}
          </div>
          <div className="flex items-center justify-between pt-1">
            <span className="text-[12px] font-medium text-white/95">View Project</span>
            <span className="w-9 h-9 rounded-full bg-white text-[#215BFF] inline-flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </div>
        </div>
      </motion.div>
    );
  }

  if (variant === 'blue') {
    return (
      <motion.div
        whileHover={prefersReducedMotion ? undefined : { y: -3 }}
        transition={{ duration: 0.25 }}
        className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1B4FFF] via-[#215BFF] to-[#2563EB] p-6 sm:p-7 text-white flex flex-col justify-between min-h-[195px] shadow-[0_14px_34px_rgba(33,91,255,0.2)] ${className}`}
      >
        <Link
          to={`/projects/${project.slug}`}
          className="absolute inset-0 z-10"
          aria-label={`View ${project.title} case study`}
        />

        <div
          className="absolute -right-10 -top-10 w-44 h-44 rounded-full bg-white/10 blur-2xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-0 space-y-2 max-w-[290px]">
          <span className="inline-block text-[10px] uppercase tracking-widest text-white/75 font-medium">
            {project.number} / {project.category}
          </span>
          <h3 className="text-xl sm:text-[26px] font-semibold tracking-tight leading-tight">
            {project.title}
          </h3>
          <p className="text-[12px] sm:text-[13px] text-white/90 leading-snug">
            {project.subtitle}
          </p>
        </div>

        <div className="relative z-0 mt-5 flex items-end justify-between gap-4">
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
        className={`group relative overflow-hidden rounded-2xl bg-[#111111] praxes-stripes p-6 sm:p-7 text-white flex flex-col justify-between min-h-[195px] ${className}`}
      >
        <Link
          to={`/projects/${project.slug}`}
          className="absolute inset-0 z-10"
          aria-label={`View ${project.title} case study`}
        />

        <div className="relative z-0 space-y-2">
          <span className="inline-block text-[10px] uppercase tracking-widest text-white/55 font-medium">
            {project.number} / {project.category}
          </span>
          <h3 className="text-xl sm:text-[26px] font-semibold tracking-tight">
            {project.title}
          </h3>
          <p className="text-[12px] sm:text-[13px] text-white/75 leading-snug max-w-[260px]">
            {project.subtitle}
          </p>
        </div>

        <div className="relative z-0 mt-5 flex items-center justify-between gap-4">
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

  // Light-editorial variant (HireBoost WorkSpace)
  return (
    <motion.div
      whileHover={prefersReducedMotion ? undefined : { y: -3 }}
      transition={{ duration: 0.25 }}
      className={`group relative overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#F8F9FC] p-6 sm:p-7 flex flex-col justify-between min-h-[195px] transition-colors hover:border-[#215BFF]/50 ${className}`}
    >
      <Link
        to={`/projects/${project.slug}`}
        className="absolute inset-0 z-10"
        aria-label={`View ${project.title} case study`}
      />

      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1.5">
          <span className="inline-block text-[10px] uppercase tracking-widest text-[#215BFF] font-semibold">
            {project.number} / {project.category}
          </span>
          <h3 className="text-xl sm:text-[26px] font-semibold tracking-tight text-[#111111] group-hover:text-[#215BFF] transition-colors">
            {project.title}
          </h3>
          <p className="text-[12px] sm:text-[13px] text-[#666666] leading-snug max-w-[310px]">
            {project.subtitle}
          </p>
        </div>

        <span className="w-9 h-9 rounded-full border border-[#E5E7EB] bg-white text-[#111111] inline-flex items-center justify-center shrink-0 group-hover:bg-[#215BFF] group-hover:border-[#215BFF] group-hover:text-white transition-colors">
          <ArrowUpRight className="w-4 h-4" />
        </span>
      </div>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {project.technologyStack.slice(0, 3).map((tech) => (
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
