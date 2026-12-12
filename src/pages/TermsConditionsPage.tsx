import React from 'react';
import { PageId } from '../types';
import { COMPANY_INFO } from '../data/companyData';
import { PageHeader } from '../components/PageHeader';
import { SEOHead } from '../components/SEOHead';
import { ShieldCheck, FileCheck, Award } from 'lucide-react';

interface TermsConditionsPageProps {
  setCurrentPage: (page: PageId) => void;
}

export const TermsConditionsPage: React.FC<TermsConditionsPageProps> = ({ setCurrentPage }) => {
  return (
    <div className="bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 min-h-screen font-sans transition-colors duration-200">
      <SEOHead
        title="Terms & Conditions | TechSR Solution"
        description="Read the Terms & Conditions and Master Services Agreement framework of TechSR Solution located in Goregaon East, Mumbai 400063, India."
        keywords="terms and conditions TechSR Solution, master services agreement TechSR Solution IT Mumbai"
        canonicalPath="/terms"
      />

      <PageHeader
        title="Terms & Conditions"
        subtitle="Master Services Agreement Framework, Intellectual Property Assignment, and Service Level Agreements (SLA)."
        badge="Legal & Compliance"
        setCurrentPage={setCurrentPage}
      />

      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-8 text-slate-700 dark:text-slate-300 text-sm leading-relaxed pb-20">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-lg space-y-3 shadow-sm">
          <div className="flex items-center space-x-2 text-blue-700 dark:text-blue-400 font-bold text-xs">
            <FileCheck className="w-4 h-4" />
            <span>Master Services Agreement Framework • Version 4.1</span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            By accessing our portal or engaging in software services with <strong className="text-slate-900 dark:text-white">{COMPANY_INFO.name}</strong>, headquartered at 15th Floor, near The Hub Mall, Cama Industrial Estate, Goregaon East, Mumbai 400063, you agree to comply with the terms and conditions outlined below.
          </p>
        </div>

        <div className="space-y-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 rounded-lg shadow-sm">
          <div className="space-y-2">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-2 font-serif">
              1. Engagement & Statements of Work (SOW)
            </h2>
            <p>
              All software development projects, website deliverables, IT support commitments, and technical specifications are governed by mutual Statements of Work (SOW) executed between TechSR Solution and the client.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-2 font-serif">
              2. Intellectual Property (IP) Rights
            </h2>
            <p>
              Upon fulfillment of contractual payment milestones, TechSR Solution assigns 100% full intellectual property rights, source code ownership, and technical documentation for custom software developed under the agreed Statement of Work to the client.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-2 font-serif">
              3. Service Level Agreements (SLA) & IT Support
            </h2>
            <p>
              IT Support & Maintenance and cloud management services operate under defined Service Level Agreements specifying response timelines, bug fix prioritization, and uptime monitoring support.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-2 font-serif">
              4. Confidentiality & Non-Disclosure
            </h2>
            <p>
              Both parties agree to protect proprietary technical data, software source code, trade secrets, and business logic under mutual non-disclosure obligations.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
