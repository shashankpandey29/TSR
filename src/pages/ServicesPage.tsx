import React, { useState, useEffect } from 'react';
import { PageId } from '../types';
import { SERVICES_DATA } from '../data/companyData';
import { PageHeader } from '../components/PageHeader';
import { SEOHead } from '../components/SEOHead';
import { ServiceDetailView } from '../components/ServiceDetailView';
import {
  Globe,
  ShieldCheck,
  Bot,
  ArrowRight,
  Calculator,
  X,
  Workflow,
  Laptop,
  TrendingUp,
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
        title={activeService ? `${activeService.title} | TechSR Solution` : 'Services | TechSR Solution'}
        description={
          activeService
            ? activeService.shortDesc
            : 'Custom enterprise software, website development, AI chatbots, CRM/ERP systems, process automation & 24/7 IT support by TechSR Solution in Mumbai.'
        }
        keywords="TechSR Solution services, software development Mumbai, website development, IT support and maintenance, AI chatbot solutions, CRM ERP development, business process automation"
        canonicalPath={activeService ? `/services/${activeService.id}` : '/services'}
        jsonLd={servicesJsonLd}
      />

      {activeService ? (
        <ServiceDetailView
          serviceId={activeService.id}
          setCurrentPage={setCurrentPage}
          onBackToServices={() => onSelectService?.(null)}
          onOpenEstimator={() => {
            setQuoteServiceId(activeService.id);
            setQuoteCalculatorOpen(true);
          }}
        />
      ) : (
        <>
          <PageHeader
            title="Services"
            subtitle="Custom Enterprise Software, Website Development, IT Support & Maintenance, AI Chatbots, CRM/ERP Systems, and Business Process Automation."
            badge="Services Overview"
            setCurrentPage={setCurrentPage}
          />

          {/* Services List Section */}
          <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {SERVICES_DATA.map((service) => (
                <div
                  key={service.id}
                  onClick={() => onSelectService?.(service.id)}
                  className="bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 rounded-2xl p-8 sm:p-9 shadow-[0_2px_20px_-6px_rgba(15,23,42,0.06)] hover:shadow-[0_12px_32px_-8px_rgba(15,23,42,0.1)] dark:shadow-none dark:hover:border-slate-700 hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between group cursor-pointer"
                >
                  <div>
                    <div className="w-14 h-14 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center mb-6 text-slate-900 dark:text-slate-100 group-hover:bg-blue-50 dark:group-hover:bg-blue-950/60 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
                      {service.id === 'software-development' && <Laptop className="w-6 h-6 stroke-[1.75]" />}
                      {service.id === 'website-development' && <Globe className="w-6 h-6 stroke-[1.75]" />}
                      {service.id === 'it-support-maintenance' && <ShieldCheck className="w-6 h-6 stroke-[1.75]" />}
                      {service.id === 'ai-chatbot-solutions' && <Bot className="w-6 h-6 stroke-[1.75]" />}
                      {service.id === 'crm-erp-solutions' && <TrendingUp className="w-6 h-6 stroke-[1.75]" />}
                      {service.id === 'business-process-automation' && <Workflow className="w-6 h-6 stroke-[1.75]" />}
                    </div>

                    <h3 className="text-xl font-semibold text-slate-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors font-['Outfit',sans-serif] tracking-tight mb-3">
                      {service.title}
                    </h3>

                    <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-8">
                      {service.shortDesc}
                    </p>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectService?.(service.id);
                      }}
                      className="inline-flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-slate-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>READ MORE</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </>
      )}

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
