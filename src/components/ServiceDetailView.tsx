import React from 'react';
import { PageId } from '../types';
import { ArrowLeft, ArrowRight, Calculator } from 'lucide-react';

interface ServiceDetailViewProps {
  serviceId: string;
  setCurrentPage: (page: PageId) => void;
  onBackToServices: () => void;
  onOpenEstimator: () => void;
}

interface PillarCard {
  title: string;
  description: string;
}

interface ServiceDetailConfig {
  title: string;
  paragraphs: string[];
  pillars: PillarCard[];
  ctaTitle: string;
  ctaSuffix: string;
}

const SERVICE_DETAILS: Record<string, ServiceDetailConfig> = {
  'software-development': {
    title: 'Software Development',
    paragraphs: [
      'Whether you need web, cloud, mobile, or desktop applications, TechSR Solution delivers end-to-end software development. Our objective is to build intelligent, practical systems that give your organization a decisive operational edge by transforming outdated workflows into intuitive digital tools that elevate team productivity.',
      'We take a disciplined, long-term approach to engineering—earning trust by delivering dependable, maintainable software architecture built to outperform in production.',
      'We also integrate seamlessly with your existing enterprise applications, eliminating duplicate manual data entry so your staff can concentrate on higher-value work.',
    ],
    pillars: [
      {
        title: 'Standalone Systems',
        description:
          'TechSR Solution builds purpose-built applications aligned with your exact operational workflows. From focused desktop utilities and background services to modular backend engines, we engineer reliable standalone software engineered to run smoothly across major operating systems.',
      },
      {
        title: 'Web-Based Systems',
        description:
          'Backed by years of cross-industry delivery experience, we recommend and build the right web architecture for your business. Our frontend engineers and UI/UX designers collaborate closely so every web application and portal loads fast, adapts across screens, and remains effortless to customize.',
      },
      {
        title: 'Database Management',
        description:
          'Modern operations generate continuous streams of structured and unstructured records across multiple channels. We design resilient data layers that ingest, validate, index, and govern high-volume enterprise information—turning raw data into dependable business insight.',
      },
      {
        title: 'Hardware Integration',
        description:
          'We connect disparate physical hardware components into one cohesive software platform. Whether your workflow relies on barcode scanners, RFID receivers, clinical or industrial sensors, or live camera feeds, we engineer custom drivers and middleware to unify real-time device data.',
      },
    ],
    ctaTitle: 'Request for Custom Software Development',
    ctaSuffix: 'and our team will help you develop the right software tailored to your business needs.',
  },
  'website-development': {
    title: 'Website Development',
    paragraphs: [
      'TechSR Solution designs and engineers high-performance corporate websites, customer portals, and interactive web applications tailored to modern business demands. Every platform we build combines clean visual architecture with responsive speed to convert visitors into long-term clients.',
      'We prioritize long-term maintainability, search engine visibility, and WCAG accessibility standards so your digital presence performs reliably across every desktop, tablet, and mobile browser.',
      'From headless content workflows to authenticated client dashboards, we connect your website seamlessly with your CRM, payment gateways, and internal APIs.',
    ],
    pillars: [
      {
        title: 'Custom Corporate Websites',
        description:
          'We craft fast, responsive brand websites built from clean semantic markup and modern frameworks. Every layout is engineered for clarity, brand credibility, and effortless navigation across all screen sizes without bloated templates.',
      },
      {
        title: 'Client & Web Portals',
        description:
          'Deliver secure self-service portals where customers, partners, and internal staff can track orders, manage accounts, submit documents, and view live analytics backed by role-based access control and single sign-on.',
      },
      {
        title: 'Performance & SEO Engineering',
        description:
          'Our engineering team optimizes Core Web Vitals, structured Schema.org metadata, semantic headings, and asset delivery pipelines so your web platform ranks competitively on search engines and loads in sub-second response times.',
      },
      {
        title: 'CMS & API Integrations',
        description:
          'Empower your marketing and operations teams with structured headless CMS publishing, automated lead routing, and real-time integrations with ERP systems, analytics suites, and third-party REST or GraphQL services.',
      },
    ],
    ctaTitle: 'Request for Custom Website Development',
    ctaSuffix: 'and our web team will build a fast, conversion-focused platform tailored to your goals.',
  },
  'it-support-maintenance': {
    title: 'IT Support & Maintenance',
    paragraphs: [
      'Your software and cloud infrastructure only create value when they stay online, secure, and responsive around the clock. TechSR Solution provides proactive IT support and managed maintenance so your critical systems operate without unexpected downtime.',
      'Rather than reacting only after incidents occur, our engineers continuously monitor server telemetry, database health, and security posture to resolve bottlenecks early.',
      'With structured SLA escalation tiers, automated patch governance, and verified disaster recovery drills, your internal teams gain complete operational peace of mind.',
    ],
    pillars: [
      {
        title: '24/7 Infrastructure Monitoring',
        description:
          'Continuous real-time observability across cloud instances, containers, API endpoints, and database clusters ensures anomalies, memory pressure, and latency spikes are detected and resolved before end users notice.',
      },
      {
        title: 'Security Patching & Hardening',
        description:
          'We manage scheduled OS updates, dependency vulnerability remediation, SSL/TLS lifecycle renewal, and firewall policy audits aligned with ISO 27001 baseline security standards.',
      },
      {
        title: 'Multi-Tier SLA Support',
        description:
          'Gain structured L1, L2, and L3 technical escalation with clear response-time commitments—covering end-user incident triage, production bug fixes, database tuning, and root-cause documentation.',
      },
      {
        title: 'Backup & Disaster Recovery',
        description:
          'Protect business continuity with encrypted automated snapshots, multi-region replication, routine restore verification, and documented recovery runbooks built to minimize RPO and RTO.',
      },
    ],
    ctaTitle: 'Request for Managed IT Support & Maintenance',
    ctaSuffix: 'and our operations team will design an SLA support plan built for your infrastructure.',
  },
  'ai-chatbot-solutions': {
    title: 'AI Chatbot Solutions',
    paragraphs: [
      'TechSR Solution engineers enterprise AI chatbots and conversational assistants grounded directly in your verified company data. By combining Retrieval-Augmented Generation (RAG) with structured guardrails, our assistants deliver accurate, context-aware answers in real time.',
      'We build AI systems designed for real business accountability—enforcing strict citation rules, role-based document permissions, and deterministic handoffs when human expertise is needed.',
      'Whether deployed on customer support portals or inside internal employee workspaces, our AI pipelines cut response times dramatically while protecting sensitive organizational data.',
    ],
    pillars: [
      {
        title: 'Enterprise RAG Knowledge Bots',
        description:
          'Connect language models securely to your technical manuals, policy PDFs, product catalogs, and databases via high-precision vector search—delivering grounded answers backed by verifiable source references.',
      },
      {
        title: 'Omnichannel Support Assistants',
        description:
          'Deploy consistent conversational experiences across web widgets, mobile apps, WhatsApp Business, and internal workspace channels—handling FAQs, ticket intake, and guided troubleshooting 24/7.',
      },
      {
        title: 'Private Cloud & Data Guardrails',
        description:
          'Keep proprietary knowledge protected with private VPC deployment options, PII redaction filters, strict topic boundaries, and anti-hallucination validation checks on every model response.',
      },
      {
        title: 'Workflow & Human Escalation',
        description:
          'Move beyond static chat by connecting AI assistants to CRM lookups, appointment booking, and order tracking APIs—with instant context-rich escalation to live support agents whenever needed.',
      },
    ],
    ctaTitle: 'Request for Custom AI Chatbot Solutions',
    ctaSuffix: 'and our AI engineers will architect a secure conversational assistant for your business.',
  },
  'crm-erp-solutions': {
    title: 'CRM / ERP Solutions',
    paragraphs: [
      'Off-the-shelf enterprise suites often force growing organizations into rigid workflows and escalating per-seat licensing costs. TechSR Solution builds custom CRM and ERP platforms tailored around how your teams actually sell, procure, manufacture, and bill.',
      'We consolidate fragmented spreadsheets and disconnected departmental tools into one unified system of record with full source-code ownership.',
      'Every module is engineered with granular role permissions, multi-branch reporting, and complete audit logs so leadership has reliable visibility across daily operations.',
    ],
    pillars: [
      {
        title: 'Custom ERP Modules',
        description:
          'Digitize core operational workflows including procurement, vendor management, inventory tracking, production scheduling, and multi-ledger accounting inside one cohesive platform built specifically for your business rules.',
      },
      {
        title: 'Sales & Client CRM Pipelines',
        description:
          'Track every lead, quotation, follow-up, and client contract from initial inquiry to renewal—giving sales and account teams complete visibility into conversion metrics and customer communication history.',
      },
      {
        title: 'Inventory & Finance Sync',
        description:
          'Eliminate stock discrepancies and manual billing errors by synchronizing warehouse movements, purchase orders, GST/tax invoicing, and payment reconciliation in real time.',
      },
      {
        title: 'Executive BI & Audit Trails',
        description:
          'Make faster strategic decisions with live KPI dashboards, exportable operational reports, granular user access controls, and immutable audit histories across every transaction.',
      },
    ],
    ctaTitle: 'Request for Custom CRM / ERP Solutions',
    ctaSuffix: 'and our architects will design a unified platform tailored to your organization.',
  },
  'business-process-automation': {
    title: 'Business Process Automation',
    paragraphs: [
      'Manual data copying, delayed approvals, and disconnected software tools silently drain productive hours across every department. TechSR Solution builds intelligent automation pipelines that connect your systems and execute routine operations automatically.',
      'We map your existing operational bottlenecks first, then engineer fault-tolerant orchestration services with retry logic, validation checks, and full exception visibility.',
      'From automated invoicing and lead follow-ups to scheduled executive reporting, our automation solutions reduce human error and free your teams to focus on strategic growth.',
    ],
    pillars: [
      {
        title: 'Workflow & Approval Automation',
        description:
          'Replace email-based sign-offs and manual task handoffs with structured, rule-driven approval workflows complete with automated notifications, SLA reminders, and status tracking.',
      },
      {
        title: 'Invoice & Billing Pipelines',
        description:
          'Streamline quote-to-cash cycles by automating invoice generation, tax calculations, payment status syncing, and scheduled customer reminders across your accounting tools.',
      },
      {
        title: 'Lead Routing & Follow-Ups',
        description:
          'Capture inquiries from websites, ad campaigns, and partner portals automatically—enriching records, assigning sales owners instantly, and triggering timely follow-up alerts.',
      },
      {
        title: 'Cross-App API Orchestration',
        description:
          'Bridge CRM, ERP, email, spreadsheets, and third-party SaaS platforms through secure REST APIs and webhooks—ensuring accurate two-way data synchronization without manual CSV uploads.',
      },
    ],
    ctaTitle: 'Request for Business Process Automation',
    ctaSuffix: 'and our engineers will streamline your operational workflows end to end.',
  },
};

const ServiceIllustration: React.FC<{ serviceId: string }> = ({ serviceId }) => {
  return (
    <div className="relative w-full max-w-lg mx-auto select-none" aria-hidden="true">
      <svg
        viewBox="0 0 560 440"
        className="w-full h-auto drop-shadow-sm"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={`tsrBlobGrad-${serviceId}`} x1="120" y1="40" x2="500" y2="410" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1d4ed8" />
            <stop offset="55%" stopColor="#0f2964" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
          <linearGradient id={`tsrAccentGrad-${serviceId}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#34d399" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>
          <linearGradient id={`tsrDeckGrad-${serviceId}`} x1="170" y1="260" x2="395" y2="380" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1e3a8a" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          <linearGradient id={`tsrScreenGrad-${serviceId}`} x1="210" y1="120" x2="430" y2="300" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#1e3a8a" />
          </linearGradient>
        </defs>

        {/* Shared Organic TechSR Backdrop Blobs */}
        <path
          d="M174 86C235 42 356 44 432 96C508 148 538 258 492 332C446 406 312 424 222 390C132 356 112 292 118 220C124 148 113 130 174 86Z"
          fill={`url(#tsrBlobGrad-${serviceId})`}
        />
        <path
          d="M446 28C476 16 512 42 504 74C496 106 452 124 434 102C416 80 416 40 446 28Z"
          fill={`url(#tsrBlobGrad-${serviceId})`}
          opacity="0.9"
        />
        <path
          d="M110 340C136 328 172 356 160 384C148 412 106 416 92 392C78 368 84 352 110 340Z"
          fill={`url(#tsrAccentGrad-${serviceId})`}
          opacity="0.85"
        />

        {serviceId === 'website-development' && (
          <>
            <text x="148" y="168" fill="#93c5fd" fillOpacity="0.34" fontSize="14" fontWeight="700" fontFamily="monospace">
              HTML
            </text>
            <text x="420" y="138" fill="#6ee7b7" fillOpacity="0.35" fontSize="14" fontWeight="700" fontFamily="monospace">
              SEO
            </text>
            <text x="454" y="246" fill="#93c5fd" fillOpacity="0.3" fontSize="14" fontWeight="700" fontFamily="monospace">
              UX
            </text>
            {/* Main Browser Window */}
            <g transform="translate(178, 108)">
              <rect x="0" y="0" width="262" height="196" rx="14" fill="#0f172a" stroke="#60a5fa" strokeWidth="1.75" strokeOpacity="0.7" />
              <rect x="0" y="0" width="262" height="32" rx="14" fill="#1e3a8a" />
              <rect x="0" y="20" width="262" height="12" fill="#1e3a8a" />
              <circle cx="18" cy="16" r="4" fill="#ef4444" />
              <circle cx="32" cy="16" r="4" fill="#f59e0b" />
              <circle cx="46" cy="16" r="4" fill="#10b981" />
              <rect x="66" y="10" width="150" height="12" rx="6" fill="#0f172a" fillOpacity="0.7" />
              {/* Hero layout inside browser */}
              <rect x="18" y="48" width="130" height="10" rx="4" fill="#34d399" />
              <rect x="18" y="66" width="105" height="6" rx="3" fill="#93c5fd" fillOpacity="0.8" />
              <rect x="18" y="78" width="84" height="6" rx="3" fill="#60a5fa" fillOpacity="0.65" />
              <rect x="18" y="96" width="58" height="18" rx="5" fill="#10b981" />
              <rect x="164" y="46" width="80" height="72" rx="8" fill="#1d4ed8" fillOpacity="0.45" stroke="#38bdf8" strokeWidth="1.25" />
              <circle cx="204" cy="82" r="18" stroke="#34d399" strokeWidth="2" />
              <ellipse cx="204" cy="82" rx="8" ry="18" stroke="#60a5fa" strokeWidth="1.5" />
              <line x1="186" y1="82" x2="222" y2="82" stroke="#60a5fa" strokeWidth="1.5" />
              {/* Three feature cards inside browser */}
              <rect x="18" y="132" width="68" height="46" rx="6" fill="#1e293b" stroke="#334155" strokeWidth="1" />
              <rect x="97" y="132" width="68" height="46" rx="6" fill="#1e293b" stroke="#334155" strokeWidth="1" />
              <rect x="176" y="132" width="68" height="46" rx="6" fill="#1e293b" stroke="#334155" strokeWidth="1" />
              <rect x="26" y="142" width="28" height="5" rx="2.5" fill="#34d399" />
              <rect x="105" y="142" width="28" height="5" rx="2.5" fill="#60a5fa" />
              <rect x="184" y="142" width="28" height="5" rx="2.5" fill="#34d399" />
            </g>
            {/* Floating Mobile Preview Card */}
            <g transform="translate(362, 224)">
              <rect x="0" y="0" width="92" height="136" rx="14" fill="#0b1736" stroke="#34d399" strokeWidth="1.75" />
              <rect x="30" y="8" width="32" height="4" rx="2" fill="#475569" />
              <rect x="12" y="24" width="68" height="36" rx="6" fill="#1e3a8a" />
              <rect x="18" y="34" width="42" height="5" rx="2.5" fill="#34d399" />
              <rect x="18" y="45" width="52" height="4" rx="2" fill="#93c5fd" />
              <rect x="12" y="70" width="68" height="22" rx="5" fill="#1e293b" />
              <rect x="12" y="100" width="68" height="22" rx="5" fill="#1e293b" />
            </g>
            {/* Stack Tags */}
            <g transform="translate(194, 318)">
              <rect x="0" y="0" width="52" height="28" rx="6" fill="#0f172a" stroke="#60a5fa" strokeWidth="1.25" />
              <text x="10" y="18" fill="#ffffff" fontSize="11" fontWeight="700" fontFamily="monospace">REACT</text>
            </g>
            <g transform="translate(256, 318)">
              <rect x="0" y="0" width="46" height="28" rx="6" fill="#059669" stroke="#6ee7b7" strokeWidth="1.25" />
              <text x="10" y="18" fill="#ffffff" fontSize="11" fontWeight="700" fontFamily="monospace">NEXT</text>
            </g>
          </>
        )}

        {serviceId === 'it-support-maintenance' && (
          <>
            <text x="148" y="168" fill="#93c5fd" fillOpacity="0.34" fontSize="14" fontWeight="700" fontFamily="monospace">
              SLA
            </text>
            <text x="422" y="138" fill="#6ee7b7" fillOpacity="0.35" fontSize="14" fontWeight="700" fontFamily="monospace">
              24/7
            </text>
            {/* Stacked Isometric Cloud Server Rack */}
            <g transform="translate(205, 118)">
              <rect x="0" y="0" width="210" height="54" rx="10" fill="#0f172a" stroke="#60a5fa" strokeWidth="1.5" />
              <circle cx="24" cy="27" r="6" fill="#10b981" />
              <circle cx="44" cy="27" r="6" fill="#38bdf8" />
              <rect x="68" y="22" width="90" height="10" rx="5" fill="#1e3a8a" />
              <rect x="172" y="21" width="22" height="12" rx="4" fill="#059669" />

              <rect x="0" y="70" width="210" height="54" rx="10" fill="#0f172a" stroke="#60a5fa" strokeWidth="1.5" />
              <circle cx="24" cy="97" r="6" fill="#10b981" />
              <circle cx="44" cy="97" r="6" fill="#10b981" />
              <rect x="68" y="92" width="104" height="10" rx="5" fill="#1e3a8a" />
              <rect x="178" y="91" width="16" height="12" rx="4" fill="#38bdf8" />

              <rect x="0" y="140" width="210" height="54" rx="10" fill="#0f172a" stroke="#60a5fa" strokeWidth="1.5" />
              <circle cx="24" cy="167" r="6" fill="#10b981" />
              <circle cx="44" cy="167" r="6" fill="#38bdf8" />
              <rect x="68" y="162" width="84" height="10" rx="5" fill="#1e3a8a" />
              <rect x="166" y="161" width="28" height="12" rx="4" fill="#10b981" />
            </g>
            {/* Security Shield Badge */}
            <g transform="translate(364, 210)">
              <path
                d="M46 6L84 22V52C84 78 67 99 46 108C25 99 8 78 8 52V22L46 6Z"
                fill="#0b1736"
                stroke="#34d399"
                strokeWidth="2.5"
              />
              <path d="M31 56L42 67L63 44" stroke="#34d399" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            {/* Telemetry Uptime Card */}
            <g transform="translate(154, 266)">
              <rect x="0" y="0" width="144" height="72" rx="10" fill="#0b1736" stroke="#38bdf8" strokeWidth="1.5" />
              <text x="14" y="22" fill="#93c5fd" fontSize="10" fontWeight="700" fontFamily="monospace">UPTIME MONITOR</text>
              <polyline
                points="14,52 36,42 54,48 76,30 98,40 128,24"
                stroke="#34d399"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </g>
          </>
        )}

        {serviceId === 'ai-chatbot-solutions' && (
          <>
            <text x="148" y="168" fill="#93c5fd" fillOpacity="0.34" fontSize="14" fontWeight="700" fontFamily="monospace">
              RAG
            </text>
            <text x="422" y="138" fill="#6ee7b7" fillOpacity="0.35" fontSize="14" fontWeight="700" fontFamily="monospace">
              LLM
            </text>
            {/* Main Conversational Interface Card */}
            <g transform="translate(184, 108)">
              <rect x="0" y="0" width="244" height="222" rx="16" fill="#0f172a" stroke="#60a5fa" strokeWidth="1.75" strokeOpacity="0.75" />
              <rect x="0" y="0" width="244" height="44" rx="16" fill="#1e3a8a" />
              <rect x="0" y="28" width="244" height="16" fill="#1e3a8a" />
              <circle cx="26" cy="22" r="10" fill="#10b981" />
              <rect x="44" y="16" width="88" height="6" rx="3" fill="#ffffff" />
              <rect x="44" y="26" width="54" height="4" rx="2" fill="#93c5fd" />

              {/* User Prompt Bubble */}
              <rect x="74" y="60" width="152" height="32" rx="10" fill="#1d4ed8" />
              <rect x="88" y="70" width="122" height="5" rx="2.5" fill="#ffffff" fillOpacity="0.9" />
              <rect x="118" y="80" width="92" height="4" rx="2" fill="#bfdbfe" fillOpacity="0.8" />

              {/* AI Grounded Response Bubble */}
              <rect x="18" y="106" width="174" height="58" rx="10" fill="#1e293b" stroke="#34d399" strokeWidth="1.25" />
              <rect x="30" y="118" width="142" height="5" rx="2.5" fill="#34d399" />
              <rect x="30" y="130" width="132" height="5" rx="2.5" fill="#93c5fd" fillOpacity="0.85" />
              <rect x="30" y="142" width="104" height="5" rx="2.5" fill="#60a5fa" fillOpacity="0.75" />

              {/* Vector Citations Row */}
              <rect x="18" y="178" width="64" height="26" rx="6" fill="#0b1736" stroke="#38bdf8" strokeWidth="1" />
              <text x="28" y="195" fill="#93c5fd" fontSize="10" fontWeight="700" fontFamily="monospace">DOC #1</text>
              <rect x="90" y="178" width="64" height="26" rx="6" fill="#0b1736" stroke="#34d399" strokeWidth="1" />
              <text x="100" y="195" fill="#6ee7b7" fontSize="10" fontWeight="700" fontFamily="monospace">VECTOR</text>
            </g>
            {/* Floating Neural Vector Node */}
            <g transform="translate(362, 236)">
              <circle cx="48" cy="48" r="42" fill="#0b1736" stroke="#34d399" strokeWidth="2" />
              <circle cx="48" cy="28" r="7" fill="#34d399" />
              <circle cx="28" cy="60" r="7" fill="#60a5fa" />
              <circle cx="68" cy="60" r="7" fill="#38bdf8" />
              <line x1="48" y1="28" x2="28" y2="60" stroke="#93c5fd" strokeWidth="2" />
              <line x1="48" y1="28" x2="68" y2="60" stroke="#6ee7b7" strokeWidth="2" />
              <line x1="28" y1="60" x2="68" y2="60" stroke="#60a5fa" strokeWidth="2" />
            </g>
          </>
        )}

        {serviceId === 'crm-erp-solutions' && (
          <>
            <text x="148" y="168" fill="#93c5fd" fillOpacity="0.34" fontSize="14" fontWeight="700" fontFamily="monospace">
              ERP
            </text>
            <text x="420" y="138" fill="#6ee7b7" fillOpacity="0.35" fontSize="14" fontWeight="700" fontFamily="monospace">
              CRM
            </text>
            {/* Executive Dashboard Window */}
            <g transform="translate(172, 106)">
              <rect x="0" y="0" width="276" height="214" rx="14" fill="#0f172a" stroke="#60a5fa" strokeWidth="1.75" strokeOpacity="0.75" />
              {/* Left Sidebar */}
              <rect x="0" y="0" width="58" height="214" rx="14" fill="#172554" />
              <rect x="44" y="0" width="14" height="214" fill="#172554" />
              <rect x="14" y="22" width="30" height="8" rx="4" fill="#34d399" />
              <rect x="14" y="46" width="30" height="6" rx="3" fill="#60a5fa" fillOpacity="0.7" />
              <rect x="14" y="64" width="30" height="6" rx="3" fill="#60a5fa" fillOpacity="0.5" />
              <rect x="14" y="82" width="30" height="6" rx="3" fill="#60a5fa" fillOpacity="0.5" />
              <rect x="14" y="100" width="30" height="6" rx="3" fill="#60a5fa" fillOpacity="0.5" />

              {/* Top KPI Tiles */}
              <rect x="74" y="20" width="58" height="42" rx="8" fill="#1e293b" stroke="#334155" strokeWidth="1" />
              <rect x="82" y="30" width="26" height="5" rx="2.5" fill="#93c5fd" />
              <rect x="82" y="42" width="38" height="8" rx="4" fill="#34d399" />

              <rect x="140" y="20" width="58" height="42" rx="8" fill="#1e293b" stroke="#334155" strokeWidth="1" />
              <rect x="148" y="30" width="26" height="5" rx="2.5" fill="#93c5fd" />
              <rect x="148" y="42" width="38" height="8" rx="4" fill="#60a5fa" />

              <rect x="206" y="20" width="56" height="42" rx="8" fill="#1e293b" stroke="#334155" strokeWidth="1" />
              <rect x="214" y="30" width="26" height="5" rx="2.5" fill="#93c5fd" />
              <rect x="214" y="42" width="36" height="8" rx="4" fill="#34d399" />

              {/* Bar Chart Panel */}
              <rect x="74" y="76" width="188" height="118" rx="10" fill="#0b1736" stroke="#1e40af" strokeWidth="1.25" />
              <rect x="92" y="138" width="18" height="40" rx="4" fill="#1d4ed8" />
              <rect x="122" y="116" width="18" height="62" rx="4" fill="#38bdf8" />
              <rect x="152" y="126" width="18" height="52" rx="4" fill="#1d4ed8" />
              <rect x="182" y="96" width="18" height="82" rx="4" fill="#10b981" />
              <rect x="212" y="108" width="18" height="70" rx="4" fill="#34d399" />
            </g>
            {/* Floating Sync Chip */}
            <g transform="translate(364, 272)">
              <rect x="0" y="0" width="84" height="36" rx="8" fill="#059669" stroke="#6ee7b7" strokeWidth="1.5" />
              <text x="14" y="22" fill="#ffffff" fontSize="11" fontWeight="700" fontFamily="monospace">LEDGER OK</text>
            </g>
          </>
        )}

        {serviceId === 'business-process-automation' && (
          <>
            <text x="148" y="168" fill="#93c5fd" fillOpacity="0.34" fontSize="14" fontWeight="700" fontFamily="monospace">
              API
            </text>
            <text x="418" y="138" fill="#6ee7b7" fillOpacity="0.35" fontSize="14" fontWeight="700" fontFamily="monospace">
              SYNC
            </text>
            {/* Workflow Orchestration Canvas */}
            <g transform="translate(166, 108)">
              <rect x="0" y="0" width="286" height="224" rx="16" fill="#0f172a" stroke="#60a5fa" strokeWidth="1.75" strokeOpacity="0.7" />
              {/* Connecting Workflow Paths */}
              <path d="M84 64 H136 V112 H190" stroke="#34d399" strokeWidth="3" strokeLinecap="round" fill="none" />
              <path d="M84 162 H136 V112" stroke="#60a5fa" strokeWidth="3" strokeLinecap="round" fill="none" />
              <path d="M236 112 H256" stroke="#34d399" strokeWidth="3" strokeLinecap="round" fill="none" />

              {/* Node 1: Trigger */}
              <rect x="20" y="38" width="68" height="52" rx="10" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="1.5" />
              <rect x="30" y="52" width="48" height="6" rx="3" fill="#34d399" />
              <rect x="30" y="64" width="36" height="5" rx="2.5" fill="#bfdbfe" />

              {/* Node 2: Webhook */}
              <rect x="20" y="136" width="68" height="52" rx="10" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" />
              <rect x="30" y="150" width="48" height="6" rx="3" fill="#60a5fa" />
              <rect x="30" y="162" width="36" height="5" rx="2.5" fill="#93c5fd" />

              {/* Node 3: Central Engine */}
              <rect x="174" y="78" width="88" height="68" rx="12" fill="#0b1736" stroke="#34d399" strokeWidth="2" />
              <circle cx="218" cy="105" r="14" stroke="#34d399" strokeWidth="2.5" />
              <path d="M212 105L216 109L225 100" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              <rect x="192" y="128" width="52" height="6" rx="3" fill="#93c5fd" />

              {/* Bottom Status Strip */}
              <rect x="20" y="198" width="246" height="14" rx="7" fill="#172554" />
              <rect x="24" y="201" width="160" height="8" rx="4" fill="#10b981" />
            </g>
          </>
        )}

        {(serviceId === 'software-development' ||
          ![
            'website-development',
            'it-support-maintenance',
            'ai-chatbot-solutions',
            'crm-erp-solutions',
            'business-process-automation',
          ].includes(serviceId)) && (
          <>
            <text x="148" y="176" fill="#93c5fd" fillOpacity="0.32" fontSize="14" fontWeight="700" fontFamily="monospace">
              XML
            </text>
            <text x="415" y="138" fill="#6ee7b7" fillOpacity="0.35" fontSize="14" fontWeight="700" fontFamily="monospace">
              API
            </text>
            <text x="454" y="246" fill="#93c5fd" fillOpacity="0.3" fontSize="14" fontWeight="700" fontFamily="monospace">
              CSS
            </text>

            {/* Isometric Laptop Base */}
            <polygon
              points="162,282 308,214 428,286 282,364"
              fill={`url(#tsrDeckGrad-${serviceId})`}
              stroke="#60a5fa"
              strokeWidth="1.5"
              strokeOpacity="0.45"
            />
            <polygon points="162,282 282,364 282,374 162,292" fill="#091229" />
            <polygon points="282,364 428,286 428,296 282,374" fill="#172554" />
            <polygon
              points="226,304 268,284 298,302 256,324"
              fill="#1e40af"
              fillOpacity="0.45"
              stroke="#93c5fd"
              strokeOpacity="0.35"
              strokeWidth="1"
            />
            <g stroke="#60a5fa" strokeOpacity="0.35" strokeWidth="1.5">
              <line x1="215" y1="274" x2="310" y2="230" />
              <line x1="233" y1="284" x2="328" y2="240" />
              <line x1="251" y1="294" x2="346" y2="250" />
              <line x1="269" y1="304" x2="364" y2="260" />
              <line x1="287" y1="314" x2="382" y2="270" />
            </g>

            {/* Isometric Laptop Lid / Screen */}
            <polygon
              points="306,214 306,96 436,168 436,286"
              fill="#0b1736"
              stroke="#60a5fa"
              strokeWidth="1.75"
              strokeOpacity="0.65"
            />
            <polygon points="315,208 315,109 427,171 427,270" fill={`url(#tsrScreenGrad-${serviceId})`} />

            <g strokeLinecap="round">
              <line x1="330" y1="138" x2="364" y2="157" stroke="#34d399" strokeWidth="3" />
              <line x1="330" y1="154" x2="394" y2="190" stroke="#60a5fa" strokeWidth="2.5" />
              <line x1="340" y1="170" x2="404" y2="206" stroke="#93c5fd" strokeWidth="2.5" strokeOpacity="0.85" />
              <line x1="340" y1="186" x2="388" y2="213" stroke="#34d399" strokeWidth="2.5" strokeOpacity="0.8" />
              <line x1="330" y1="202" x2="398" y2="240" stroke="#60a5fa" strokeWidth="2.5" strokeOpacity="0.7" />
            </g>

            {/* Floating Code Editor Card */}
            <g transform="translate(178, 128)">
              <rect
                x="0"
                y="0"
                width="116"
                height="108"
                rx="10"
                fill="#0f172a"
                stroke="#38bdf8"
                strokeWidth="1.5"
                strokeOpacity="0.7"
              />
              <circle cx="14" cy="14" r="3" fill="#ef4444" />
              <circle cx="24" cy="14" r="3" fill="#f59e0b" />
              <circle cx="34" cy="14" r="3" fill="#10b981" />
              <line x1="12" y1="26" x2="104" y2="26" stroke="#1e293b" strokeWidth="1" />
              <rect x="14" y="36" width="48" height="5" rx="2.5" fill="#34d399" />
              <rect x="14" y="48" width="76" height="5" rx="2.5" fill="#60a5fa" />
              <rect x="24" y="60" width="64" height="5" rx="2.5" fill="#93c5fd" fillOpacity="0.75" />
              <rect x="24" y="72" width="52" height="5" rx="2.5" fill="#38bdf8" />
              <rect x="14" y="84" width="68" height="5" rx="2.5" fill="#34d399" fillOpacity="0.8" />
            </g>

            <g transform="translate(290, 56)">
              <rect x="0" y="0" width="74" height="46" rx="8" fill="#1e3a8a" stroke="#34d399" strokeWidth="1.5" />
              <text x="15" y="28" fill="#ffffff" fontSize="14" fontWeight="700" fontFamily="monospace">
                &lt;/&gt;
              </text>
            </g>

            <g transform="translate(318, 286)">
              <rect x="0" y="0" width="38" height="28" rx="6" fill="#0f172a" stroke="#60a5fa" strokeWidth="1.25" />
              <text x="9" y="18" fill="#ffffff" fontSize="11" fontWeight="700" fontFamily="monospace">TS</text>
            </g>
            <g transform="translate(364, 266)">
              <rect x="0" y="0" width="38" height="28" rx="6" fill="#059669" stroke="#6ee7b7" strokeWidth="1.25" />
              <text x="9" y="18" fill="#ffffff" fontSize="11" fontWeight="700" fontFamily="monospace">JS</text>
            </g>
            <g transform="translate(410, 246)">
              <rect x="0" y="0" width="38" height="28" rx="6" fill="#1d4ed8" stroke="#93c5fd" strokeWidth="1.25" />
              <text x="9" y="18" fill="#ffffff" fontSize="11" fontWeight="700" fontFamily="monospace">PY</text>
            </g>
          </>
        )}
      </svg>
    </div>
  );
};

export const ServiceDetailView: React.FC<ServiceDetailViewProps> = ({
  serviceId,
  setCurrentPage,
  onBackToServices,
  onOpenEstimator,
}) => {
  const config = SERVICE_DETAILS[serviceId] || SERVICE_DETAILS['software-development'];

  return (
    <div className="bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-200">
      {/* Top Bar Navigation */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackToServices}
          className="inline-flex items-center gap-2 text-xs font-semibold text-blue-700 dark:text-blue-300 hover:text-blue-800 dark:hover:text-blue-200 bg-slate-100 dark:bg-slate-900 hover:bg-slate-200/80 dark:hover:bg-slate-800 px-4 py-2 rounded-md border border-slate-200 dark:border-slate-800 transition-colors whitespace-nowrap cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>View All Services</span>
        </button>

        <button
          type="button"
          onClick={onOpenEstimator}
          className="inline-flex items-center gap-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 px-4 py-2 rounded-md shadow-sm transition-colors whitespace-nowrap cursor-pointer"
        >
          <Calculator className="w-4 h-4 text-emerald-300" />
          <span>Estimate Project Scope</span>
        </button>
      </div>

      {/* Centered Bold Title */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8">
        <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-center text-slate-900 dark:text-white font-['Outfit',sans-serif] tracking-tight leading-tight">
          {config.title}
        </h1>
      </section>

      {/* Hero Split: Copy + Custom TechSR Illustration */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5 text-slate-600 dark:text-slate-300 text-base leading-relaxed">
            {config.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="lg:col-span-6">
            <ServiceIllustration serviceId={serviceId} />
          </div>
        </div>
      </section>

      {/* 2x2 Capability Cards Grid */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
          {config.pillars.map((card) => (
            <div key={card.title} className="relative pt-6 pr-6 sm:pt-7 sm:pr-7 pb-6 pl-4">
              {/* Top-Right Offset Accent Block (TechSR Emerald) */}
              <div
                className="absolute top-0 right-0 w-3/4 h-56 sm:h-64 bg-emerald-500 dark:bg-emerald-500/90"
                aria-hidden="true"
              />

              {/* Bottom-Left Dot Matrix Pattern */}
              <div
                className="absolute bottom-0 left-0 grid grid-cols-4 gap-2 z-20 pointer-events-none"
                aria-hidden="true"
              >
                {Array.from({ length: 24 }).map((_, dotIdx) => (
                  <span
                    key={dotIdx}
                    className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400"
                  />
                ))}
              </div>

              {/* Foreground Deep Navy Card */}
              <article className="relative z-10 bg-[#07163b] dark:bg-slate-900 border border-blue-900/60 dark:border-blue-800/70 text-white p-8 sm:p-10 min-h-[340px] flex flex-col justify-between shadow-xl overflow-hidden">
                {/* Decorative thin circular arc ring bottom-right */}
                <div
                  className="absolute -bottom-16 -right-12 w-56 h-56 rounded-full border border-emerald-400/35 pointer-events-none"
                  aria-hidden="true"
                />

                <div className="relative z-10 space-y-5">
                  <h2 className="text-2xl sm:text-[1.7rem] font-semibold text-white font-['Outfit',sans-serif] tracking-tight leading-snug">
                    {card.title}
                  </h2>
                  <p className="text-sm sm:text-[0.94rem] text-slate-200 dark:text-slate-300 leading-relaxed">
                    {card.description}
                  </p>
                </div>

                {/* Subtle cross marks at bottom-left inside card */}
                <div
                  className="relative z-10 pt-8 flex flex-col gap-0.5 text-white/80 text-sm font-light leading-none select-none"
                  aria-hidden="true"
                >
                  <span>&times;</span>
                  <span>&times;</span>
                </div>
              </article>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom Request CTA Section */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20">
        <div className="border-t border-slate-200 dark:border-slate-800 pt-10 space-y-3">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white font-['Outfit',sans-serif] tracking-tight">
            {config.ctaTitle}
          </h2>
          <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
            <button
              type="button"
              onClick={() => setCurrentPage('contact')}
              className="text-emerald-600 dark:text-emerald-400 font-semibold hover:underline cursor-pointer"
            >
              Share your requirements with us
            </button>
            , {config.ctaSuffix}
          </p>
          <div className="pt-4">
            <button
              type="button"
              onClick={() => setCurrentPage('contact')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold shadow-sm transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
