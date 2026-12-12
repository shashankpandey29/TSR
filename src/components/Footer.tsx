import React from 'react';
import { PageId } from '../types';
import { COMPANY_INFO } from '../data/companyData';
import mainLogoTsr from '../assets/images/mainlogotsr.png';
import {
  MapPin,
  ArrowRight,
} from 'lucide-react';

interface FooterProps {
  setCurrentPage: (page: PageId) => void;
  onSelectService?: (serviceId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setCurrentPage, onSelectService }) => {

  const handleNavClick = (page: PageId) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 font-sans">
      {/* Corporate Call-to-Action Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-slate-900 to-blue-950 border-b border-blue-800/60 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-xs font-semibold text-emerald-400 uppercase tracking-widest">
              Consult With Our Experts
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-serif mt-1">
              Accelerate Your Enterprise Software & IT Strategy
            </h3>
            <p className="mt-2 text-slate-300 text-sm max-w-2xl leading-relaxed">
              Connect with TechSR Solution software architects in Mumbai to evaluate your application requirements, system modernization, or IT infrastructure.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => handleNavClick('contact')}
              className="px-6 py-3 rounded-md text-sm font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-all shadow-md flex items-center gap-2"
            >
              <span>Talk to Our Experts</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleNavClick('services')}
              className="px-5 py-3 rounded-md text-sm font-semibold bg-blue-800 hover:bg-blue-700 text-white border border-blue-600/50 transition-colors"
            >
              Explore Our Services
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Col 1: Brand & Overview */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-lg bg-white border border-slate-700 p-0.5 flex items-center justify-center shrink-0 overflow-hidden shadow-sm">
                <img
                  src={mainLogoTsr}
                  alt="TechSR Solution Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-xl font-bold text-white font-serif">{COMPANY_INFO.name}</span>
            </div>

            <p className="text-slate-400 text-sm leading-relaxed pr-4">{COMPANY_INFO.description}</p>

            <div className="pt-2 space-y-2 text-xs text-slate-400">
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Location: {COMPANY_INFO.headquarters}</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-3 flex items-center gap-3">
              <a
                href="https://www.linkedin.com/company/techsr-solution"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TechSR Solution on LinkedIn"
                title="LinkedIn"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#0A66C2] hover:bg-[#004182] text-white shadow-sm transition-colors"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              <a
                href="https://www.youtube.com/@techsrsolution"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TechSR Solution on YouTube"
                title="YouTube"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#FF0000] hover:bg-[#CC0000] text-white shadow-sm transition-colors"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/techsrsolution"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TechSR Solution on Instagram"
                title="Instagram"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] hover:opacity-90 text-white shadow-sm transition-opacity"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Col 2: Services */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider border-b border-slate-800 pb-2">
              IT Services
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => (onSelectService ? onSelectService('software-development') : handleNavClick('services'))}
                  className="text-slate-400 hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  Software Development
                </button>
              </li>
              <li>
                <button
                  onClick={() => (onSelectService ? onSelectService('website-development') : handleNavClick('services'))}
                  className="text-slate-400 hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  Website Development
                </button>
              </li>
              <li>
                <button
                  onClick={() => (onSelectService ? onSelectService('it-support-maintenance') : handleNavClick('services'))}
                  className="text-slate-400 hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  IT Support & Maintenance
                </button>
              </li>
              <li>
                <button
                  onClick={() => (onSelectService ? onSelectService('ai-chatbot-solutions') : handleNavClick('services'))}
                  className="text-slate-400 hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  AI Chatbot Solutions
                </button>
              </li>
              <li>
                <button
                  onClick={() => (onSelectService ? onSelectService('crm-erp-solutions') : handleNavClick('services'))}
                  className="text-slate-400 hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  CRM / ERP Solutions
                </button>
              </li>
              <li>
                <button
                  onClick={() => (onSelectService ? onSelectService('business-process-automation') : handleNavClick('services'))}
                  className="text-slate-400 hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  Business Process Automation
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Industries */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider border-b border-slate-800 pb-2">
              Industries Served
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => handleNavClick('industries')}
                  className="text-slate-400 hover:text-emerald-400 transition-colors"
                >
                  Banking & Finance
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('industries')}
                  className="text-slate-400 hover:text-emerald-400 transition-colors"
                >
                  Healthcare Systems
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('industries')}
                  className="text-slate-400 hover:text-emerald-400 transition-colors"
                >
                  Education & LMS
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('industries')}
                  className="text-slate-400 hover:text-emerald-400 transition-colors"
                >
                  Real Estate & PropTech
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('industries')}
                  className="text-slate-400 hover:text-emerald-400 transition-colors"
                >
                  Retail & E-Commerce
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Portals & Legal Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider border-b border-slate-800 pb-2">
              Company & Legal
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => handleNavClick('about')}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  About TechSR Solution
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('careers')}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Careers & Job Openings
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('contact')}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Contact Us in Mumbai
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('privacy')}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('terms')}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Terms & Conditions
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Corporate Headquarters Block */}
        <div className="mt-12 pt-8 border-t border-slate-800">
          <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">
            Office Location
          </h4>
          <div className="bg-slate-800/80 p-4 rounded-md border border-slate-700/80 max-w-2xl text-xs space-y-2">
            <div className="font-bold text-white flex items-center space-x-2">
              <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{COMPANY_INFO.name} — Mumbai Office</span>
            </div>
            <p className="text-slate-300 pl-6">{COMPANY_INFO.headquarters}</p>
            <div className="pl-6 pt-1 flex flex-wrap gap-4 text-slate-400">
              <span>Email: <strong className="text-slate-200">{COMPANY_INFO.primaryEmail}</strong></span>
              <span>Phone: <strong className="text-slate-200">{COMPANY_INFO.phone}</strong></span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© {new Date().getFullYear()} {COMPANY_INFO.name} All rights reserved. Registered IT Services Company in Mumbai, India.</p>

          <div className="flex items-center space-x-6">
            <button onClick={() => handleNavClick('privacy')} className="hover:text-slate-200">
              Privacy Policy
            </button>
            <button onClick={() => handleNavClick('terms')} className="hover:text-slate-200">
              Terms & Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
