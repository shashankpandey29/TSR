import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { PageId } from '../types';
import { INDUSTRIES_DATA } from '../data/companyData';
import {
  ArrowRight,
  Landmark,
  HeartPulse,
  GraduationCap,
  Building2,
  ShoppingBag,
  CheckCircle2,
  ChevronRight,
} from 'lucide-react';

interface IndustriesShowcaseSectionProps {
  setCurrentPage: (page: PageId) => void;
  onSelectIndustry?: (industryId: string) => void;
}

const getIndustryIcon = (id: string, className = 'w-5 h-5') => {
  switch (id) {
    case 'banking-finance':
      return <Landmark className={className} />;
    case 'healthcare':
      return <HeartPulse className={className} />;
    case 'education':
      return <GraduationCap className={className} />;
    case 'real-estate':
      return <Building2 className={className} />;
    case 'retail':
      return <ShoppingBag className={className} />;
    default:
      return <Building2 className={className} />;
  }
};

export const IndustriesShowcaseSection: React.FC<IndustriesShowcaseSectionProps> = ({
  setCurrentPage,
  onSelectIndustry,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activeIndustry = INDUSTRIES_DATA[activeIndex] || INDUSTRIES_DATA[0];
  const indexLabel = String(activeIndex + 1).padStart(2, '0');

  return (
    <section className="py-20 bg-slate-100/80 dark:bg-slate-900/60 border-y border-slate-200 dark:border-slate-800 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: shouldReduceMotion ? 0.1 : 0.5 }}
          className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-4"
        >
          <div className="space-y-2">
            <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 uppercase tracking-widest">
              Industry Vertical Solutions
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-['Outfit',sans-serif] tracking-tight">
              Specialized Sector Software Engineering
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setCurrentPage('industries')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>View All Supported Industries</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>

        {/* Interactive Asymmetric Split Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left 5 Cols: Sector Index Rail */}
          <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-3 shadow-sm flex flex-col justify-between gap-1.5">
            {INDUSTRIES_DATA.map((ind, idx) => {
              const isActive = idx === activeIndex;
              const num = String(idx + 1).padStart(2, '0');

              return (
                <button
                  key={ind.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isActive}
                  className={`w-full text-left px-4 py-3.5 rounded-xl transition-all duration-200 flex items-center justify-between gap-3 cursor-pointer group ${
                    isActive
                      ? 'bg-[#07163b] dark:bg-blue-950 text-white shadow-md'
                      : 'bg-transparent hover:bg-slate-50 dark:hover:bg-slate-800/70 text-slate-800 dark:text-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`text-xs font-mono tabular-nums font-bold shrink-0 ${
                        isActive
                          ? 'text-emerald-400'
                          : 'text-slate-400 dark:text-slate-500 group-hover:text-blue-700 dark:group-hover:text-blue-400'
                      }`}
                    >
                      {num}
                    </span>

                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                        isActive
                          ? 'bg-emerald-500 text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 group-hover:bg-blue-50 dark:group-hover:bg-slate-700 group-hover:text-blue-700 dark:group-hover:text-blue-300'
                      }`}
                    >
                      {getIndustryIcon(ind.id, 'w-5 h-5 stroke-[1.75]')}
                    </div>

                    <div className="min-w-0">
                      <div
                        className={`font-semibold text-base font-['Outfit',sans-serif] tracking-tight truncate ${
                          isActive ? 'text-white' : 'text-slate-900 dark:text-white'
                        }`}
                      >
                        {ind.name}
                      </div>
                      <p
                        className={`text-xs truncate mt-0.5 ${
                          isActive ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {ind.tagline}
                      </p>
                    </div>
                  </div>

                  <ChevronRight
                    className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                      isActive
                        ? 'text-emerald-400 translate-x-0.5'
                        : 'text-slate-400 dark:text-slate-500 group-hover:translate-x-0.5'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right 7 Cols: Live Sector Spotlight Panel */}
          <div className="lg:col-span-7 relative rounded-2xl overflow-hidden bg-[#051238] text-white shadow-xl border border-blue-900/60 min-h-[430px] flex">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndustry.id}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: shouldReduceMotion ? 0.1 : 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-full p-7 sm:p-10 flex flex-col justify-between"
              >
                {/* Background Image + Gradient Scrim */}
                {!failedImages[activeIndustry.id] && (
                  <img
                    src={activeIndustry.imageUrl}
                    alt={`${activeIndustry.name} IT solutions by TechSR Solution`}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [activeIndustry.id]: true }))
                    }
                    className="absolute inset-0 w-full h-full object-cover opacity-35"
                  />
                )}
                <div
                  className="absolute inset-0 bg-gradient-to-tr from-[#051238] via-[#051238]/92 to-[#0b2559]/75"
                  aria-hidden="true"
                />

                {/* Top Meta Row */}
                <div className="relative z-10 flex items-center justify-between gap-4 border-b border-white/10 pb-5">
                  <div className="flex items-center gap-2.5 text-xs font-mono tabular-nums uppercase tracking-widest text-emerald-400 font-semibold">
                    <span>{indexLabel}</span>
                    <span className="text-white/30" aria-hidden="true">/</span>
                    <span>{activeIndustry.name}</span>
                  </div>

                  <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-emerald-400 shrink-0">
                    {getIndustryIcon(activeIndustry.id, 'w-5 h-5 stroke-[1.75]')}
                  </div>
                </div>

                {/* Main Sector Narrative & Engineering Deliverables */}
                <div className="relative z-10 py-6 space-y-5">
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-white font-['Outfit',sans-serif] tracking-tight">
                      {activeIndustry.name}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
                      {activeIndustry.overview}
                    </p>
                  </div>

                  <div className="space-y-2.5 pt-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-blue-200">
                      What We Engineer
                    </p>
                    <ul className="space-y-2 text-sm text-slate-100">
                      {activeIndustry.solutions.map((solution, sIdx) => (
                        <li key={sIdx} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{solution}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Bottom Standards + Primary CTA */}
                <div className="relative z-10 pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {activeIndustry.complianceStandards.join(' · ')}
                  </p>

                  <button
                    type="button"
                    onClick={() =>
                      onSelectIndustry
                        ? onSelectIndustry(activeIndustry.id)
                        : setCurrentPage('industries')
                    }
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-semibold shadow-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Explore {activeIndustry.name}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
