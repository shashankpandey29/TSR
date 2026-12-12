import React, { useState, useEffect } from 'react';
import { PageId } from '../types';
import { SERVICES_DATA } from '../data/companyData';
import { PageHeader } from '../components/PageHeader';
import { SEOHead } from '../components/SEOHead';
import {
  Code2,
  Globe,
  ShieldCheck,
  Bot,
  Layers,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Calculator,
  X,
  Sparkles,
  Workflow,
} from 'lucide-react';

interface ServicesPageProps {
  setCurrentPage: (page: PageId) => void;
  selectedServiceId?: string | null;
  onSelectService?: (serviceId: string | null) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  setCurrentPage,
  selectedServiceId = null,
  onSelectService,
}) => {
  const [quoteCalculatorOpen, setQuoteCalculatorOpen] = useState(false);

  const activeService = selectedServiceId
    ? SERVICES_DATA.find((s) => s.id === selectedServiceId) || null
    : null;
  const displayedServices = activeService ? [activeService] : SERVICES_DATA;

  // Quote estimator state
  const [quoteServiceId, setQuoteServiceId] = useState<string>(
    activeService?.id || 'software-development'
  );
  const [projectScope, setProjectScope] = useState<'Standard' | 'Enterprise' | 'Global Architecture'>('Enterprise');
  const [timeline, setTimeline] = useState<'1-3 Months' | '3-6 Months' | '6+ Months'>('3-6 Months');

  useEffect(() => {
    if (selectedServiceId) {
      setQuoteServiceId(selectedServiceId);
    }
  }, [selectedServiceId]);

  const servicesJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    'serviceType': 'IT & Software Development Services',
    'provider': {
      '@type': 'Organization',
      'name': 'TechSR Solution',
      'url': 'https://techsrsolution.in/'
    },
    'hasOfferCatalog': {
      '@type': 'OfferCatalog',
      'name': 'TechSR Solution IT Services Catalog',
      'itemListElement': SERVICES_DATA.map((s, idx) => ({
        '@type': 'Offer',
        'itemOffered': {
          '@type': 'Service',
          'name': s.title,
          'description': s.shortDesc
        },
        'position': idx + 1
      }))
    }
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 min-h-screen font-sans transition-colors duration-200">
      <SEOHead
        title={activeService ? `${activeService.title} | TechSR Solution` : 'Software Development & IT Services | TechSR Solution'}
        description={
          activeService
            ? activeService.fullDesc
            : 'Comprehensive IT & software development services by TechSR Solution in Mumbai: custom software, website development, IT support, AI chatbot solutions, CRM/ERP software, and business process automation.'
        }
        keywords="software development services, website development company, IT support and maintenance, AI chatbot solutions, CRM ERP software development, business process automation Mumbai"
        canonicalPath="/services"
        jsonLd={servicesJsonLd}
      />

      <PageHeader
        title={activeService ? activeService.title : 'IT & Software Services'}
        subtitle={
          activeService
            ? activeService.shortDesc
            : 'Custom Enterprise Software, Website Development, IT Support & Maintenance, AI Chatbots, CRM/ERP Systems, and Business Process Automation.'
        }
        badge={activeService ? 'Service Details' : 'Services Overview'}
        setCurrentPage={setCurrentPage}
      />

      {/* Services List Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
        {activeService ? (
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-lg shadow-sm">
            <button
              onClick={() => onSelectService?.(null)}
              className="inline-flex items-center gap-2 text-xs font-semibold text-blue-700 dark:text-blue-300 hover:text-blue-800 dark:hover:text-blue-200 bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-100 dark:hover:bg-blue-900/60 px-4 py-2 rounded-md border border-blue-200 dark:border-blue-800 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>View All Services</span>
            </button>
            <button
              onClick={() => setQuoteCalculatorOpen(true)}
              className="px-5 py-2.5 rounded bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold transition-colors shadow flex items-center gap-2 shrink-0 cursor-pointer"
            >
              <Calculator className="w-4 h-4 text-emerald-300" />
              <span>Estimate Scope for {activeService.title}</span>
            </button>
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-lg shadow-sm">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2 font-serif">
                <Sparkles className="w-5 h-5 text-blue-700 dark:text-blue-400" />
                <span>Tailored IT Service Delivery Models</span>
              </h2>
              <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm mt-1">
                TechSR Solution delivers custom software engineering tailored to your enterprise operational needs.
              </p>
            </div>
            <button
              onClick={() => setQuoteCalculatorOpen(true)}
              className="px-5 py-2.5 rounded bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold transition-colors shadow flex items-center gap-2 shrink-0 cursor-pointer"
            >
              <Calculator className="w-4 h-4 text-emerald-300" />
              <span>Interactive Cost & Scope Estimator</span>
            </button>
          </div>
        )}

        <div className="space-y-8">
          {displayedServices.map((service) => (
            <div
              key={service.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow grid grid-cols-1 lg:grid-cols-12"
            >
              <div className="lg:col-span-8 p-6 sm:p-8 space-y-6">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded bg-blue-900 text-white flex items-center justify-center shrink-0">
                    {service.id === 'software-development' && <Code2 className="w-6 h-6 text-emerald-400" />}
                    {service.id === 'website-development' && <Globe className="w-6 h-6 text-emerald-400" />}
                    {service.id === 'it-support-maintenance' && <ShieldCheck className="w-6 h-6 text-emerald-400" />}
                    {service.id === 'ai-chatbot-solutions' && <Bot className="w-6 h-6 text-emerald-400" />}
                    {service.id === 'crm-erp-solutions' && <Layers className="w-6 h-6 text-emerald-400" />}
                    {service.id === 'business-process-automation' && <Workflow className="w-6 h-6 text-emerald-400" />}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white font-serif">{service.title}</h3>
                    <p className="text-xs text-blue-700 dark:text-blue-400 font-semibold uppercase tracking-wider mt-0.5">Enterprise Service Pillar</p>
                  </div>
                </div>

                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{service.fullDesc}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-xs font-bold uppercase text-slate-900 dark:text-white tracking-wider mb-2 border-b border-slate-100 dark:border-slate-800 pb-1">
                      Key Capabilities
                    </h4>
                    <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                      {service.keyFeatures.map((feat, idx) => (
                        <li key={idx} className="flex items-center space-x-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold uppercase text-slate-900 dark:text-white tracking-wider mb-2 border-b border-slate-100 dark:border-slate-800 pb-1">
                      Deliverables & Outcomes
                    </h4>
                    <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                      {service.deliverables.map((deliv, idx) => (
                        <li key={idx} className="flex items-center space-x-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
                          <span>{deliv}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-2">
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-medium mr-2">Technologies Used:</span>
                  {service.technologiesUsed.map((tech, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] font-mono px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-4 flex items-center space-x-4 border-t border-slate-100 dark:border-slate-800">
                  <button
                    onClick={() => setCurrentPage('contact')}
                    className="px-5 py-2.5 rounded bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold transition-colors flex items-center space-x-2 shadow-sm cursor-pointer"
                  >
                    <span>Request Proposal for {service.title}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-4 bg-slate-50 dark:bg-slate-900/60 border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-slate-800 p-6 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="h-44 rounded overflow-hidden border border-slate-200 dark:border-slate-700 relative shadow-inner">
                    <img
                      src={service.imageUrl}
                      alt={service.title}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="space-y-2 text-xs text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-900 p-3 rounded border border-slate-200 dark:border-slate-800 shadow-sm">
                    <div className="flex justify-between">
                      <span className="font-medium text-slate-500 dark:text-slate-400">Deployment Model:</span>
                      <span className="font-semibold text-slate-900 dark:text-white">Cloud / On-Prem VPC</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium text-slate-500 dark:text-slate-400">IP Transfer:</span>
                      <span className="font-semibold text-emerald-700 dark:text-emerald-400">100% Client Code IP</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium text-slate-500 dark:text-slate-400">Quality Standard:</span>
                      <span className="font-semibold text-blue-700 dark:text-blue-400">ISO 27001 Security</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setQuoteServiceId(service.id);
                    setQuoteCalculatorOpen(true);
                  }}
                  className="w-full mt-4 py-2 px-3 rounded bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700 transition-colors text-center cursor-pointer"
                >
                  Estimate Engagement Parameters
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Quote Estimator Modal */}
      {quoteCalculatorOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg max-w-xl w-full p-6 space-y-6 shadow-2xl relative">
            <button
              onClick={() => setQuoteCalculatorOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 p-1 rounded bg-slate-100 dark:bg-slate-800 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-3">
              <div className="p-2.5 rounded bg-blue-900 text-white">
                <Calculator className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white font-serif">Service Engagement Estimator</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Estimate project horizon and engineering team parameters</p>
              </div>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1.5">Selected Service Pillar</label>
                <select
                  value={quoteServiceId}
                  onChange={(e) => setQuoteServiceId(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded px-3 py-2 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  {SERVICES_DATA.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1.5">Architecture Scope</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['Standard', 'Enterprise', 'Global Architecture'] as const).map((sc) => (
                    <button
                      key={sc}
                      type="button"
                      onClick={() => setProjectScope(sc)}
                      className={`py-2 px-2 rounded border text-center transition-colors cursor-pointer ${
                        projectScope === sc
                          ? 'bg-blue-700 text-white border-blue-700 font-bold'
                          : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                      }`}
                    >
                      {sc}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1.5">Target Delivery Horizon</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['1-3 Months', '3-6 Months', '6+ Months'] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTimeline(t)}
                      className={`py-2 px-2 rounded border text-center transition-colors cursor-pointer ${
                        timeline === t
                          ? 'bg-blue-700 text-white border-blue-700 font-bold'
                          : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-slate-50 dark:bg-slate-800/80 p-4 rounded border border-slate-200 dark:border-slate-700 space-y-2">
                <div className="font-bold text-slate-900 dark:text-white text-xs">Engagement Estimate Summary:</div>
                <div className="flex justify-between text-slate-600 dark:text-slate-300">
                  <span>Selected Pillar:</span>
                  <span className="font-bold text-blue-700 dark:text-blue-400">
                    {SERVICES_DATA.find((s) => s.id === quoteServiceId)?.title}
                  </span>
                </div>
                <div className="flex justify-between text-slate-600 dark:text-slate-300">
                  <span>Target Scope:</span>
                  <span className="font-semibold text-slate-900 dark:text-white">{projectScope} ({timeline})</span>
                </div>
                <div className="flex justify-between text-slate-600 dark:text-slate-300">
                  <span>Quality Baseline:</span>
                  <span className="text-emerald-700 dark:text-emerald-400 font-semibold">ISO 27001 & NDA Included</span>
                </div>
              </div>

              <button
                onClick={() => {
                  setQuoteCalculatorOpen(false);
                  setCurrentPage('contact');
                }}
                className="w-full py-3 rounded bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition-colors text-center shadow cursor-pointer"
              >
                Proceed to Contact Form With These Parameters
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
