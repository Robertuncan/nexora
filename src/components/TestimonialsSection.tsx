import { Quote } from 'lucide-react';
import { SAMPLE_TESTIMONIALS } from '../data/agencyData';

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="bg-slate-50 text-slate-900 py-20 lg:py-24 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-electric-600 mb-3">
              Sample Client Perspectives
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
              Illustrative outcomes across web, product, and search engagements.
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 max-w-md leading-relaxed">
            Sample Testimonials: The quotes below are representative demonstration examples used
            to illustrate engagement structure until verified client reviews are published.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {SAMPLE_TESTIMONIALS.map((item) => (
            <figure
              key={item.id}
              className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <Quote className="w-5 h-5 text-electric-600 shrink-0" aria-hidden="true" />
                  <span className="text-xs font-medium text-slate-500 truncate">
                    Sample Testimonial
                  </span>
                </div>

                <blockquote className="text-sm sm:text-base text-slate-700 leading-relaxed mb-6">
                  “{item.quote}”
                </blockquote>
              </div>

              <figcaption className="pt-5 border-t border-slate-100">
                <div className="font-display text-sm font-semibold text-slate-900">
                  {item.name}
                </div>
                <div className="text-xs text-slate-600 mt-0.5">{item.role}</div>
                <div className="text-xs text-slate-500 mt-0.5">{item.organization}</div>
                <div className="text-xs font-medium text-electric-600 mt-2">
                  {item.serviceArea}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
