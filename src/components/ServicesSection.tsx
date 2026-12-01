import {
  ArrowRight,
  Code2,
  Cpu,
  Gauge,
  Globe,
  Layers,
  Search,
  Smartphone,
  TrendingUp,
} from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/agencyData';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

const ICON_MAP = {
  Search,
  Globe,
  Smartphone,
  Code2,
  Layers,
  TrendingUp,
  Cpu,
  Gauge,
} as const;

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="bg-slate-50 text-slate-900 py-20 lg:py-24 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-electric-600 mb-3">Our Services</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
              Integrated capabilities across engineering, design, and organic growth.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
            Select any service below to inspect technical deliverables, typical timelines, and how
            we structure each engagement.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service) => {
            const IconComponent = ICON_MAP[service.iconName];
            return (
              <article
                key={service.id}
                className="group bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-electric-600/50"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-lg bg-navy-900 text-white flex items-center justify-center group-hover:bg-electric-600 transition-colors duration-200">
                      <IconComponent className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs font-medium text-slate-400 tabular-nums">
                      {service.index}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-semibold text-slate-900 leading-snug mb-3">
                    {service.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-electric-600 hover:text-navy-900 transition-colors duration-150 min-h-[40px] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-600 rounded-sm"
                  >
                    <span>Learn More</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
