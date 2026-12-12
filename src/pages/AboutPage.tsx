import React from 'react';
import { PageId } from '../types';
import { COMPANY_INFO, OFFICE_LOCATIONS } from '../data/companyData';
import { PageHeader } from '../components/PageHeader';
import { SEOHead } from '../components/SEOHead';
import {
  Building2,
  CheckCircle2,
  ShieldCheck,
  Target,
  Award,
  Users,
  MapPin,
  Workflow,
  Cpu,
  Lock,
  ArrowRight,
  Mail,
  Phone,
} from 'lucide-react';

interface AboutPageProps {
  setCurrentPage: (page: PageId) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ setCurrentPage }) => {
  const aboutJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    'name': 'About TechSR Solution',
    'description': 'TechSR Solution is an enterprise IT services and software development company based in Goregaon East, Mumbai 400063, India.',
    'publisher': {
      '@type': 'Organization',
      'name': 'TechSR Solution',
      'url': 'https://techsrsolution.in/'
    }
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 min-h-screen font-sans transition-colors duration-200">
      <SEOHead
        title="About TechSR Solution | IT Services Company in Mumbai"
        description="Learn about TechSR Solution, an enterprise software development and IT services company located in Goregaon East, Mumbai 400063, India."
        keywords="about TechSR Solution, IT company in Mumbai Goregaon East, software development company profile, enterprise IT partner Mumbai"
        canonicalPath="/about"
        jsonLd={aboutJsonLd}
      />

      <PageHeader
        title="About TechSR Solution"
        subtitle="Enterprise Software Engineering & IT Solutions Company Located in Goregaon East, Mumbai."
        badge="Company Overview"
        setCurrentPage={setCurrentPage}
      />

      {/* Corporate Overview Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs font-bold text-blue-700 dark:text-blue-300 uppercase tracking-widest bg-blue-50 dark:bg-blue-950/60 px-3 py-1 rounded border border-blue-200 dark:border-blue-800">
              Who We Are
            </span>

            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white font-serif leading-tight">
              Enterprise Software & Technology Solutions Partner
            </h2>

            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
              <strong className="text-slate-900 dark:text-white">{COMPANY_INFO.name}</strong> is a dedicated IT services and software engineering company located at 15th Floor, near The Hub Mall, Cama Industrial Estate, Goregaon East, Mumbai 400063. We specialize in building custom software applications, web portals, cloud infrastructure, AI chatbots, and CRM/ERP systems.
            </p>

            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
              We partner with organizations to modernize legacy software systems, build distributed APIs, and maintain high operational reliability through SLA-backed IT support.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-white dark:bg-slate-900 p-5 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm">
                <div className="flex items-center space-x-2 text-blue-700 dark:text-blue-400 font-bold mb-2 text-sm font-serif">
                  <Target className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  <span>Engineering Focus</span>
                </div>
                <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed">
                  Building stable, well-architected software systems tailored precisely to complex corporate workflows and business logic.
                </p>
              </div>

              <div className="bg-white dark:bg-slate-900 p-5 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm">
                <div className="flex items-center space-x-2 text-blue-700 dark:text-blue-400 font-bold mb-2 text-sm font-serif">
                  <Workflow className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  <span>Development Standards</span>
                </div>
                <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed">
                  Clean modular codebases, comprehensive documentation, automated test integration, and strict security compliance.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6 shadow-md space-y-6">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3 flex items-center gap-2 font-serif">
                <Award className="w-5 h-5 text-blue-700 dark:text-blue-400" />
                <span>Company Credentials</span>
              </h3>

              <div className="space-y-4 text-xs">
                <div>
                  <div className="text-slate-500 dark:text-slate-400 font-medium">Company Name</div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">{COMPANY_INFO.name}</div>
                </div>

                <div>
                  <div className="text-slate-500 dark:text-slate-400 font-medium">Location</div>
                  <div className="text-sm font-semibold text-slate-800 dark:text-slate-200">{COMPANY_INFO.headquarters}</div>
                </div>

                <div>
                  <div className="text-slate-500 dark:text-slate-400 font-medium">Primary Contact Details</div>
                  <div className="text-xs text-slate-700 dark:text-slate-300 mt-1 space-y-1 font-mono">
                    <div>Email: {COMPANY_INFO.primaryEmail}</div>
                    <div>Phone: {COMPANY_INFO.phone}</div>
                  </div>
                </div>

                <div>
                  <div className="text-slate-500 dark:text-slate-400 font-medium">Security & Quality Standards</div>
                  <div className="mt-2 space-y-1.5">
                    {COMPANY_INFO.isoCertifications.map((cert, idx) => (
                      <div key={idx} className="flex items-center space-x-2 text-emerald-700 dark:text-emerald-400 font-medium">
                        <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        <span>{cert}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Principles */}
      <section className="py-16 bg-slate-100 dark:bg-slate-900/60 border-y border-slate-200 dark:border-slate-800 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-2 mb-12">
            <span className="text-xs font-bold text-blue-700 dark:text-blue-300 uppercase tracking-widest bg-blue-50 dark:bg-blue-950/60 px-3 py-1 rounded border border-blue-200 dark:border-blue-800">
              Development Standards
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white font-serif">Core Engineering Principles</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-slate-900 p-6 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400 flex items-center justify-center font-bold">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white font-serif">1. Modular Architecture</h3>
              <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed">
                Structured application design, clear API contracts, and clean code principles to simplify future maintenance and feature expansion.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-900 p-6 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400 flex items-center justify-center font-bold">
                <Lock className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white font-serif">2. Security & Compliance</h3>
              <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed">
                Implementation of standard encryption protocols, secure token authentication, role-based access controls, and data protection guidelines.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-900 p-6 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center font-bold">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white font-serif">3. Reliability & Support</h3>
              <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed">
                Continuous operational monitoring, automated backup verification, bug fixing, and structured SLA-backed IT maintenance schedules.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Headquarters Location Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center space-y-2 mb-10">
          <span className="text-xs font-bold text-blue-700 dark:text-blue-300 uppercase tracking-widest bg-blue-50 dark:bg-blue-950/60 px-3 py-1 rounded border border-blue-200 dark:border-blue-800">
            Office Location
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white font-serif">Mumbai Office</h2>
        </div>

        <div className="max-w-2xl mx-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <div className="font-bold text-slate-900 dark:text-white text-base flex items-center space-x-2 font-serif">
              <Building2 className="w-5 h-5 text-blue-700 dark:text-blue-400" />
              <span>{COMPANY_INFO.name}</span>
            </div>
            <span className="text-xs px-2.5 py-1 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-semibold">
              Mumbai Office
            </span>
          </div>

          <div className="space-y-3 text-xs text-slate-700 dark:text-slate-300">
            <div className="flex items-start space-x-2">
              <MapPin className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-slate-900 dark:text-white block">Address</span>
                <span>{COMPANY_INFO.headquarters}</span>
              </div>
            </div>

            <div className="flex items-start space-x-2">
              <Mail className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-slate-900 dark:text-white block">Email</span>
                <span className="font-mono">{COMPANY_INFO.primaryEmail}</span>
              </div>
            </div>

            <div className="flex items-start space-x-2">
              <Phone className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-slate-900 dark:text-white block">Phone</span>
                <span className="font-mono">{COMPANY_INFO.phone}</span>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end">
            <button
              onClick={() => setCurrentPage('contact')}
              className="px-4 py-2 rounded bg-blue-700 hover:bg-blue-800 text-white font-semibold text-xs flex items-center gap-1.5 cursor-pointer"
            >
              <span>Get in Touch</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
