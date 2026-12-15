import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { PageId } from '../types';
import { INDUSTRIES_DATA } from '../data/companyData';
import { PageHeader } from '../components/PageHeader';
import { SEOHead } from '../components/SEOHead';
import {
  Landmark,
  HeartPulse,
  GraduationCap,
  Building2,
  ShoppingBag,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';

interface IndustriesPageProps {
  setCurrentPage: (page: PageId) => void;
  selectedIndustryId?: string | null;
  onSelectIndustry?: (industryId: string | null) => void;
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

export const IndustriesPage: React.FC<IndustriesPageProps> = ({
  setCurrentPage,
  selectedIndustryId = null,
  onSelectIndustry,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<string>(
    selectedIndustryId && INDUSTRIES_DATA.some((i) => i.id === selectedIndustryId)
      ? selectedIndustryId
      : INDUSTRIES_DATA[0].id
  );
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (selectedIndustryId && INDUSTRIES_DATA.some((i) => i.id === selectedIndustryId)) {
      setActiveTab(selectedIndustryId);
    }
  }, [selectedIndustryId]);

  const activeIndex = Math.max(
    0,
    INDUSTRIES_DATA.findIndex((i) => i.id === activeTab)
  );
  const selectedIndustry = INDUSTRIES_DATA[activeIndex] || INDUSTRIES_DATA[0];
  const indexLabel = String(activeIndex + 1).padStart(2, '0');

  const handleSelectTab = (industryId: string) => {
    setActiveTab(industryId);
    onSelectIndustry?.(industryId);
  };

  const industriesJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    'name': 'Industries Served by TechSR Solution',
    'itemListElement': INDUSTRIES_DATA.map((ind, idx) => ({
      '@type': 'ListItem',
      'position': idx + 1,
      'item': {
        '@type': 'Thing',
        'name': ind.name,
        'description': ind.tagline,
      },
    })),
  };

  return (
    <div className="bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 min-h-screen font-sans transition-colors duration-200">
      <SEOHead
        title={
          selectedIndustryId
            ? `${selectedIndustry.name} Software Solutions | TechSR Solution`
            : 'Industries | TechSR Solution'
        }
        description="Domain-specific software engineering by TechSR Solution in Mumbai for Banking, Healthcare, Education, Real Estate, and Retail organizations."
        keywords="TechSR Solution industries, banking software development, healthcare software solutions, education LMS software, real estate PropTech, retail IT Mumbai"
        canonicalPath={selectedIndustryId ? `/industries/${selectedIndustry.id}` : '/industries'}
        jsonLd={industriesJsonLd}
      />

      <PageHeader
        title="Industries"
        subtitle="Specialized enterprise software and compliance architectures built around domain-specific operational demands."
        badge="Sector Solutions"
        setCurrentPage={setCurrentPage}
      />

      {/* Interactive Sector Selector Rail */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6">
        <div className="bg-slate-100/90 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
          {INDUSTRIES_DATA.map((ind, idx) => {
            const isActive = ind.id === selectedIndustry.id;
            const num = String(idx + 1).padStart(2, '0');

            return (
              <button
                key={ind.id}
                type="button"
                onClick={() => handleSelectTab(ind.id)}
                aria-pressed={isActive}
                className={`px-4 py-3 rounded-xl text-left transition-all duration-200 flex items-center gap-3 cursor-pointer ${
                  isActive
                    ? 'bg-[#07163b] dark:bg-blue-950 text-white shadow-md'
                    : 'bg-transparent hover:bg-white dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                <span
                  className={`text-xs font-mono tabular-nums font-bold shrink-0 ${
                    isActive ? 'text-emerald-400' : 'text-slate-400 dark:text-slate-500'
                  }`}
                >
                  {num}
                </span>
                <span
                  className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                    isActive
                      ? 'bg-emerald-500 text-white'
                      : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {getIndustryIcon(ind.id, 'w-4 h-4 stroke-[1.75]')}
                </span>
                <span className="text-xs sm:text-sm font-semibold font-['Outfit',sans-serif] truncate">
                  {ind.name}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Sector Deep-Dive */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedIndustry.id}
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
          transition={{ duration: shouldReduceMotion ? 0.1 : 0.25, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Hero Spotlight Panel */}
          <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-10">
            <div className="rounded-2xl overflow-hidden bg-[#051238] text-white border border-blue-900/60 shadow-xl grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2.5 text-xs font-mono tabular-nums uppercase tracking-widest text-emerald-400 font-semibold">
                    <span>{indexLabel}</span>
                    <span className="text-white/30" aria-hidden="true">
                      /
                    </span>
                    <span>{selectedIndustry.name}</span>
                  </div>

                  <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-['Outfit',sans-serif] tracking-tight">
                    {selectedIndustry.name}
                  </h2>

                  <p className="text-sm sm:text-base font-medium text-emerald-300 leading-relaxed">
                    {selectedIndustry.tagline}
                  </p>

                  <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
                    {selectedIndustry.overview}
                  </p>
                </div>

                <div className="pt-5 border-t border-white/10 space-y-4">
                  <div className="flex items-start gap-2.5 text-xs text-slate-300">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{selectedIndustry.complianceStandards.join(' · ')}</span>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() => setCurrentPage('contact')}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold shadow-md transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <span>Contact Us</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full bg-gradient-to-br from-blue-900 via-[#07163b] to-emerald-900/60 overflow-hidden">
                {!failedImages[selectedIndustry.id] ? (
                  <img
                    src={selectedIndustry.imageUrl}
                    alt={`${selectedIndustry.name} software engineering by TechSR Solution`}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [selectedIndustry.id]: true }))
                    }
                    className="w-full h-full object-cover lg:absolute lg:inset-0"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                    <div className="w-16 h-16 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-emerald-400 mb-3">
                      {getIndustryIcon(selectedIndustry.id, 'w-8 h-8')}
                    </div>
                    <p className="text-sm font-semibold text-white">{selectedIndustry.name}</p>
                  </div>
                )}
                <div
                  className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#051238]/75 via-[#051238]/20 to-transparent pointer-events-none"
                  aria-hidden="true"
                />
              </div>
            </div>
          </section>

          {/* 2-Column Offset-Accent Architectural Cards: Challenges & Solutions */}
          <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
              {/* Card 1: Critical Domain Challenges */}
              <div className="relative pt-6 pr-6 sm:pt-7 sm:pr-7 pb-6 pl-4">
                <div
                  className="absolute top-0 right-0 w-3/4 h-56 sm:h-64 bg-emerald-500 dark:bg-emerald-500/90"
                  aria-hidden="true"
                />
                <div
                  className="absolute bottom-0 left-0 grid grid-cols-4 gap-2 z-20 pointer-events-none"
                  aria-hidden="true"
                >
                  {Array.from({ length: 24 }).map((_, dotIdx) => (
                    <span
                      key={dotIdx}
                      className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400"
                    />
                  ))}
                </div>

                <article className="relative z-10 bg-[#07163b] dark:bg-slate-900 border border-blue-900/60 dark:border-blue-800/70 text-white p-8 sm:p-10 min-h-[340px] flex flex-col justify-between shadow-xl overflow-hidden">
                  <div
                    className="absolute -bottom-16 -right-12 w-56 h-56 rounded-full border border-emerald-400/35 pointer-events-none"
                    aria-hidden="true"
                  />

                  <div className="relative z-10 space-y-5">
                    <h3 className="text-2xl sm:text-[1.7rem] font-semibold text-white font-['Outfit',sans-serif] tracking-tight leading-snug">
                      Critical Domain Challenges
                    </h3>
                    <ul className="space-y-4 text-sm sm:text-[0.94rem] text-slate-200 dark:text-slate-300 leading-relaxed">
                      {selectedIndustry.challenges.map((challenge, cIdx) => (
                        <li key={cIdx} className="flex items-start gap-3">
                          <AlertCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                          <span>{challenge}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className="relative z-10 pt-8 flex flex-col gap-0.5 text-white/80 text-sm font-light leading-none select-none"
                    aria-hidden="true"
                  >
                    <span>&times;</span>
                    <span>&times;</span>
                  </div>
                </article>
              </div>

              {/* Card 2: Tailored Engineering Solutions */}
              <div className="relative pt-6 pr-6 sm:pt-7 sm:pr-7 pb-6 pl-4">
                <div
                  className="absolute top-0 right-0 w-3/4 h-56 sm:h-64 bg-emerald-500 dark:bg-emerald-500/90"
                  aria-hidden="true"
                />
                <div
                  className="absolute bottom-0 left-0 grid grid-cols-4 gap-2 z-20 pointer-events-none"
                  aria-hidden="true"
                >
                  {Array.from({ length: 24 }).map((_, dotIdx) => (
                    <span
                      key={dotIdx}
                      className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400"
                    />
                  ))}
                </div>

                <article className="relative z-10 bg-[#07163b] dark:bg-slate-900 border border-blue-900/60 dark:border-blue-800/70 text-white p-8 sm:p-10 min-h-[340px] flex flex-col justify-between shadow-xl overflow-hidden">
                  <div
                    className="absolute -bottom-16 -right-12 w-56 h-56 rounded-full border border-emerald-400/35 pointer-events-none"
                    aria-hidden="true"
                  />

                  <div className="relative z-10 space-y-5">
                    <h3 className="text-2xl sm:text-[1.7rem] font-semibold text-white font-['Outfit',sans-serif] tracking-tight leading-snug">
                      What TechSR Engineers
                    </h3>
                    <ul className="space-y-4 text-sm sm:text-[0.94rem] text-slate-200 dark:text-slate-300 leading-relaxed">
                      {selectedIndustry.solutions.map((solution, sIdx) => (
                        <li key={sIdx} className="flex items-start gap-3">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                          <span>{solution}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className="relative z-10 pt-8 flex flex-col gap-0.5 text-white/80 text-sm font-light leading-none select-none"
                    aria-hidden="true"
                  >
                    <span>&times;</span>
                    <span>&times;</span>
                  </div>
                </article>
              </div>
            </div>
          </section>

          {/* Bottom Sector Consultation CTA */}
          <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20">
            <div className="border-t border-slate-200 dark:border-slate-800 pt-10 space-y-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white font-['Outfit',sans-serif] tracking-tight">
                Request Consultation for {selectedIndustry.name}
              </h2>
              <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
                <button
                  type="button"
                  onClick={() => setCurrentPage('contact')}
                  className="text-emerald-600 dark:text-emerald-400 font-semibold hover:underline cursor-pointer"
                >
                  Share your requirements with us
                </button>
                , and our Mumbai engineering leads will architect a compliant solution for your {selectedIndustry.name.toLowerCase()} workflows.
              </p>
              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => setCurrentPage('contact')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold shadow-sm transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </section>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
