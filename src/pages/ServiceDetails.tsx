import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { AnimatedHeadline } from '../components/AnimatedHeadline';
import { ActionButton } from '../components/Button';
import { SectionIndicator } from '../components/SectionIndicator';
import { servicesData } from '../data/services';
import { NotFound } from './NotFound';

export function ServiceDetails() {
  const { slug } = useParams<{ slug: string }>();
  const service = servicesData.find((item) => item.slug === slug);

  if (!service) {
    return <NotFound />;
  }

  const otherServices = servicesData.filter((item) => item.slug !== service.slug).slice(0, 3);

  return (
    <div>
      <section className="pt-10 sm:pt-14 pb-16 lg:pb-20">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-start gap-6 lg:gap-10">
            <SectionIndicator active={service.number} items={['01', '02', '03', '04', '05', '06']} className="pt-12 shrink-0" />

            <div className="flex-1 space-y-12">
              <div className="space-y-6">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 text-[12px] font-medium text-[#666666] hover:text-[#215BFF] transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>All Services</span>
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
                  <div className="lg:col-span-7 space-y-4">
                    <span className="text-[11px] font-semibold uppercase tracking-widest text-[#215BFF]">
                      Service {service.number}
                    </span>
                    <AnimatedHeadline
                      lines={[service.title]}
                      className="text-[44px] sm:text-[56px] lg:text-[64px]"
                    />
                    <p className="text-[15px] sm:text-[16px] text-[#333333] leading-relaxed max-w-2xl">
                      {service.overview}
                    </p>
                  </div>

                  <div className="lg:col-span-5 rounded-2xl border border-[#E5E7EB] bg-[#F8F9FC] p-6 space-y-3">
                    <p className="text-[11px] font-semibold uppercase tracking-widest text-[#666666]">
                      Ideal For
                    </p>
                    <p className="text-[13px] text-[#111111] leading-relaxed">
                      {service.idealFor}
                    </p>
                    <div className="pt-2">
                      <ActionButton to="/get-a-quote" variant="blue" icon="right">
                        Request Quote for {service.title}
                      </ActionButton>
                    </div>
                  </div>
                </div>
              </div>

              {/* Capabilities & Deliverables */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-10 border-t border-[#E5E7EB]">
                <div className="lg:col-span-7 space-y-5">
                  <h2 className="text-xl font-semibold text-[#111111]">Core Capabilities</h2>
                  <div className="divide-y divide-[#E5E7EB] border-t border-b border-[#E5E7EB]">
                    {service.capabilities.map((cap) => (
                      <div key={cap.title} className="py-5 space-y-1.5">
                        <h3 className="text-[15px] font-semibold text-[#111111]">{cap.title}</h3>
                        <p className="text-[13px] text-[#666666] leading-relaxed">
                          {cap.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-6">
                  <div className="rounded-2xl border border-[#E5E7EB] p-6 space-y-4">
                    <h2 className="text-base font-semibold text-[#111111]">Key Deliverables</h2>
                    <ul className="space-y-3">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-[13px] text-[#333333]">
                          <CheckCircle2 className="w-4 h-4 text-[#215BFF] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-[#E5E7EB] p-6 space-y-3">
                    <h2 className="text-base font-semibold text-[#111111]">Technologies Used</h2>
                    <div className="flex flex-wrap gap-2">
                      {service.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="text-[12px] px-3 py-1 rounded-full border border-[#E5E7EB] bg-[#F8F9FC] text-[#111111]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Related Services */}
              <div className="pt-10 border-t border-[#E5E7EB] space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-[#111111]">Explore Other Services</h2>
                  <ActionButton to="/services" variant="link" icon="right">
                    All Services
                  </ActionButton>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {otherServices.map((other) => (
                    <Link
                      key={other.slug}
                      to={`/services/${other.slug}`}
                      className="rounded-2xl border border-[#E5E7EB] p-6 hover:border-[#215BFF] transition-colors space-y-2"
                    >
                      <span className="text-[11px] font-medium text-[#215BFF]">{other.number}</span>
                      <h3 className="text-[16px] font-semibold text-[#111111]">{other.title}</h3>
                      <p className="text-[13px] text-[#666666]">{other.shortDescription}</p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
