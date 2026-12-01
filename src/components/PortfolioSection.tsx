import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  CONCEPT_PROJECTS,
  type ConceptProject,
  type ProjectCategory,
} from '../data/agencyData';
import { SafeImage } from './SafeImage';

interface PortfolioSectionProps {
  onSelectProject: (project: ConceptProject) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Web & Software',
  'Mobile & UI/UX',
  'SEO & Growth',
];

export function PortfolioSection({ onSelectProject }: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const filteredProjects =
    activeCategory === 'All'
      ? CONCEPT_PROJECTS
      : CONCEPT_PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section
      id="portfolio"
      className="bg-navy-850 text-white py-20 lg:py-24 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-electric-500 mb-3">
              Selected Concept Portfolio
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              Architectural demonstration builds across industries.
            </h2>
            <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed">
              The case studies below are original studio demonstration concepts illustrating our
              engineering standards, interface clarity, and target performance benchmarks—not
              historical client engagements.
            </p>
          </div>

          {/* Interactive category filter controls */}
          <div
            role="tablist"
            aria-label="Filter concept projects by category"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-navy-900 border border-white/10 rounded-lg self-start lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 min-h-[40px] text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-500 ${
                    isActive
                      ? 'bg-electric-600 text-white'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group bg-navy-900 border border-white/10 rounded-xl overflow-hidden flex flex-col justify-between transition-all duration-200 hover:border-electric-500/60"
            >
              <div>
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`Inspect ${project.title} concept case study`}
                  className="block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-500"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-navy-950 border-b border-white/10">
                    <SafeImage
                      src={project.image}
                      alt={project.imageAlt}
                      fallbackTitle={project.title}
                      containerClassName="w-full h-full"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                </button>

                <div className="p-6 sm:p-7">
                  {/* Unboxed quiet metadata line per Zero-Pill discipline */}
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-3">
                    <span className="text-electric-500 font-medium">Concept Project</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{project.year}</span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight mb-3">
                    {project.title}
                  </h3>

                  <p className="text-sm text-slate-300 leading-relaxed mb-5">{project.summary}</p>

                  <div className="grid grid-cols-2 gap-4 py-4 border-t border-b border-white/10">
                    <div>
                      <div className="text-xs text-slate-400">Primary Target</div>
                      <div className="font-mono text-sm font-semibold text-white tabular-nums mt-0.5">
                        {project.primaryMetric}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-400">Architecture Focus</div>
                      <div className="font-mono text-sm font-semibold text-white tabular-nums mt-0.5">
                        {project.secondaryMetric}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-6 sm:px-7 pb-6 flex items-center justify-between gap-4">
                <span className="text-xs text-slate-400 truncate">
                  {project.servicesUsed.slice(0, 2).join(' · ')}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-electric-500 transition-colors duration-150 min-h-[40px] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-500 rounded-sm"
                >
                  <span>View Case Study</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
