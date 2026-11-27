import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  Cloud,
  Workflow,
  ShieldCheck,
  Sliders,
  Network,
} from 'lucide-react';
import { INDUSTRY_SERVICES, SERVICE_CAPABILITIES } from '../data/zenzetaData';
import { PageId } from '../types';
import { IndustryMosaicVisual, WorldMapDotsVisual } from '../components/Visuals';

interface ServicesPageProps {
  onNavigate: (page: PageId, prefillProduct?: string) => void;
}

const CAPABILITY_ICONS = [Cpu, Cloud, Workflow, ShieldCheck, Sliders, Network];

const SERVICES_HERO_BG =
  '/assets/aistudio/Futuristic_Holographic_Services_Dashboard_be8e241f.png';
const INDUSTRY_SERVICES_BANNER =
  '/assets/aistudio/Industry-Specific_Technology_Services_Dashboard_018a068c.png';
const SMART_AUTOMATION_BANNER =
  '/assets/aistudio/Smart_Automation_Features_Dashboard_46c5dc8d.png';

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  const [heroBgError, setHeroBgError] = useState(false);
  const [industryImgError, setIndustryImgError] = useState(false);
  const [automationImgError, setAutomationImgError] = useState(false);
  const [selectedIndustryId, setSelectedIndustryId] = useState(INDUSTRY_SERVICES[0].id);

  const activeIndustry =
    INDUSTRY_SERVICES.find((ind) => ind.id === selectedIndustryId) || INDUSTRY_SERVICES[0];

  return (
    <div>
      {/* 1. Services Hero — Tailored Services for Every Industry */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#03091E] via-[#051436] to-[#082257] text-white py-10 sm:py-12 lg:py-14">
        {!heroBgError && (
          <div
            aria-hidden="true"
            className="absolute inset-y-0 right-0 w-full lg:w-[54%] xl:w-[50%] flex items-center justify-end pointer-events-none select-none overflow-hidden"
          >
            <img
              src={SERVICES_HERO_BG}
              alt="ZenZeta holographic services dashboard connecting cloud, analytics, security, engineering, and 24/7 support"
              referrerPolicy="no-referrer"
              onError={() => setHeroBgError(true)}
              className="w-full h-full max-h-[220px] sm:max-h-[260px] lg:max-h-[310px] object-contain object-right opacity-45 sm:opacity-70 lg:opacity-95"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#03091E] via-[#03091E]/75 lg:via-[#03091E]/25 to-[#03091E]/55" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#03091E]/65 via-transparent to-[#03091E]/75" />
          </div>
        )}

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs font-medium tracking-wide text-sky-300">
                03. Services · Industry Services & Business Automation
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.1] text-balance">
                Tailored Services for{' '}
                <span className="text-sky-400">Every Industry</span>
              </h1>
              <p className="text-sm sm:text-base text-slate-200 max-w-xl leading-relaxed">
                From high-growth manufacturers to regulated healthcare and financial institutions,
                ZenZeta delivers domain-specific technology services and workflow automation built
                around your operations.
              </p>
              <div className="pt-2">
                <a
                  href="#industry-explorer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-sky-500 hover:bg-sky-400 text-white font-semibold text-sm transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                >
                  <span>Explore Services</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 min-h-[80px] lg:min-h-[220px]">
              {heroBgError && <IndustryMosaicVisual />}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Industry-Specific Technology Services */}
      <section id="industry-explorer" className="py-12 lg:py-16 bg-[#F4F7FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Tablet & Desktop Interactive Banner Image (default Manufacturing view) */}
          {!industryImgError && selectedIndustryId === 'manufacturing' && (
            <div className="hidden md:block relative w-full rounded-2xl overflow-hidden bg-white border border-slate-200/80 shadow-sm select-none">
              <h2 className="sr-only">Industry-Specific Technology Services</h2>
              <img
                src={INDUSTRY_SERVICES_BANNER}
                alt="Industry-Specific Technology Services — Manufacturing & Industrial automation architecture and +42% plant throughput"
                referrerPolicy="no-referrer"
                onError={() => setIndustryImgError(true)}
                className="w-full h-auto block"
              />

              {/* Six Industry Vertical Selector Hotspots */}
              <div role="tablist" aria-label="Select industry vertical">
                {[
                  {
                    id: 'manufacturing',
                    name: 'Manufacturing & Industrial',
                    left: '4.9%',
                    top: '24.4%',
                    width: '16.9%',
                  },
                  {
                    id: 'healthcare',
                    name: 'Healthcare & Life Sciences',
                    left: '22.7%',
                    top: '24.4%',
                    width: '16.3%',
                  },
                  {
                    id: 'retail',
                    name: 'Retail & Omnichannel Commerce',
                    left: '39.8%',
                    top: '24.4%',
                    width: '19.3%',
                  },
                  {
                    id: 'logistics',
                    name: 'Logistics & Fleet Distribution',
                    left: '59.9%',
                    top: '24.4%',
                    width: '17.8%',
                  },
                  {
                    id: 'finance',
                    name: 'Financial Services & FinTech',
                    left: '78.5%',
                    top: '24.4%',
                    width: '17.2%',
                  },
                  {
                    id: 'education',
                    name: 'Education & Public Sector',
                    left: '4.9%',
                    top: '30.8%',
                    width: '16.9%',
                  },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selectedIndustryId === tab.id}
                    aria-controls="industry-detail-panel"
                    onClick={() => setSelectedIndustryId(tab.id)}
                    title={`Select ${tab.name}`}
                    aria-label={tab.name}
                    style={{ left: tab.left, top: tab.top, width: tab.width }}
                    className="absolute h-[5.5%] rounded-full hover:ring-2 hover:ring-sky-500/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 transition-all cursor-pointer"
                  />
                ))}
              </div>

              {/* Left Card CTA: Explore Manufacturing Solutions */}
              <button
                type="button"
                onClick={() => onNavigate('products')}
                title="Explore Manufacturing Solutions"
                aria-label="Explore Manufacturing Solutions"
                className="absolute left-[5.5%] top-[87.3%] w-[20.3%] h-[6.5%] rounded-full hover:ring-2 hover:ring-sky-400/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 transition-all cursor-pointer"
              />

              {/* Right Card CTA: Consult Industry Architect */}
              <button
                type="button"
                onClick={() => onNavigate('contact', 'Manufacturing & Industrial')}
                title="Consult Industry Architect for Manufacturing & Industrial"
                aria-label="Consult Industry Architect"
                className="absolute left-[67.8%] top-[83.3%] w-[23.9%] h-[6.6%] rounded-full hover:ring-2 hover:ring-sky-300/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 transition-all cursor-pointer"
              />
            </div>
          )}

          {/* Mobile View, Other Industry Verticals & Automatic Fallback */}
          <div
            className={
              industryImgError || selectedIndustryId !== 'manufacturing'
                ? 'block'
                : 'block md:hidden'
            }
          >
            <div className="max-w-2xl mb-8">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Industry-Specific Technology Services
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600">
                Select an industry vertical to inspect common operational bottlenecks, ZenZeta
                automation architecture, and verified client outcomes.
              </p>
            </div>

            {/* Industry Selector Tabs */}
            <div
              className="flex flex-wrap gap-2 mb-6"
              role="tablist"
              aria-label="Select industry vertical"
            >
              {INDUSTRY_SERVICES.map((ind) => {
                const active = ind.id === selectedIndustryId;
                return (
                  <button
                    key={ind.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-controls="industry-detail-panel"
                    onClick={() => setSelectedIndustryId(ind.id)}
                    className={`px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-lg border transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                      active
                        ? 'bg-[#040C22] text-white border-[#040C22]'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-sky-300 hover:text-slate-900'
                    }`}
                  >
                    {ind.name}
                  </button>
                );
              })}
            </div>

            {/* Active Industry Detail Panel */}
            <div
              id="industry-detail-panel"
              role="tabpanel"
              className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8 shadow-sm"
            >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8 space-y-6">
                <div>
                  <p className="text-xs font-semibold text-sky-600">{activeIndustry.name}</p>
                  <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-slate-900">
                    {activeIndustry.headline}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {activeIndustry.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  <div>
                    <h4 className="font-display text-sm font-bold text-slate-900 mb-3">
                      Challenges Addressed
                    </h4>
                    <ul className="space-y-2.5">
                      {activeIndustry.challenges.map((ch) => (
                        <li key={ch} className="text-sm text-slate-600 leading-relaxed flex items-start gap-2">
                          <span className="text-slate-400 font-mono text-xs mt-1">—</span>
                          <span>{ch}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-display text-sm font-bold text-slate-900 mb-3">
                      ZenZeta Delivery & Automation
                    </h4>
                    <ul className="space-y-2.5">
                      {activeIndustry.solutions.map((sol) => (
                        <li key={sol} className="text-sm text-slate-700 leading-relaxed flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                          <span>{sol}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Outcome Proof Box */}
              <div className="lg:col-span-4 rounded-xl bg-[#040C22] text-white p-6 flex flex-col justify-between space-y-6">
                <div>
                  <p className="text-xs font-medium text-sky-300">Verified Production Outcome</p>
                  <p className="mt-2 font-display text-3xl font-extrabold text-white tabular-nums">
                    {activeIndustry.outcomeMetric}
                  </p>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                    {activeIndustry.outcomeContext}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('contact', activeIndustry.name)}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <span>Consult Industry Architect</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Key Features & Trusted Worldwide Split */}
      <section className="py-12 lg:py-16 bg-white border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Tablet & Desktop Interactive Banner Image */}
          {!automationImgError && (
            <div className="hidden md:block relative w-full rounded-2xl overflow-hidden bg-white border border-slate-200/80 shadow-sm select-none">
              <h2 className="sr-only">
                Key Features &amp; Automation Services — Trusted by Businesses Worldwide
              </h2>
              <img
                src={SMART_AUTOMATION_BANNER}
                alt="Key Features & Automation Services — AI-Powered Analytics, Cloud-Based Infrastructure, Business Process Automation, Security, Custom Support, Scalable Solutions, and Global Presence"
                referrerPolicy="no-referrer"
                onError={() => setAutomationImgError(true)}
                className="w-full h-auto block"
              />

              {/* Six Interactive Capability Card Hotspots */}
              {[
                {
                  title: 'AI-Powered Analytics',
                  topic: 'AI & Predictive Analytics',
                  left: '2.7%',
                  top: '24.3%',
                  height: '34.2%',
                },
                {
                  title: 'Cloud-Based Infrastructure',
                  topic: 'Cloud Ready Modernization',
                  left: '22.3%',
                  top: '24.3%',
                  height: '34.2%',
                },
                {
                  title: 'Business Process Automation',
                  topic: 'Business Process Automation',
                  left: '42.0%',
                  top: '24.3%',
                  height: '34.2%',
                },
                {
                  title: 'Secure & Reliable',
                  topic: 'Security First Architecture',
                  left: '2.7%',
                  top: '61.0%',
                  height: '32.6%',
                },
                {
                  title: 'Custom Support & Expertise',
                  topic: 'Custom Software Engineering',
                  left: '22.3%',
                  top: '61.0%',
                  height: '32.6%',
                },
                {
                  title: 'Scalable Solutions',
                  topic: 'Ecosystem & API Integration',
                  left: '42.0%',
                  top: '61.0%',
                  height: '32.6%',
                },
              ].map((card) => (
                <button
                  key={card.title}
                  type="button"
                  onClick={() => onNavigate('contact', card.topic)}
                  title={`${card.title} — Request Consultation`}
                  aria-label={`${card.title} — Request Consultation`}
                  style={{ left: card.left, top: card.top, height: card.height }}
                  className="absolute w-[18.4%] rounded-2xl hover:ring-2 hover:ring-sky-500/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 transition-all cursor-pointer"
                />
              ))}

              {/* Right Card Bottom CTA Hotspot */}
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                title="24/7 Global Support & Enterprise-Grade Security — Start a Project"
                aria-label="24/7 global support and enterprise-grade security — Contact ZenZeta"
                className="absolute left-[65.0%] top-[82.0%] w-[30.8%] h-[7.5%] rounded-full hover:ring-2 hover:ring-sky-300/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 transition-all cursor-pointer"
              />
            </div>
          )}

          {/* Mobile View & Automatic Fallback Split */}
          <div
            className={`${
              automationImgError ? 'grid' : 'grid md:hidden'
            } grid-cols-1 lg:grid-cols-12 gap-8 items-stretch`}
          >
            {/* Left: Key Features & Automation Services */}
            <div className="lg:col-span-7">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Key Features & Automation Services
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600 mb-6">
                Built with resilient cloud engineering and practical business automation.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {SERVICE_CAPABILITIES.map((cap, idx) => {
                  const Icon = CAPABILITY_ICONS[idx % CAPABILITY_ICONS.length];
                  return (
                    <button
                      key={cap.index}
                      type="button"
                      onClick={() => onNavigate('contact', cap.title)}
                      className="group text-left rounded-xl bg-[#F4F7FC] border border-slate-200/80 hover:border-sky-400 hover:bg-white hover:shadow-sm p-5 flex flex-col justify-between gap-4 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <div className="w-9 h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-sky-600 group-hover:border-sky-200">
                            <Icon className="w-4 h-4" />
                          </div>
                          <span className="font-mono text-xs font-semibold text-slate-400 tabular-nums">
                            {cap.index}
                          </span>
                        </div>
                        <h3 className="font-display text-sm font-bold text-slate-900">
                          {cap.title}
                        </h3>
                        <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                          {cap.description}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-sky-600 group-hover:text-sky-700">
                        <span>Request Consultation</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Trusted by Businesses Worldwide Card */}
            <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-[#03091E] via-[#06183D] to-[#0A2963] text-white p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-center">
                  Trusted by Businesses Worldwide
                </h3>

                <div className="grid grid-cols-3 gap-4 mt-7 text-center">
                  <div>
                    <p className="font-display text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
                      10K+
                    </p>
                    <p className="text-xs text-slate-300 mt-1">Happy Customers</p>
                  </div>
                  <div>
                    <p className="font-display text-2xl sm:text-3xl font-extrabold text-sky-400 tabular-nums">
                      99.9%
                    </p>
                    <p className="text-xs text-slate-300 mt-1">Uptime</p>
                  </div>
                  <div>
                    <p className="font-display text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
                      50+
                    </p>
                    <p className="text-xs text-slate-300 mt-1">Countries</p>
                  </div>
                </div>

                <WorldMapDotsVisual />
              </div>

              <div className="pt-5 border-t border-white/10 flex items-center justify-between gap-4">
                <p className="text-xs text-slate-300">
                  24/7 global delivery & managed SRE support
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300 hover:text-white transition-colors whitespace-nowrap"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
