import {
  Compass,
  Cpu,
  Gauge,
  MonitorSmartphone,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/agencyData';

const PILLAR_ICONS = {
  Cpu,
  Compass,
  MonitorSmartphone,
  Gauge,
  Users,
  ShieldCheck,
} as const;

export function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      className="bg-white text-slate-900 py-20 lg:py-24 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Sticky left editorial header */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <p className="text-sm font-semibold text-electric-600 mb-3">Why Choose Us</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance mb-4">
              Engineered for reliability, speed, and long-term clarity.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              We treat every website and software product as critical business infrastructure—never
              an afterthought assembled from fragile templates.
            </p>
          </div>

          {/* Right 2-column structured pillars */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {WHY_CHOOSE_US.map((item) => {
              const Icon = PILLAR_ICONS[item.iconName];
              return (
                <div
                  key={item.title}
                  className="bg-slate-50/70 border border-slate-200 rounded-xl p-6 transition-colors duration-150 hover:bg-white hover:border-electric-600/40"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 text-electric-600 flex items-center justify-center">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs font-medium text-slate-400 tabular-nums">
                      {item.index}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-semibold text-slate-900 mb-2">
                    {item.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
