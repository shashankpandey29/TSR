import React, { useState, useEffect } from 'react';
import { PageId } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { IndustriesPage } from './pages/IndustriesPage';
import { CareersPage } from './pages/CareersPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsConditionsPage } from './pages/TermsConditionsPage';
import { NotFoundPage } from './pages/NotFoundPage';

import { SERVICES_DATA, INDUSTRIES_DATA } from './data/companyData';

function parseRouteFromPathname(pathname: string): {
  page: PageId;
  serviceId: string | null;
  industryId: string | null;
} {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/' || clean === '/home') {
    return { page: 'home', serviceId: null, industryId: null };
  }
  if (clean === '/about') return { page: 'about', serviceId: null, industryId: null };
  if (clean === '/services') return { page: 'services', serviceId: null, industryId: null };
  if (clean.startsWith('/services/')) {
    const slug = clean.slice('/services/'.length);
    const matched = SERVICES_DATA.find((s) => s.id === slug);
    return {
      page: matched ? 'services' : 'notfound',
      serviceId: matched ? matched.id : null,
      industryId: null,
    };
  }
  if (clean === '/industries') return { page: 'industries', serviceId: null, industryId: null };
  if (clean.startsWith('/industries/')) {
    const slug = clean.slice('/industries/'.length);
    const matched = INDUSTRIES_DATA.find((i) => i.id === slug);
    return {
      page: matched ? 'industries' : 'notfound',
      serviceId: null,
      industryId: matched ? matched.id : null,
    };
  }
  if (clean === '/careers') return { page: 'careers', serviceId: null, industryId: null };
  if (clean === '/contact') return { page: 'contact', serviceId: null, industryId: null };
  if (clean === '/privacy') return { page: 'privacy', serviceId: null, industryId: null };
  if (clean === '/terms') return { page: 'terms', serviceId: null, industryId: null };
  return { page: 'notfound', serviceId: null, industryId: null };
}

function getPathForRoute(
  page: PageId,
  serviceId: string | null,
  industryId: string | null = null
): string {
  if (page === 'home') return '/';
  if (page === 'services' && serviceId) return `/services/${serviceId}`;
  if (page === 'industries' && industryId) return `/industries/${industryId}`;
  if (page === 'notfound') return '/404';
  return `/${page}`;
}

export default function App() {
  const initialRoute =
    typeof window !== 'undefined'
      ? parseRouteFromPathname(window.location.pathname)
      : { page: 'home' as PageId, serviceId: null, industryId: null };

  const [currentPage, setCurrentPage] = useState<PageId>(initialRoute.page);
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(
    initialRoute.serviceId
  );
  const [selectedIndustryId, setSelectedIndustryId] = useState<string | null>(
    initialRoute.industryId
  );
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('techsr-theme');
      if (saved === 'dark' || saved === 'light') {
        return saved;
      }
    }
    return 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('techsr-theme', theme);
  }, [theme]);

  useEffect(() => {
    const handlePopState = () => {
      const route = parseRouteFromPathname(window.location.pathname);
      setCurrentPage(route.page);
      setSelectedServiceId(route.serviceId);
      setSelectedIndustryId(route.industryId);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleSetCurrentPage = (page: PageId) => {
    setSelectedServiceId(null);
    setSelectedIndustryId(null);
    setCurrentPage(page);
    const nextPath = getPathForRoute(page, null, null);
    if (typeof window !== 'undefined' && window.location.pathname !== nextPath) {
      window.history.pushState(null, '', nextPath);
    }
  };

  const handleSelectService = (serviceId: string | null) => {
    setSelectedServiceId(serviceId);
    setSelectedIndustryId(null);
    setCurrentPage('services');
    const nextPath = getPathForRoute('services', serviceId, null);
    if (typeof window !== 'undefined' && window.location.pathname !== nextPath) {
      window.history.pushState(null, '', nextPath);
    }
  };

  const handleSelectIndustry = (industryId: string | null) => {
    setSelectedIndustryId(industryId);
    setSelectedServiceId(null);
    setCurrentPage('industries');
    const nextPath = getPathForRoute('industries', null, industryId);
    if (typeof window !== 'undefined' && window.location.pathname !== nextPath) {
      window.history.pushState(null, '', nextPath);
    }
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage, selectedServiceId, selectedIndustryId]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <HomePage
            setCurrentPage={handleSetCurrentPage}
            onSelectService={handleSelectService}
            onSelectIndustry={handleSelectIndustry}
          />
        );
      case 'about':
        return <AboutPage setCurrentPage={handleSetCurrentPage} />;
      case 'services':
        return (
          <ServicesPage
            setCurrentPage={handleSetCurrentPage}
            selectedServiceId={selectedServiceId}
            onSelectService={handleSelectService}
          />
        );
      case 'industries':
        return (
          <IndustriesPage
            setCurrentPage={handleSetCurrentPage}
            selectedIndustryId={selectedIndustryId}
            onSelectIndustry={handleSelectIndustry}
          />
        );
      case 'careers':
        return <CareersPage setCurrentPage={handleSetCurrentPage} />;
      case 'contact':
        return <ContactPage setCurrentPage={handleSetCurrentPage} />;
      case 'privacy':
        return <PrivacyPolicyPage setCurrentPage={handleSetCurrentPage} />;
      case 'terms':
        return <TermsConditionsPage setCurrentPage={handleSetCurrentPage} />;
      case 'notfound':
        return <NotFoundPage setCurrentPage={handleSetCurrentPage} />;
      default:
        return (
          <HomePage
            setCurrentPage={handleSetCurrentPage}
            onSelectService={handleSelectService}
            onSelectIndustry={handleSelectIndustry}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans selection:bg-indigo-500 selection:text-white flex flex-col justify-between transition-colors duration-200">
      <div>
        <Navbar
          currentPage={currentPage}
          setCurrentPage={handleSetCurrentPage}
          theme={theme}
          onToggleTheme={handleToggleTheme}
        />
        <main>{renderPage()}</main>
      </div>
      <Footer
        setCurrentPage={handleSetCurrentPage}
        onSelectService={handleSelectService}
        onSelectIndustry={handleSelectIndustry}
      />
    </div>
  );
}
