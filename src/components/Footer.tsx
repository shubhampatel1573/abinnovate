import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { BrandLogo, SparkleStar } from './BrandMark';
import { agencyInfo } from '../data/agency';
import { projectsData } from '../data/projects';
import { servicesData } from '../data/services';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const year = CURRENT_YEAR;

  return (
    <footer className="bg-[#F8F9FC] border-t border-[#E5E7EB]">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2">
              <BrandLogo />
              <SparkleStar size={14} color="#215BFF" />
            </div>
            <p className="text-[13px] leading-relaxed text-[#666666] max-w-xs">
              A creative digital product studio crafting modern websites, mobile applications, custom SaaS, and AI-powered experiences.
            </p>
            <div className="pt-2 space-y-2 text-[13px] text-[#111111]">
              <a
                href={`mailto:${agencyInfo.email}`}
                className="flex items-center gap-2.5 hover:text-[#215BFF] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#215BFF]" strokeWidth={1.75} />
                <span>{agencyInfo.email}</span>
              </a>
              <a
                href={agencyInfo.phoneHref}
                className="flex items-center gap-2.5 hover:text-[#215BFF] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#215BFF]" strokeWidth={1.75} />
                <span>{agencyInfo.phone}</span>
              </a>
              <div className="flex items-center gap-2.5 text-[#666666]">
                <MapPin className="w-3.5 h-3.5 text-[#215BFF]" strokeWidth={1.75} />
                <span>{agencyInfo.location}</span>
              </div>
            </div>
          </div>

          {/* Studio Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-widest text-[#666666]">
              Studio
            </h3>
            <ul className="space-y-2.5 text-[13px]">
              <li>
                <Link to="/" className="text-[#111111] hover:text-[#215BFF] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-[#111111] hover:text-[#215BFF] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/process" className="text-[#111111] hover:text-[#215BFF] transition-colors">
                  Our Process
                </Link>
              </li>
              <li>
                <Link to="/projects" className="text-[#111111] hover:text-[#215BFF] transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link to="/get-a-quote" className="text-[#111111] hover:text-[#215BFF] transition-colors">
                  Get a Quote
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-[#111111] hover:text-[#215BFF] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-widest text-[#666666]">
              Services
            </h3>
            <ul className="space-y-2.5 text-[13px]">
              {servicesData.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-[#111111] hover:text-[#215BFF] transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Selected Work & CTA */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-widest text-[#666666]">
              Featured Work
            </h3>
            <ul className="space-y-2.5 text-[13px]">
              {projectsData.map((project) => (
                <li key={project.slug}>
                  <Link
                    to={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1 text-[#111111] hover:text-[#215BFF] transition-colors"
                  >
                    <span>{project.title}</span>
                    <ArrowUpRight className="w-3 h-3 text-[#9CA3AF]" />
                  </Link>
                </li>
              ))}
            </ul>

            <div className="pt-4">
              <Link
                to="/get-a-quote"
                className="inline-flex items-center gap-2 rounded-full bg-[#111111] text-white px-4 py-2 text-[12px] font-medium hover:bg-[#215BFF] transition-colors"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Legal / Copyright Bar */}
        <div className="mt-12 pt-6 border-t border-[#E5E7EB] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px] text-[#666666]">
          <p>&copy; {year} {agencyInfo.brandName}. Built in {agencyInfo.location}.</p>
          <div className="flex flex-wrap items-center gap-5">
            {agencyInfo.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#215BFF] transition-colors"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
