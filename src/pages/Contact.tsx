import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { AnimatedHeadline } from '../components/AnimatedHeadline';
import { ContactForm } from '../components/ContactForm';
import { SectionIndicator } from '../components/SectionIndicator';
import { agencyInfo } from '../data/agency';

export function Contact() {
  return (
    <section className="pt-10 sm:pt-14 lg:pt-16 pb-20 lg:pb-28 overflow-hidden">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex items-start gap-6 lg:gap-10">
          <SectionIndicator active="01" className="pt-10 shrink-0" />

          <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-start">
            {/* Left Studio Info */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <AnimatedHeadline
                  lines={["Let's", 'create', 'something', 'great.']}
                  className="text-[48px] sm:text-[58px] lg:text-[66px]"
                />
                <p className="text-[13px] sm:text-[14px] text-[#333333] leading-relaxed">
                  Have a project in mind? Let&apos;s talk.
                </p>
              </div>

              {/* Direct Contact Channels matching reference */}
              <div className="space-y-4 pt-2 border-t border-[#E5E7EB]">
                <a
                  href={`mailto:${agencyInfo.email}`}
                  className="flex items-start gap-3.5 group pt-2"
                >
                  <span className="w-8 h-8 rounded-full border border-[#E5E7EB] flex items-center justify-center text-[#111111] group-hover:border-[#215BFF] group-hover:text-[#215BFF] transition-colors shrink-0">
                    <Mail className="w-3.5 h-3.5" />
                  </span>
                  <div>
                    <p className="text-[11px] font-medium text-[#666666]">Email</p>
                    <p className="text-[13px] font-medium text-[#111111] group-hover:text-[#215BFF] transition-colors">
                      {agencyInfo.email}
                    </p>
                  </div>
                </a>

                <a href={agencyInfo.phoneHref} className="flex items-start gap-3.5 group">
                  <span className="w-8 h-8 rounded-full border border-[#E5E7EB] flex items-center justify-center text-[#111111] group-hover:border-[#215BFF] group-hover:text-[#215BFF] transition-colors shrink-0">
                    <Phone className="w-3.5 h-3.5" />
                  </span>
                  <div>
                    <p className="text-[11px] font-medium text-[#666666]">Phone</p>
                    <p className="text-[13px] font-medium text-[#111111] group-hover:text-[#215BFF] transition-colors">
                      {agencyInfo.phone}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3.5">
                  <span className="w-8 h-8 rounded-full border border-[#E5E7EB] flex items-center justify-center text-[#111111] shrink-0">
                    <MapPin className="w-3.5 h-3.5" />
                  </span>
                  <div>
                    <p className="text-[11px] font-medium text-[#666666]">Location</p>
                    <p className="text-[13px] font-medium text-[#111111]">
                      {agencyInfo.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="pt-2 space-y-3">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-[#666666]">
                  Connect
                </p>
                <div className="flex flex-wrap gap-2">
                  {agencyInfo.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-[#E5E7EB] px-3.5 py-1.5 text-[12px] text-[#111111] hover:border-[#215BFF] hover:text-[#215BFF] transition-colors"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Clean Contact Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
