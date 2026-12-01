import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { HERO_SAMPLE_STATS } from '../data/agencyData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onExploreWork: () => void;
  onGetInTouch: () => void;
}

export function HeroSection({ onExploreWork, onGetInTouch }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative bg-navy-900 text-white border-b border-white/10 overflow-hidden"
    >
      {/* Subtle architectural radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 w-[640px] h-[640px] rounded-full bg-electric-600/12 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-12 lg:pt-20 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left column: Headline, supporting copy, two primary/secondary actions */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-medium text-electric-500 tracking-wide mb-4">
              Web Engineering · UI/UX Systems · Technical SEO
            </p>

            <h1 className="font-display text-[clamp(2.25rem,4vw,3.65rem)] font-bold leading-[1.08] tracking-tight text-white text-balance mb-6">
              We Build Digital Experiences That Drive Growth.
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl mb-8">
              Nexora Digital Studio partners with ambitious businesses to engineer custom
              websites, mobile applications, bespoke software, and high-velocity SEO systems
              built for measurable commercial outcomes.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreWork}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] text-sm font-semibold text-white bg-electric-600 hover:bg-electric-500 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-500 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900"
              >
                <span>Explore Our Work</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onGetInTouch}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] text-sm font-semibold text-white bg-white/5 hover:bg-white/10 border border-white/15 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-500 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="w-4 h-4 text-slate-300" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right column: High-craft 16:9 studio & digital engineering visual */}
          <div className="lg:col-span-6 flex items-stretch">
            <div className="relative w-full aspect-video lg:aspect-auto lg:min-h-[380px] rounded-xl overflow-hidden border border-white/12 bg-navy-850">
              <SafeImage
                src="/src/assets/images/hero_nexora_studio_1796024685799.jpg"
                alt="Nexora Digital Studio engineering workspace with dual-monitor web development workstations and dark navy glass architecture"
                loading="eager"
                containerClassName="w-full h-full min-h-[260px]"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/65 via-transparent to-transparent"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-slate-200">
                <span>Full-Stack Product &amp; Growth Engineering</span>
                <span className="font-mono tabular-nums text-slate-300">Nexora Studio</span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column Sample Benchmark & Trust Indicator strip */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
            <p className="text-xs font-medium text-slate-400">
              Studio Engineering Standards &amp; Sample Targets
            </p>
            <p className="text-xs text-slate-400">
              Sample figures represent internal studio benchmarks rather than guaranteed outcomes
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {HERO_SAMPLE_STATS.map((stat) => (
              <div
                key={stat.label}
                className="bg-navy-850/75 border border-white/10 rounded-xl p-5"
              >
                <div className="font-display text-2xl sm:text-3xl font-bold text-white font-mono tabular-nums tracking-tight">
                  {stat.value}
                </div>
                <div className="text-sm font-semibold text-slate-100 mt-1.5">{stat.label}</div>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">{stat.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
