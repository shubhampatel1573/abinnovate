import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Globe,
  Layers,
  PenTool,
  ShoppingBag,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import type { ServiceItemData } from '../data/services';

const iconMap = {
  Globe,
  Smartphone,
  Layers,
  PenTool,
  Sparkles,
  ShoppingBag,
};

interface ServiceItemProps {
  service: ServiceItemData;
  index: number;
  compact?: boolean;
}

export function ServiceItem({ service, index, compact = false }: ServiceItemProps) {
  const Icon = iconMap[service.iconName];
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: prefersReducedMotion ? 0 : index * 0.05 }}
      className="group relative flex flex-col justify-between p-5 sm:p-7 border-[#E5E7EB] transition-colors duration-200 hover:bg-[#F8F9FC]/70"
    >
      <div>
        <div className="flex items-center justify-between mb-3.5 sm:mb-5">
          <div className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#215BFF]/20 text-[#215BFF] bg-[#215BFF]/[0.03] group-hover:border-[#215BFF] group-hover:bg-[#215BFF] group-hover:text-white transition-colors duration-200">
            <Icon className="w-4 h-4" strokeWidth={1.6} />
          </div>
          <span className="text-[11px] font-medium text-[#9CA3AF] tracking-wider">
            {service.number}
          </span>
        </div>

        <h3 className="text-[16px] font-semibold text-[#111111] leading-snug mb-2 group-hover:text-[#215BFF] transition-colors">
          {service.title}
        </h3>

        <p className="text-[13px] leading-relaxed text-[#666666]">
          {service.shortDescription}
        </p>

        {!compact && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {service.techStack.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="text-[11px] px-2 py-0.5 rounded-full border border-[#E5E7EB] text-[#666666] bg-white"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="mt-4 sm:mt-5 pt-1 sm:pt-2">
        <Link
          to={`/services/${service.slug}`}
          className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#111111] group-hover:text-[#215BFF] transition-colors"
        >
          <span>Learn More</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      </div>
    </motion.div>
  );
}
