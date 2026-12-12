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

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);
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

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleSetCurrentPage = (page: PageId) => {
    setSelectedServiceId(null);
    setCurrentPage(page);
  };

  const handleSelectService = (serviceId: string | null) => {
    setSelectedServiceId(serviceId);
    setCurrentPage('services');
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage, selectedServiceId]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <HomePage
            setCurrentPage={handleSetCurrentPage}
            onSelectService={handleSelectService}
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
        return <IndustriesPage setCurrentPage={handleSetCurrentPage} />;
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
      />
    </div>
  );
}
