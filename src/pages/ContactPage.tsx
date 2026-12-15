import React, { useState } from 'react';
import { PageId } from '../types';
import { COMPANY_INFO } from '../data/companyData';
import { PageHeader } from '../components/PageHeader';
import { SEOHead } from '../components/SEOHead';
import { addStoredInquiry } from '../lib/mockStore';
import {
  Mail,
  Phone,
  MapPin,
  CheckCircle2,
  Building2,
  Globe,
  Loader2,
  AlertCircle,
} from 'lucide-react';

interface ContactPageProps {
  setCurrentPage: (page: PageId) => void;
}

function extractErrorMessage(data: any, fallback: string): string {
  if (!data || typeof data !== 'object') return fallback;
  if (typeof data.error === 'string' && data.error.trim()) return data.error.trim();
  if (data.error && typeof data.error === 'object') {
    if (typeof data.error.message === 'string' && data.error.message.trim()) {
      return data.error.message.trim();
    }
    if (typeof data.error.error === 'string' && data.error.error.trim()) {
      return data.error.error.trim();
    }
  }
  if (typeof data.message === 'string' && data.message.trim()) return data.message.trim();
  return fallback;
}

export const ContactPage: React.FC<ContactPageProps> = ({ setCurrentPage }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    corporateEmail: '',
    organization: '',
    phone: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [submittedName, setSubmittedName] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const fallbackErrorText = `Unable to submit your inquiry right now. Please try again or email ${COMPANY_INFO.primaryEmail}.`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!formData.fullName.trim() || !formData.corporateEmail.trim() || !formData.message.trim()) {
      setErrorMessage('Please fill in all required fields.');
      return;
    }

    setLoading(true);

    const payload = {
      fullName: formData.fullName.trim(),
      corporateEmail: formData.corporateEmail.trim(),
      phone: formData.phone.trim(),
      organization: formData.organization.trim(),
      serviceRequested: 'General Inquiry',
      budgetRange: 'Not specified',
      message: formData.message.trim(),
    };

    try {
      let response: Response | null = null;
      let lastError: Error | null = null;

      for (let attempt = 0; attempt < 2; attempt++) {
        try {
          response = await fetch('/api/inquiries', {
            method: 'POST',
            credentials: 'same-origin',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify(payload),
          });

          if (response.ok || (response.status >= 400 && response.status < 500 && response.status !== 404 && response.status !== 405)) {
            break;
          }
        } catch (err: any) {
          lastError = err instanceof Error ? err : new Error(fallbackErrorText);
        }

        if (attempt === 0) {
          await new Promise((resolve) => setTimeout(resolve, 700));
        }
      }

      if (!response) {
        throw lastError || new Error(fallbackErrorText);
      }

      const contentType = response.headers.get('content-type') || '';
      const data = contentType.includes('application/json')
        ? await response.json().catch(() => null)
        : null;

      if (!response.ok || !data?.ok) {
        if (response.status === 404 || response.status === 405) {
          throw new Error(fallbackErrorText);
        }
        throw new Error(extractErrorMessage(data, fallbackErrorText));
      }

      addStoredInquiry({
        full_name: payload.fullName,
        corporate_email: payload.corporateEmail,
        phone: payload.phone || null,
        organization: payload.organization || null,
        service_requested: 'General Inquiry',
        budget_range: null,
        message: payload.message,
      });

      setSubmittedName(payload.fullName);
      setSubmitted(true);
      setLoading(false);
    } catch (err: any) {
      const msg =
        err && typeof err.message === 'string' && err.message.trim() && err.message !== '[object Object]'
          ? err.message
          : fallbackErrorText;
      setErrorMessage(msg);
      setLoading(false);
    }
  };

  const contactJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact TechSR Solution',
    description:
      'Contact TechSR Solution in Goregaon East, Mumbai for custom software development, AI solutions, and IT support.',
    mainEntity: {
      '@type': 'Organization',
      name: 'TechSR Solution',
      telephone: COMPANY_INFO.phone,
      email: COMPANY_INFO.primaryEmail,
      address: {
        '@type': 'PostalAddress',
        streetAddress: '15th Floor, near The Hub Mall, Cama Industrial Estate, Goregaon East',
        addressLocality: 'Mumbai',
        postalCode: '400063',
        addressRegion: 'Maharashtra',
        addressCountry: 'India',
      },
    },
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 min-h-screen font-sans transition-colors duration-200">
      <SEOHead
        title="Contact TechSR Solution | IT Company in Mumbai"
        description="Contact TechSR Solution at Goregaon East, Mumbai for custom software development, website development, AI chatbots, and IT support."
        keywords="contact TechSR Solution, IT company Mumbai Goregaon East, software development inquiry Mumbai, IT consultation"
        canonicalPath="/contact"
        jsonLd={contactJsonLd}
      />

      <PageHeader
        title="Contact TechSR Solution"
        subtitle="Share your requirements or connect with our team at our Mumbai office."
        badge="Contact Us"
        setCurrentPage={setCurrentPage}
      />

      <section className="py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Dark Navy Inquiry Form matching reference design */}
          <div className="lg:col-span-7 bg-[#09122b] border border-[#1b2749] rounded-2xl p-6 sm:p-9 shadow-2xl">
            {errorMessage && (
              <div className="mb-6 bg-red-950/70 border border-red-800 text-red-200 p-3.5 rounded-lg text-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
                <div className="flex items-center gap-2.5">
                  <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
                {formData.fullName.trim() && formData.message.trim() && (
                  <a
                    href={`mailto:${COMPANY_INFO.primaryEmail}?subject=${encodeURIComponent(
                      `Project Inquiry from ${formData.fullName.trim()}`
                    )}&body=${encodeURIComponent(
                      `Name: ${formData.fullName.trim()}\nEmail: ${formData.corporateEmail.trim()}\nCompany: ${
                        formData.organization.trim() || 'Not provided'
                      }\nPhone: ${formData.phone.trim() || 'Not provided'}\n\nMessage:\n${formData.message.trim()}`
                    )}`}
                    className="inline-flex items-center justify-center px-3 py-1.5 rounded bg-red-900/80 hover:bg-red-800 text-white font-semibold shrink-0 transition-colors"
                  >
                    Open Email App
                  </a>
                )}
              </div>
            )}

            {submitted ? (
              <div className="py-10 px-4 text-center space-y-5">
                <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-9 h-9 text-emerald-400" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-white font-['Outfit',sans-serif]">
                    Thank You for Reaching Out!
                  </h3>
                  <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="font-semibold text-white">{submittedName}</span>. Your message has been received, and our team will connect with you shortly.
                  </p>
                </div>
                <div className="pt-2">
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setSubmittedName('');
                      setFormData({
                        fullName: '',
                        corporateEmail: '',
                        organization: '',
                        phone: '',
                        message: '',
                      });
                    }}
                    className="px-6 py-3 bg-[#2a65f8] hover:bg-[#1e54dc] text-white font-semibold text-sm rounded-full transition-colors cursor-pointer"
                  >
                    Send another enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-white mb-2">
                    Your name <span className="text-amber-500">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full h-11 bg-[#0b1533] border border-[#2c395c] rounded-lg px-3.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#2a65f8] focus:ring-1 focus:ring-[#2a65f8] transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-white mb-2">
                    Work email <span className="text-amber-500">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.corporateEmail}
                    onChange={(e) => setFormData({ ...formData, corporateEmail: e.target.value })}
                    className="w-full h-11 bg-[#0b1533] border border-[#2c395c] rounded-lg px-3.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#2a65f8] focus:ring-1 focus:ring-[#2a65f8] transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="contact-company" className="block text-sm font-medium text-white mb-2">
                    Company
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={formData.organization}
                    onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                    className="w-full h-11 bg-[#0b1533] border border-[#2c395c] rounded-lg px-3.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#2a65f8] focus:ring-1 focus:ring-[#2a65f8] transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="contact-phone" className="block text-sm font-medium text-white mb-1">
                    Phone
                  </label>
                  <p className="text-xs text-slate-400 mb-2">
                    Optional. Only if you would rather we called.
                  </p>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full h-11 bg-[#0b1533] border border-[#2c395c] rounded-lg px-3.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#2a65f8] focus:ring-1 focus:ring-[#2a65f8] transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="contact-need" className="block text-sm font-medium text-white mb-1">
                    What do you need? <span className="text-amber-500">*</span>
                  </label>
                  <p className="text-xs text-slate-400 mb-2">
                    The problem is more useful to us than the solution you have in mind.
                  </p>
                  <textarea
                    id="contact-need"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full min-h-[140px] bg-[#0b1533] border border-[#2c395c] rounded-lg p-3.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#2a65f8] focus:ring-1 focus:ring-[#2a65f8] transition-colors resize-y"
                  ></textarea>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 px-6 rounded-full bg-[#2a65f8] hover:bg-[#1e54dc] disabled:opacity-60 text-white font-semibold text-sm transition-colors flex items-center justify-center space-x-2 cursor-pointer disabled:cursor-not-allowed shadow-lg shadow-blue-950/50"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending enquiry...</span>
                      </>
                    ) : (
                      <span>Send enquiry</span>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Direct Contact & Location Only */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-6 space-y-4 shadow-md shadow-slate-200/40 dark:shadow-none">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white font-['Outfit',sans-serif] flex items-center gap-2">
                <Globe className="w-5 h-5 text-blue-700 dark:text-blue-400" />
                <span>Direct Contact Channels</span>
              </h3>

              <div className="space-y-3 text-xs">
                <a
                  href={`mailto:${COMPANY_INFO.primaryEmail}`}
                  className="flex items-start space-x-3 p-4 bg-slate-50 dark:bg-slate-800/70 hover:bg-blue-50/60 dark:hover:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-200 dark:hover:border-blue-700 transition-colors"
                >
                  <div className="w-9 h-9 rounded-lg bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-slate-500 dark:text-slate-400 font-medium">Primary Contact Email</div>
                    <div className="font-bold text-slate-900 dark:text-white font-mono text-sm mt-0.5">
                      {COMPANY_INFO.primaryEmail}
                    </div>
                  </div>
                </a>

                <a
                  href="tel:+918604140762"
                  className="flex items-start space-x-3 p-4 bg-slate-50 dark:bg-slate-800/70 hover:bg-emerald-50/60 dark:hover:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-emerald-200 dark:hover:border-emerald-700 transition-colors"
                >
                  <div className="w-9 h-9 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-slate-500 dark:text-slate-400 font-medium">Phone Number</div>
                    <div className="font-bold text-slate-900 dark:text-white font-mono text-sm mt-0.5">
                      {COMPANY_INFO.phone}
                    </div>
                  </div>
                </a>
              </div>
            </div>

            {/* Office Location Card */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-6 space-y-4 shadow-md shadow-slate-200/40 dark:shadow-none">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white font-['Outfit',sans-serif] flex items-center gap-2">
                <Building2 className="w-5 h-5 text-blue-700 dark:text-blue-400" />
                <span>Location</span>
              </h3>

              <div className="p-4 bg-slate-50 dark:bg-slate-800/70 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2.5 text-xs">
                <div className="font-bold text-slate-900 dark:text-white flex items-center justify-between font-['Outfit',sans-serif]">
                  <span className="flex items-center gap-2 text-sm">
                    <MapPin className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span>{COMPANY_INFO.name}</span>
                  </span>
                  <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-semibold">
                    Mumbai Office
                  </span>
                </div>
                <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed pl-6">
                  15th Floor, near The Hub Mall, Cama Industrial Estate, Goregaon East, Mumbai 400063
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
