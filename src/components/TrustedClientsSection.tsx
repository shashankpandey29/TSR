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

const CLIENT_ITEMS = [
  {
    id: 'nirmal-bang',
    name: 'Nirmal Bang',
    innerClass: 'bg-white',
    render: () => (
      <div className="flex items-center gap-2.5">
        <svg viewBox="0 0 40 32" className="w-7 h-5 shrink-0" aria-hidden="true">
          <path d="M4 17 L14 27 L34 7 L29 4 L14 19 L8 13 Z" fill="#1E3A8A" />
          <path d="M2 12 L14 24 L30 8 L26 6 L14 18 L5 9 Z" fill="#84CC16" />
        </svg>
        <div className="leading-none">
          <div className="text-[11px] sm:text-xs font-serif font-bold tracking-wide text-slate-800 whitespace-nowrap">
            NIRMAL BANG
          </div>
          <div className="text-[7px] text-slate-500 mt-0.5 tracking-tight whitespace-nowrap">
            a relationship beyond broking
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'wheebox',
    name: 'Wheebox',
    innerClass: 'bg-white',
    render: () => (
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 40 40" className="w-7 h-7 shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="wheeboxMarqueeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0284C7" />
              <stop offset="100%" stopColor="#1E3A8A" />
            </linearGradient>
          </defs>
          <circle cx="20" cy="20" r="17" fill="url(#wheeboxMarqueeGrad)" />
          <path d="M6 15 C14 11, 26 11, 34 15" stroke="#FFFFFF" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <path d="M5 21 C14 16, 26 16, 35 21" stroke="#FFFFFF" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <path d="M8 27 C15 23, 25 23, 32 27" stroke="#FFFFFF" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </svg>
        <div>
          <div className="text-lg font-bold tracking-tight text-[#0369A1] leading-none whitespace-nowrap">
            Whee<span className="font-semibold text-[#0284C7]">box</span>
          </div>
          <div className="text-[6.5px] text-slate-500 mt-0.5 tracking-tight whitespace-nowrap">
            Measuring World&apos;s Talent
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'skillparkho',
    name: 'SkillParkho',
    innerClass: 'bg-[#0F1322] border border-slate-700/60',
    render: () => (
      <img
        src={skillParkhoLogo}
        alt="SkillParkho - Skills That Make You Job-Ready"
        referrerPolicy="no-referrer"
        className="h-10 sm:h-11 w-auto object-contain"
      />
    ),
  },
  {
    id: 'centrum',
    name: 'Centrum',
    innerClass: 'bg-white',
    render: () => (
      <div className="bg-[#234B9A] px-4 py-2 rounded-xs flex items-center justify-center">
        <span className="text-white font-semibold tracking-[0.26em] text-xs sm:text-sm font-sans whitespace-nowrap">
          C<span className="text-red-400">E</span>NTRUM
        </span>
      </div>
    ),
  },
  {
    id: 'helo-health',
    name: 'Helo Health',
    innerClass: 'bg-white',
    render: () => (
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 rounded-full border-2 border-sky-500 flex items-center justify-center text-sky-600 font-bold text-xs shrink-0">
          H
        </div>
        <div className="text-[11px] sm:text-xs font-semibold tracking-[0.12em] text-slate-700 whitespace-nowrap">
          HELO HEALTH<sup className="text-[8px] text-slate-400 ml-0.5">TM</sup>
        </div>
      </div>
    ),
  },
  {
    id: 'drovika',
    name: 'Drovika',
    innerClass: 'bg-white',
    render: () => (
      <img
        src={drovikaLogo}
        alt="Drovika"
        referrerPolicy="no-referrer"
        className="h-10 sm:h-11 w-auto object-contain mix-blend-multiply"
      />
    ),
  },
  {
    id: 'nabard',
    name: 'NABARD',
    innerClass: 'bg-transparent',
    render: () => (
      <div className="flex items-center gap-2.5 text-white">
        <svg viewBox="0 0 48 48" className="w-10 h-10 shrink-0" aria-hidden="true">
          <circle cx="24" cy="21" r="14" stroke="#E2E8F0" strokeWidth="1.4" fill="none" />
          <path d="M12 24 C12 34, 18 39, 24 41 C30 39, 36 34, 36 24" stroke="#E2E8F0" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <path d="M16 25 C16 32, 20 36, 24 38 C28 36, 32 32, 32 25" stroke="#E2E8F0" strokeWidth="1.3" fill="none" strokeLinecap="round" />
          <path d="M24 11 L24 31 M19 18 C21 15, 27 15, 29 18 M17 22 C21 19, 27 19, 31 22" stroke="#E2E8F0" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        </svg>
        <span className="text-lg sm:text-xl font-bold tracking-wide text-slate-100 whitespace-nowrap">
          नाबार्ड
        </span>
      </div>
    ),
  },
  {
    id: 'sidbi',
    name: 'SIDBI',
    innerClass: 'bg-transparent',
    render: () => (
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 42 42" className="w-9 h-9 shrink-0" aria-hidden="true">
          <circle cx="22" cy="9" r="3" fill="#38BDF8" />
          <path d="M10 13 C16 17, 22 25, 29 33" stroke="#A3E635" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M28 11 C22 18, 17 26, 14 35" stroke="#0284C7" strokeWidth="4.2" strokeLinecap="round" fill="none" />
        </svg>
        <span className="text-2xl font-bold tracking-tight text-white font-sans whitespace-nowrap">
          sidbi
        </span>
      </div>
    ),
  },
  {
    id: 'icici-securities',
    name: 'ICICI Securities',
    innerClass: 'bg-transparent',
    render: () => (
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" aria-hidden="true">
          <circle cx="16" cy="16" r="13" fill="#EA580C" />
          <path d="M17.5 8.5 A2.2 2.2 0 1 1 17.4 8.5 M16 13 L13.5 23.5" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" fill="none" />
        </svg>
        <span className="text-sm sm:text-[15px] font-bold italic tracking-tight text-white whitespace-nowrap">
          ICICI Securities
        </span>
      </div>
    ),
  },
  {
    id: 'ugro-capital',
    name: 'U GRO Capital',
    innerClass: 'bg-transparent',
    render: () => (
      <div className="flex flex-col items-center gap-1">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-[#F97316] to-[#DC2626] flex items-center justify-center rounded-[2px] shrink-0">
            <span className="text-white font-bold text-lg leading-none">U</span>
          </div>
          <span className="text-white font-semibold tracking-[0.14em] text-lg leading-none whitespace-nowrap">
            GRO
          </span>
        </div>
        <div className="w-full bg-slate-800/70 border border-slate-700/60 py-0.5 px-3 text-center">
          <span className="block text-[8px] font-medium tracking-[0.42em] text-slate-300 uppercase whitespace-nowrap">
            CAPITAL
          </span>
        </div>
      </div>
    ),
  },
  {
    id: 'indiabulls-home-loans',
    name: 'Indiabulls Home Loans',
    innerClass: 'bg-transparent',
    render: () => (
      <div className="flex flex-col items-center leading-none">
        <span className="text-[#16A34A] font-extrabold italic text-xl sm:text-[22px] tracking-tight whitespace-nowrap">
          Indiabulls
        </span>
        <span className="text-[10px] font-bold tracking-[0.14em] text-slate-200 uppercase mt-1 whitespace-nowrap">
          HOME LOANS
        </span>
      </div>
    ),
  },
];

// 11 distinct client cards (~2,600px) per half ensures seamless loop across wide viewports
const MARQUEE_HALF = CLIENT_ITEMS;

export const TrustedClientsSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 transition-colors duration-200 overflow-hidden">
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
              <div className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white font-['Outfit',sans-serif] tabular-nums">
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

      {/* Trusted By Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8">
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: shouldReduceMotion ? 0.1 : 0.45 }}
          className="text-center space-y-3"
        >
          <div className="text-xs font-semibold tracking-[0.22em] uppercase text-slate-600 dark:text-slate-400">
            TRUSTED BY
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-slate-900 dark:text-white font-['Outfit',sans-serif]">
            Once visitors. <span className="text-blue-600 dark:text-blue-400">Now clients.</span>
          </h2>
        </motion.div>
      </div>

      {/* Continuous Horizontal Client Logo Marquee */}
      <div className="relative w-full pb-16 pt-2 clients-marquee-wrapper">
        {/* Left & Right Soft Edge Fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 lg:w-36 bg-gradient-to-r from-white dark:from-slate-950 via-white/80 dark:via-slate-950/80 to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 lg:w-36 bg-gradient-to-l from-white dark:from-slate-950 via-white/80 dark:via-slate-950/80 to-transparent z-10"
        />

        <div className="overflow-hidden">
          <div className="animate-clients-marquee flex items-center">
            {[0, 1].map((halfIdx) => (
              <div
                key={halfIdx}
                aria-hidden={halfIdx === 1}
                className="flex items-center gap-5 sm:gap-6 pr-5 sm:pr-6 shrink-0"
              >
                {MARQUEE_HALF.map((client, itemIdx) => (
                  <div
                    key={`${halfIdx}-${client.id}-${itemIdx}`}
                    title={client.name}
                    className="w-[186px] sm:w-[216px] h-[108px] sm:h-[122px] rounded-2xl bg-[#051238] dark:bg-[#071642] border border-[#0b1f56] dark:border-slate-800 p-4 sm:p-5 flex items-center justify-center shrink-0 shadow-md transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <div
                      className={`w-full h-full rounded-lg px-3 py-2 flex items-center justify-center overflow-hidden ${client.innerClass}`}
                    >
                      {client.render()}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
