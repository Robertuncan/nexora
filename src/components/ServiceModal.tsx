import { useEffect } from 'react';
import { ArrowRight, CheckCircle2, Clock, X } from 'lucide-react';
import type { ServiceId, ServiceItem } from '../data/agencyData';

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onInquireService: (serviceId: ServiceId) => void;
}

export function ServiceModal({ service, onClose, onInquireService }: ServiceModalProps) {
  useEffect(() => {
    if (!service) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-navy-950/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white text-slate-900 rounded-2xl border border-slate-200 p-6 sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-200">
          <div>
            <p className="text-xs font-medium text-electric-600 mb-1.5">
              Service Specification · {service.index}
            </p>
            <h3
              id="service-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
            >
              {service.title}
            </h3>
          </div>

          <button
            type="button"
            aria-label="Close service details"
            onClick={onClose}
            className="w-10 h-10 shrink-0 rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="py-6 space-y-6">
          <p className="text-base text-slate-600 leading-relaxed">{service.fullDescription}</p>

          <div>
            <h4 className="font-display text-sm font-semibold text-slate-900 mb-3">
              Key Deliverables
            </h4>
            <ul className="space-y-2.5">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2
                    className="w-4 h-4 text-electric-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 mb-1">
                <Clock className="w-4 h-4 text-electric-600" aria-hidden="true" />
                <span>Typical Engagement</span>
              </div>
              <p className="text-sm text-slate-600">{service.typicalTimeline}</p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
              <div className="text-xs font-semibold text-slate-900 mb-1">Expected Impact</div>
              <p className="text-sm text-slate-600">{service.expectedOutcome}</p>
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-slate-900 mb-2">
              Core Tooling &amp; Stack
            </h4>
            <p className="text-sm text-slate-600">
              {service.technologies.join(' · ')}
            </p>
          </div>
        </div>

        <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 min-h-[44px] text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors cursor-pointer"
          >
            Close
          </button>

          <button
            type="button"
            onClick={() => onInquireService(service.id)}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-electric-600 hover:bg-electric-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-600"
          >
            <span>Request Proposal for This Service</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
