import { SafeImage } from './SafeImage';

const PILLARS = [
  {
    title: 'Our Vision',
    body: 'To set a higher standard for digital craft where engineering rigor, editorial design, and search visibility work as a single cohesive system rather than disconnected silos.',
  },
  {
    title: 'Our Mission',
    body: 'We help growth-minded organizations replace slow, fragmented digital assets with fast, accessible, conversion-ready web, mobile, and custom software products.',
  },
  {
    title: 'Our Approach & Quality Standard',
    body: 'Every engagement starts with domain discovery and technical architecture. We write clean TypeScript, enforce WCAG AA contrast and semantic HTML, and verify Core Web Vitals before launch.',
  },
];

export function AboutSection() {
  return (
    <section id="about" className="bg-white text-slate-900 py-20 lg:py-24 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left column: Documentary studio workspace visual */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 min-h-[300px] lg:min-h-[420px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <SafeImage
                src="/src/assets/images/about_nexora_workspace_1796024686193.jpg"
                alt="Nexora Digital Studio designers and engineers collaborating around architectural wireframes and laptops"
                containerClassName="w-full h-full min-h-[300px]"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-xs text-slate-500 mt-3">
              Product strategy, interface engineering, and technical search architecture under one roof.
            </p>
          </div>

          {/* Right column: About Us narrative + Vision, Mission, Approach */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm font-semibold text-electric-600 mb-3">About Nexora Digital Studio</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance mb-5">
              Built by engineers and designers who care about measurable craft.
            </h2>
            <p className="text-base text-slate-600 leading-relaxed max-w-2xl mb-10">
              Too many agencies separate visual design from software performance and search
              architecture. At Nexora Digital Studio, senior product designers, full-stack
              developers, and technical SEO specialists collaborate from day one—shipping digital
              products that look authoritative, load fast, and compound organic demand.
            </p>

            <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
              {PILLARS.map((item, idx) => (
                <div key={item.title} className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6">
                  <div className="sm:col-span-4 flex items-baseline gap-2.5">
                    <span className="font-mono text-xs font-medium text-electric-600 tabular-nums">
                      0{idx + 1}.
                    </span>
                    <h3 className="font-display text-base font-semibold text-slate-900">
                      {item.title}
                    </h3>
                  </div>
                  <p className="sm:col-span-8 text-sm text-slate-600 leading-relaxed">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
