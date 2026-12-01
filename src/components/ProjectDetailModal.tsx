import { useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';
import type { ConceptProject, ServiceId } from '../data/agencyData';
import { SafeImage } from './SafeImage';

interface ProjectDetailModalProps {
  project: ConceptProject | null;
  onClose: () => void;
  onRequestSimilarBuild: (serviceId: ServiceId) => void;
}

export function ProjectDetailModal({
  project,
  onClose,
  onRequestSimilarBuild,
}: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-navy-950/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-white text-slate-900 rounded-2xl border border-slate-200"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm px-6 sm:px-8 py-5 border-b border-slate-200 flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-1">
              <span className="font-semibold text-electric-600">{project.conceptLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{project.category}</span>
            </div>
            <h3
              id="project-modal-title"
              className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            aria-label="Close project case study"
            onClick={onClose}
            className="w-10 h-10 shrink-0 rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Hero preview */}
        <div className="p-6 sm:p-8 space-y-8">
          <div className="aspect-[16/9] w-full rounded-xl overflow-hidden border border-slate-200 bg-navy-950">
            <SafeImage
              src={project.image}
              alt={project.imageAlt}
              fallbackTitle={project.title}
              containerClassName="w-full h-full"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Transparent Concept Notice */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs sm:text-sm text-slate-600">
            <strong className="font-semibold text-slate-900">Concept Disclosure:</strong> This
            case study is an internal Nexora Digital Studio demonstration blueprint designed to
            show our technical architecture and target performance standards.
          </div>

          {/* Target Outcomes */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {project.targetOutcomes.map((metric) => (
              <div
                key={metric.label}
                className="bg-navy-900 text-white rounded-xl p-5 border border-navy-800"
              >
                <div className="font-mono text-2xl font-bold tabular-nums text-white">
                  {metric.value}
                </div>
                <div className="text-sm font-semibold text-slate-100 mt-1">{metric.label}</div>
                <p className="text-xs text-slate-400 mt-1">{metric.note}</p>
              </div>
            ))}
          </div>

          {/* Overview / Challenge / Solution */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            <div>
              <h4 className="font-display text-sm font-semibold text-slate-900 mb-2">
                01. Concept Overview
              </h4>
              <p className="text-sm text-slate-600 leading-relaxed">{project.overview}</p>
            </div>
            <div>
              <h4 className="font-display text-sm font-semibold text-slate-900 mb-2">
                02. Problem Space
              </h4>
              <p className="text-sm text-slate-600 leading-relaxed">{project.challenge}</p>
            </div>
            <div>
              <h4 className="font-display text-sm font-semibold text-slate-900 mb-2">
                03. Engineered Solution
              </h4>
              <p className="text-sm text-slate-600 leading-relaxed">{project.solution}</p>
            </div>
          </div>

          {/* Stack & Services */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-slate-200">
            <div>
              <h4 className="font-display text-sm font-semibold text-slate-900 mb-2">
                Disciplines Demonstrated
              </h4>
              <p className="text-sm text-slate-600">{project.servicesUsed.join(' · ')}</p>
            </div>
            <div>
              <h4 className="font-display text-sm font-semibold text-slate-900 mb-2">
                Reference Technology Stack
              </h4>
              <p className="font-mono text-xs text-slate-600 leading-relaxed">
                {project.techStack.join(' · ')}
              </p>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 sm:px-8 py-5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 min-h-[44px] text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors cursor-pointer"
          >
            Back to Portfolio
          </button>

          <button
            type="button"
            onClick={() => onRequestSimilarBuild(project.relatedServiceId)}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-electric-600 hover:bg-electric-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-600"
          >
            <span>Discuss a Similar Build</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
