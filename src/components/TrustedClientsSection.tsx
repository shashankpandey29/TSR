import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import skillParkhoLogo from '../assets/images/skillparkho_logo.png';
import drovikaLogo from '../assets/images/drovika_logo.png';

const STATS = [
  { value: '20+', label: 'PROJECTS' },
  { value: '4+', label: 'INDUSTRY GROUPS' },
  { value: '15+', label: 'CLIENTS' },
  { value: 'AWS', label: 'PARTNER' },
];

export const TrustedClientsSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 transition-colors duration-200">
      {/* Stats Strip */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 items-center">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: shouldReduceMotion ? 0.1 : 0.4,
                delay: shouldReduceMotion ? 0 : idx * 0.08,
              }}
              className="space-y-1.5"
            >
              <div className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white font-['Outfit',sans-serif]">
                {stat.value}
              </div>
              <div className="text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase text-slate-500 dark:text-slate-400">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Sweeping Blue Curved Divider */}
      <div className="w-full overflow-hidden">
        <svg
          viewBox="0 0 1440 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-9 sm:h-12 md:h-14 block"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 10 Q720 62 1440 4 L1440 16 Q720 74 0 14 Z"
            fill="#1D4ED8"
          />
        </svg>
      </div>

      {/* Trusted By Header & 3x2 Client Logo Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20">
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: shouldReduceMotion ? 0.1 : 0.45 }}
          className="text-center space-y-3 mb-12"
        >
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] uppercase text-slate-600 dark:text-slate-400">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-700 dark:bg-blue-400"></span>
            <span>TRUSTED BY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-slate-900 dark:text-white font-['Outfit',sans-serif]">
            Once visitors. <span className="text-blue-600 dark:text-blue-400">Now clients.</span>
          </h2>
        </motion.div>

        {/* 3x2 Client Logo Grid */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: shouldReduceMotion ? 0.1 : 0.5 }}
          className="rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-200 dark:bg-slate-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px shadow-xs"
        >
          {/* 1. Nirmal Bang */}
          <div className="bg-slate-50/80 dark:bg-slate-900 hover:bg-slate-100/80 dark:hover:bg-slate-800/80 transition-colors min-h-[190px] sm:min-h-[215px] p-8 flex items-center justify-center relative group">
            <span className="absolute top-4 right-4 w-2 h-2 rounded-full bg-blue-700 dark:bg-blue-400" aria-hidden="true" />
            <div className="bg-white rounded-xl px-6 py-5 shadow-2xs border border-slate-100 flex items-center gap-3">
              <svg viewBox="0 0 40 32" className="w-9 h-7 shrink-0" aria-hidden="true">
                <path d="M4 17 L14 27 L34 7 L29 4 L14 19 L8 13 Z" fill="#1E3A8A" />
                <path d="M2 12 L14 24 L30 8 L26 6 L14 18 L5 9 Z" fill="#84CC16" />
              </svg>
              <div className="leading-none border-r border-slate-200 pr-3">
                <div className="text-[13px] sm:text-sm font-serif font-bold tracking-wide text-slate-700">
                  NIRMAL BANG
                </div>
                <div className="text-[8px] text-slate-400 mt-1 tracking-tight">
                  a relationship beyond broking
                </div>
              </div>
            </div>
          </div>

          {/* 2. Wheebox */}
          <div className="bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors min-h-[190px] sm:min-h-[215px] p-8 flex items-center justify-center relative group">
            <span className="absolute top-4 right-4 w-2 h-2 rounded-full bg-blue-700 dark:bg-blue-400" aria-hidden="true" />
            <div className="flex items-center gap-2.5">
              <svg viewBox="0 0 40 40" className="w-9 h-9 shrink-0" aria-hidden="true">
                <defs>
                  <linearGradient id="wheeboxGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#0284C7" />
                    <stop offset="100%" stopColor="#1E3A8A" />
                  </linearGradient>
                </defs>
                <circle cx="20" cy="20" r="17" fill="url(#wheeboxGrad)" />
                <path d="M6 15 C14 11, 26 11, 34 15" stroke="#FFFFFF" strokeWidth="2.4" fill="none" strokeLinecap="round" />
                <path d="M5 21 C14 16, 26 16, 35 21" stroke="#FFFFFF" strokeWidth="2.4" fill="none" strokeLinecap="round" />
                <path d="M8 27 C15 23, 25 23, 32 27" stroke="#FFFFFF" strokeWidth="2.4" fill="none" strokeLinecap="round" />
              </svg>
              <div>
                <div className="text-2xl font-bold tracking-tight text-[#0369A1] dark:text-sky-400 leading-none">
                  Whee<span className="font-semibold text-[#0284C7] dark:text-sky-300">box</span>
                </div>
                <div className="text-[8px] text-slate-500 dark:text-slate-400 mt-1 tracking-tight">
                  Measuring World&apos;s Talent and Skill Potential
                </div>
              </div>
            </div>
          </div>

          {/* 3. SkillParkho */}
          <div className="bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors min-h-[190px] sm:min-h-[215px] p-8 flex items-center justify-center relative group">
            <span className="absolute top-4 right-4 w-2 h-2 rounded-full bg-blue-700 dark:bg-blue-400" aria-hidden="true" />
            <div className="bg-[#0F1322] rounded-xl px-5 py-3 shadow-2xs border border-slate-800 overflow-hidden flex items-center justify-center">
              <img
                src={skillParkhoLogo}
                alt="SkillParkho - Skills That Make You Job-Ready"
                referrerPolicy="no-referrer"
                className="h-12 sm:h-14 w-auto object-contain"
              />
            </div>
          </div>

          {/* 4. Centrum */}
          <div className="bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors min-h-[190px] sm:min-h-[215px] p-8 flex items-center justify-center relative group">
            <div className="bg-[#234B9A] px-6 py-3 rounded-xs shadow-2xs flex items-center">
              <span className="text-white font-semibold tracking-[0.3em] text-sm sm:text-base font-sans">
                C<span className="text-red-400">E</span>NTRUM
              </span>
            </div>
          </div>

          {/* 5. Helo Health */}
          <div className="bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors min-h-[190px] sm:min-h-[215px] p-8 flex items-center justify-center relative group">
            <span className="absolute top-4 right-4 w-2 h-2 rounded-full bg-blue-700 dark:bg-blue-400" aria-hidden="true" />
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full border-2 border-sky-500 flex items-center justify-center text-sky-600 dark:text-sky-400 font-bold text-sm">
                H
              </div>
              <div className="text-sm sm:text-base font-semibold tracking-[0.14em] text-slate-600 dark:text-slate-200">
                HELO HEALTH<sup className="text-[9px] text-slate-400 ml-0.5">TM</sup>
              </div>
            </div>
          </div>

          {/* 6. Drovika */}
          <div className="bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors min-h-[190px] sm:min-h-[215px] p-8 flex items-center justify-center relative group">
            <span className="absolute top-4 right-4 w-2 h-2 rounded-full bg-blue-700 dark:bg-blue-400" aria-hidden="true" />
            <div className="dark:bg-white dark:rounded-xl dark:px-4 dark:py-2">
              <img
                src={drovikaLogo}
                alt="Drovika"
                referrerPolicy="no-referrer"
                className="h-14 sm:h-16 w-auto object-contain mix-blend-multiply"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
