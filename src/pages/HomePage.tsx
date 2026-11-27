import React, { useState } from 'react';
import {
  ArrowRight,
  Play,
  Cpu,
  Sparkles,
  ShieldCheck,
  Network,
  Headphones,
  Layers,
  Users,
  UserCheck,
  BarChart3,
  Lightbulb,
  HeartHandshake,
  Shield,
  Handshake,
  Leaf,
  Mail,
  Phone,
  Globe,
} from 'lucide-react';
import {
  COMPANY_PROFILE,
  CORE_VALUES,
  HERO_BENEFITS,
  PRODUCTS,
} from '../data/zenzetaData';
import { PageId, ProductItem } from '../types';
import { DigitalGlobeVisual } from '../components/Visuals';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onOpenDemo: () => void;
  onSelectProduct: (product: ProductItem) => void;
}

const BENEFIT_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  scalable: Layers,
  ai: Sparkles,
  security: ShieldCheck,
  integrations: Network,
  support: Headphones,
};

const FLAGSHIP_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  erp: Layers,
  crm: Users,
  hrm: UserCheck,
  analytics: BarChart3,
};

const VALUE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  innovation: Lightbulb,
  customer: HeartHandshake,
  integrity: Shield,
  collaboration: Handshake,
  sustainability: Leaf,
};

const HERO_BG_SRC = '/assets/aistudio/Futuristic_Digital_Globe_Tech_Banner_6ccd5cfb.png';
const FLAGSHIP_BANNER_SRC = '/assets/aistudio/Our_Flagship_Products_Dashboard_08c49bf0.png';
const ABOUT_BG_SRC = '/assets/aistudio/Global_Tech_Horizon_in_Electric_Blue_e50e7d88.png';
const VALUES_BANNER_SRC = '/assets/aistudio/Our_Values_and_Contact_Dashboard_91d41367.png';
const STORY_BANNER_SRC = '/assets/aistudio/Enterprise_Engineering_Performance_Dashboard_7cb2f6f7.png';

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenDemo,
  onSelectProduct,
}) => {
  const [heroBgError, setHeroBgError] = useState(false);
  const [flagshipImgError, setFlagshipImgError] = useState(false);
  const [valuesImgError, setValuesImgError] = useState(false);
  const [storyImgError, setStoryImgError] = useState(false);
  const [bgError, setBgError] = useState(false);

  const flagshipProducts = PRODUCTS.filter((p) =>
    ['erp', 'crm', 'hrm', 'analytics'].includes(p.id)
  );

  const handleGlobeNodeClick = (productId: string) => {
    const match = PRODUCTS.find((p) => p.id === productId);
    if (match) {
      onSelectProduct(match);
    } else {
      onNavigate('products');
    }
  };

  const scrollToStory = () => {
    document.getElementById('our-story')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div>
      {/* 1. Home Hero Section — Futuristic Digital Globe Background + Live Hero Controls */}
      <section className="relative overflow-hidden bg-[#03091E] text-white">
        {!heroBgError && (
          <div className="hidden md:block relative w-full bg-[#03091E]">
            <img
              src={HERO_BG_SRC}
              alt="ZenZeta futuristic digital globe connecting ERP, CRM, Analytics, Cloud, and five enterprise technology pillars"
              referrerPolicy="no-referrer"
              onError={() => setHeroBgError(true)}
              className="w-full h-auto block select-none"
            />

            {/* Subtle left contrast vignette for razor-sharp typography */}
            <div
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-[#03091E]/85 via-[#03091E]/45 to-transparent pointer-events-none"
            />

            {/* Live HTML Headline & CTAs inside the open top-left space */}
            <div className="absolute inset-x-0 top-[6%] lg:top-[11%] xl:top-[14%] z-10 pointer-events-none">
              <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="max-w-[46%] space-y-1.5 md:space-y-2 lg:space-y-4 pointer-events-auto">
                  <p className="text-[10px] lg:text-xs font-medium tracking-wide text-sky-300">
                    ZenZeta Technology · Enterprise Software & Automation
                  </p>
                  <h1 className="font-display text-2xl md:text-3xl lg:text-[44px] xl:text-[52px] font-extrabold tracking-tight leading-[1.06] text-balance">
                    Innovate. Automate.{' '}
                    <span className="text-sky-400">Accelerate.</span>
                  </h1>
                  <p className="text-xs lg:text-base text-slate-200 leading-snug lg:leading-relaxed max-w-md">
                    Next-generation ERP, CRM, HRM, AI analytics, and cloud solutions to transform
                    your enterprise operations.
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => onNavigate('products')}
                      className="inline-flex items-center gap-2 px-4 py-2 lg:px-6 lg:py-3 rounded-lg bg-sky-500 hover:bg-sky-400 text-white font-semibold text-xs lg:text-sm transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                    >
                      <span>Explore Products</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={onOpenDemo}
                      className="inline-flex items-center gap-2 px-4 py-2 lg:px-6 lg:py-3 rounded-lg border border-white/30 bg-[#040C22]/60 hover:bg-white/10 text-white font-semibold text-xs lg:text-sm backdrop-blur-xs transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                    >
                      <Play className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-sky-300" />
                      <span>Watch Demo</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive hotspots aligned with right-side holographic product nodes */}
            <button
              type="button"
              onClick={() => handleGlobeNodeClick('erp')}
              title="Inspect ZenZeta ERP"
              aria-label="Explore ZenZeta ERP"
              className="absolute left-[79.5%] top-[8.5%] w-[13.5%] h-[19.5%] rounded-2xl hover:ring-2 hover:ring-sky-300/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 transition-all cursor-pointer"
            />
            <button
              type="button"
              onClick={() => handleGlobeNodeClick('crm')}
              title="Inspect ZenZeta CRM"
              aria-label="Explore ZenZeta CRM"
              className="absolute left-[85.2%] top-[27.5%] w-[13.2%] h-[18.5%] rounded-2xl hover:ring-2 hover:ring-sky-300/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 transition-all cursor-pointer"
            />
            <button
              type="button"
              onClick={() => handleGlobeNodeClick('analytics')}
              title="Inspect ZenZeta Analytics"
              aria-label="Explore ZenZeta Analytics"
              className="absolute left-[76.2%] top-[43.8%] w-[12.5%] h-[18%] rounded-2xl hover:ring-2 hover:ring-sky-300/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 transition-all cursor-pointer"
            />
            <button
              type="button"
              onClick={() => handleGlobeNodeClick('cloud')}
              title="Inspect ZenZeta Cloud"
              aria-label="Explore ZenZeta Cloud"
              className="absolute left-[84.8%] top-[53.5%] w-[12%] h-[17.5%] rounded-2xl hover:ring-2 hover:ring-sky-300/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 transition-all cursor-pointer"
            />

            {/* Interactive hotspots along the 5 desktop bottom architecture pillars */}
            <button
              type="button"
              onClick={() => onNavigate('products')}
              title="Explore Scalable Architecture"
              aria-label="Scalable Architecture — View Products"
              className="absolute left-[2%] top-[70%] w-[20%] h-[21%] rounded-xl hover:ring-1 hover:ring-sky-300/50 hover:bg-sky-400/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 transition-all cursor-pointer"
            />
            <button
              type="button"
              onClick={() => handleGlobeNodeClick('ai-suite')}
              title="Inspect AI-Powered Insights"
              aria-label="AI-Powered Insights — View ZenZeta AI Studio"
              className="absolute left-[22.5%] top-[69%] w-[18.5%] h-[22%] rounded-xl hover:ring-1 hover:ring-sky-300/50 hover:bg-sky-400/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 transition-all cursor-pointer"
            />
            <button
              type="button"
              onClick={() => onNavigate('privacy')}
              title="View Security & Compliance"
              aria-label="Secure & Compliant — View Data Security Policy"
              className="absolute left-[41.5%] top-[67.5%] w-[18%] h-[23.5%] rounded-xl hover:ring-1 hover:ring-sky-300/50 hover:bg-sky-400/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 transition-all cursor-pointer"
            />
            <button
              type="button"
              onClick={() => onNavigate('services')}
              title="Explore Seamless Integrations & Services"
              aria-label="Seamless Integrations — View Industry Services"
              className="absolute left-[60%] top-[69%] w-[18%] h-[22%] rounded-xl hover:ring-1 hover:ring-sky-300/50 hover:bg-sky-400/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 transition-all cursor-pointer"
            />
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              title="Reach 24/7 Support Desk"
              aria-label="24/7 Support — Contact ZenZeta Support"
              className="absolute left-[78.5%] top-[70%] w-[19.5%] h-[21%] rounded-xl hover:ring-1 hover:ring-sky-300/50 hover:bg-sky-400/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 transition-all cursor-pointer"
            />

            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-4 bg-gradient-to-b from-transparent to-white pointer-events-none"
            />
          </div>
        )}

        {/* Mobile Hero / Image Fallback */}
        <div
          className={`${
            heroBgError ? 'block' : 'block md:hidden'
          } relative bg-gradient-to-br from-[#03091E] via-[#071D49] to-[#0A2E6E] pt-12 pb-20`}
        >
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-5">
                <p className="text-xs font-medium tracking-wide text-sky-300">
                  ZenZeta Technology · Enterprise Software & Automation
                </p>
                <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] text-balance">
                  Innovate. Automate.{' '}
                  <span className="text-sky-400">Accelerate.</span>
                </h1>
                <p className="text-sm sm:text-lg text-slate-200 max-w-xl leading-relaxed">
                  Next-generation ERP, CRM, HRM, AI analytics, and cloud solutions built to unify
                  enterprise operations and accelerate measurable growth.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => onNavigate('products')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-white font-semibold text-sm transition-colors whitespace-nowrap"
                  >
                    <span>Explore Products</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={onOpenDemo}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-white/25 bg-white/5 hover:bg-white/10 text-white font-semibold text-sm transition-colors whitespace-nowrap"
                  >
                    <Play className="w-4 h-4 text-sky-300" />
                    <span>Watch Demo</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <DigitalGlobeVisual onSelectNode={handleGlobeNodeClick} />
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-white/10 grid grid-cols-2 gap-5">
              {HERO_BENEFITS.map((benefit) => {
                const Icon = BENEFIT_ICONS[benefit.id] || Cpu;
                return (
                  <div key={benefit.id} className="flex flex-col items-start gap-2">
                    <div className="w-10 h-10 rounded-xl bg-sky-500/15 border border-sky-400/30 flex items-center justify-center text-sky-300">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h2 className="font-display text-xs font-semibold text-white">
                        {benefit.title}
                      </h2>
                      <p className="text-[11px] text-slate-300 mt-0.5 leading-snug">
                        {benefit.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="absolute bottom-0 inset-x-0 overflow-hidden leading-none pointer-events-none">
            <svg
              viewBox="0 0 1440 72"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-10"
              preserveAspectRatio="none"
            >
              <path
                d="M0 32C280 78 560 0 880 28C1140 50 1320 42 1440 20V72H0V32Z"
                fill="#F4F7FC"
              />
            </svg>
          </div>
        </div>
      </section>

      {/* 2. Flagship Product Highlights Section */}
      <section className="bg-[#F4F7FC] md:bg-white py-12 md:py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Tablet & Desktop Interactive Banner Image */}
          {!flagshipImgError && (
            <div className="hidden md:block relative w-full bg-white select-none">
              <h2 className="sr-only">Our Flagship Products</h2>
              <img
                src={FLAGSHIP_BANNER_SRC}
                alt="Our Flagship Products — Modular business software across ERP, CRM, HRM, and Analytics"
                referrerPolicy="no-referrer"
                onError={() => setFlagshipImgError(true)}
                className="w-full h-auto block"
              />

              {/* Interactive Card Hotspots aligned over ERP, CRM, HRM, and Analytics */}
              {[
                { id: 'erp', label: 'Explore ZenZeta ERP', left: '1.2%' },
                { id: 'crm', label: 'Explore ZenZeta CRM', left: '26.0%' },
                { id: 'hrm', label: 'Explore ZenZeta HRM', left: '50.8%' },
                { id: 'analytics', label: 'Explore ZenZeta Analytics', left: '75.6%' },
              ].map((card) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => handleGlobeNodeClick(card.id)}
                  title={card.label}
                  aria-label={card.label}
                  style={{ left: card.left }}
                  className="absolute top-[24%] w-[23.3%] h-[70%] rounded-2xl hover:ring-2 hover:ring-sky-500/60 hover:bg-sky-500/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 transition-all cursor-pointer"
                />
              ))}
            </div>
          )}

          {/* Mobile View & Automatic Fallback Card Grid */}
          <div className={flagshipImgError ? 'block' : 'block md:hidden'}>
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Our Flagship Products
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-600">
                Modular business software designed to connect finance, sales, people, and real-time
                analytics.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {flagshipProducts.map((product) => {
                const Icon = FLAGSHIP_ICONS[product.id] || Layers;
                return (
                  <div
                    key={product.id}
                    className="bg-white rounded-xl border border-slate-200/80 p-6 flex flex-col justify-between hover:border-sky-300 hover:shadow-md transition-all duration-150"
                  >
                    <div>
                      <div className="w-11 h-11 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-600 mb-5">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-display text-lg font-bold text-slate-900">
                        {product.code}
                      </h3>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                        {product.shortDesc}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 hover:text-sky-700 transition-colors w-fit"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. About Section under Home */}
      <section id="about-zenzeta" className="scroll-mt-16">
        {/* Dark Navy About ZenZeta Banner with Global Tech Horizon Background */}
        <div className="relative overflow-hidden bg-gradient-to-br from-[#03091E] via-[#06183D] to-[#0A2963] text-white py-16 lg:py-24">
          {!bgError && (
            <img
              src={ABOUT_BG_SRC}
              alt="ZenZeta corporate campus and global digital network horizon"
              referrerPolicy="no-referrer"
              onError={() => setBgError(true)}
              className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
            />
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#03091E]/95 via-[#03091E]/75 to-[#03091E]/25 pointer-events-none"
          />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-xl space-y-4">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-balance">
                About ZenZeta
              </h2>
              <p className="font-display text-lg sm:text-xl font-semibold text-sky-300">
                Building a smarter, more connected future.
              </p>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                We are a technology company dedicated to empowering businesses with innovative
                software solutions. Our mission is to simplify complexity and help you achieve
                more.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={scrollToStory}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-white text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                >
                  <span>Our Story</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Our Values & Get in Touch Strip */}
        <div className="py-12 lg:py-16 bg-[#F4F7FC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            {/* Tablet & Desktop Interactive Banner Image */}
            {!valuesImgError && (
              <div className="hidden md:block relative w-full rounded-2xl overflow-hidden bg-white border border-slate-200/80 shadow-sm select-none">
                <h2 className="sr-only">Our Values &amp; Get in Touch</h2>
                <img
                  src={VALUES_BANNER_SRC}
                  alt="Our Values — Innovation, Customer First, Integrity, Commitment, Accountability and Get in Touch"
                  referrerPolicy="no-referrer"
                  onError={() => setValuesImgError(true)}
                  className="w-full h-auto block"
                />

                {/* Interactive live contact links aligned cleanly over the Get in Touch card */}
                <a
                  href="mailto:contact@zenzeta.in"
                  title="Email contact@zenzeta.in"
                  aria-label="Email ZenZeta at contact@zenzeta.in"
                  className="absolute left-[72.1%] top-[38.0%] w-[23.5%] h-[6.4%] bg-white rounded px-1 flex items-center text-[10px] md:text-[11px] lg:text-[14px] xl:text-[15px] font-medium text-[#0B1B3D] hover:text-sky-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 transition-colors truncate"
                >
                  contact@zenzeta.in
                </a>
                <a
                  href="tel:+919281866991"
                  title="Call +91 9281866991"
                  aria-label="Call ZenZeta at +91 9281866991"
                  className="absolute left-[72.1%] top-[46.5%] w-[23.5%] h-[6.4%] bg-white rounded px-1 flex items-center text-[10px] md:text-[11px] lg:text-[14px] xl:text-[15px] font-medium text-[#0B1B3D] hover:text-sky-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 transition-colors tabular-nums truncate"
                >
                  +91 9281866991
                </a>
                <a
                  href="https://www.zenzeta.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Visit www.zenzeta.in"
                  aria-label="Visit www.zenzeta.in"
                  className="absolute left-[72.1%] top-[55.0%] w-[23.5%] h-[6.4%] bg-white rounded px-1 flex items-center text-[10px] md:text-[11px] lg:text-[14px] xl:text-[15px] font-medium text-[#0B1B3D] hover:text-sky-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 transition-colors truncate"
                >
                  www.zenzeta.in
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  title="Contact Business Development"
                  aria-label="Contact Business Development"
                  className="absolute left-[68.5%] top-[67.5%] w-[27.5%] h-[10.5%] rounded-full hover:ring-2 hover:ring-sky-400/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 transition-all cursor-pointer"
                />
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  title="Explore Industry Services"
                  aria-label="Explore Industry Services"
                  className="absolute left-[68.5%] top-[79.5%] w-[27.5%] h-[11%] rounded-full hover:ring-2 hover:ring-sky-500/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 transition-all cursor-pointer"
                />
              </div>
            )}

            {/* Mobile View & Automatic Fallback Layout */}
            <div
              className={`${
                valuesImgError ? 'grid' : 'grid md:hidden'
              } grid-cols-1 lg:grid-cols-12 gap-8 items-start`}
            >
              <div className="lg:col-span-8">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-6">
                  Our Values
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5">
                  {CORE_VALUES.map((val) => {
                    const Icon = VALUE_ICONS[val.iconKey] || Lightbulb;
                    return (
                      <div
                        key={val.title}
                        className="bg-white rounded-xl border border-slate-200/80 p-4 text-center flex flex-col items-center justify-start shadow-xs"
                      >
                        <div className="w-10 h-10 rounded-lg bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-600 mb-3">
                          <Icon className="w-5 h-5" />
                        </div>
                        <h3 className="font-display text-sm font-bold text-slate-900">
                          {val.title}
                        </h3>
                        <p className="text-xs font-medium text-sky-700 mt-0.5">
                          {val.subtitle}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Get in Touch Card */}
              <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-sm">
                <h3 className="font-display text-xl font-bold text-slate-900">
                  Get in Touch
                </h3>
                <p className="text-sm text-slate-600 mt-1.5">
                  Let&apos;s build something great together. Speak with our solution architects.
                </p>

                <div className="mt-5 space-y-3 text-sm">
                  <a
                    href="mailto:contact@zenzeta.in"
                    className="flex items-center gap-3 text-slate-700 hover:text-sky-600 transition-colors"
                  >
                    <Mail className="w-4 h-4 text-sky-600 shrink-0" />
                    <span>contact@zenzeta.in</span>
                  </a>
                  <a
                    href="tel:+919281866991"
                    className="flex items-center gap-3 text-slate-700 hover:text-sky-600 transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-sky-600 shrink-0" />
                    <span>+91 9281866991</span>
                  </a>
                  <a
                    href="https://www.zenzeta.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-slate-700 hover:text-sky-600 transition-colors"
                  >
                    <Globe className="w-4 h-4 text-sky-600 shrink-0" />
                    <span>www.zenzeta.in</span>
                  </a>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-sm font-semibold transition-colors"
                  >
                    <span>Contact Sales & Support</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('services')}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-medium transition-colors"
                  >
                    <span>Explore Industry Services</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Company Profile, Mission, Vision & Expertise (#our-story) */}
            <div id="our-story" className="scroll-mt-24">
              {/* Tablet & Desktop Interactive Banner Image */}
              {!storyImgError && (
                <div className="hidden md:block relative w-full rounded-2xl overflow-hidden bg-white border border-slate-200/80 shadow-sm select-none">
                  <h3 className="sr-only">
                    Our Story · Company Profile — Enterprise Engineering Built for Reliability
                  </h3>
                  <img
                    src={STORY_BANNER_SRC}
                    alt="Enterprise Engineering Built for Reliability — Our Mission, Our Vision, and Key Performance metrics"
                    referrerPolicy="no-referrer"
                    onError={() => setStoryImgError(true)}
                    className="w-full h-auto block"
                  />

                  {/* Interactive hotspots over Our Mission, Our Vision, and Key Performance */}
                  <button
                    type="button"
                    onClick={() => onNavigate('services')}
                    title="Explore Our Mission & Industry Services"
                    aria-label="Our Mission — Explore ZenZeta Services"
                    className="absolute left-[3.5%] top-[56%] w-[25%] h-[31%] rounded-2xl hover:ring-2 hover:ring-sky-500/60 hover:bg-sky-500/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 transition-all cursor-pointer"
                  />
                  <button
                    type="button"
                    onClick={() => onNavigate('products')}
                    title="Explore Our Vision & Software Platform"
                    aria-label="Our Vision — Explore ZenZeta Products"
                    className="absolute left-[29.8%] top-[56%] w-[25%] h-[31%] rounded-2xl hover:ring-2 hover:ring-sky-500/60 hover:bg-sky-500/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 transition-all cursor-pointer"
                  />
                </div>
              )}

              {/* Mobile View & Automatic Fallback Layout */}
              <div
                className={`${
                  storyImgError ? 'block' : 'block md:hidden'
                } bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8 shadow-sm`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-7 space-y-5">
                    <div>
                      <p className="text-xs font-semibold tracking-wide text-sky-600">
                        Our Story · Company Profile
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-bold text-slate-900">
                        Enterprise Engineering Built for Reliability
                      </h3>
                      <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                        {COMPANY_PROFILE.intro}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="rounded-xl bg-[#F4F7FC] border border-slate-200/80 p-5">
                        <h4 className="font-display text-base font-bold text-slate-900">
                          Our Mission
                        </h4>
                        <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                          {COMPANY_PROFILE.mission}
                        </p>
                      </div>
                      <div className="rounded-xl bg-[#F4F7FC] border border-slate-200/80 p-5">
                        <h4 className="font-display text-base font-bold text-slate-900">
                          Our Vision
                        </h4>
                        <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                          {COMPANY_PROFILE.vision}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5 space-y-5">
                    <div>
                      <h4 className="font-display text-base font-bold text-slate-900 mb-3">
                        Engineering & Domain Expertise
                      </h4>
                      <div className="space-y-3">
                        {COMPANY_PROFILE.expertise.map((item, idx) => (
                          <div key={item.label} className="flex items-start gap-3 text-sm">
                            <span className="font-mono text-xs font-semibold text-sky-700 mt-0.5 tabular-nums">
                              0{idx + 1}.
                            </span>
                            <div>
                              <span className="font-semibold text-slate-900">{item.label}: </span>
                              <span className="text-slate-600">{item.detail}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-2">
                      {COMPANY_PROFILE.stats.map((stat) => (
                        <div
                          key={stat.label}
                          className="rounded-xl bg-[#040C22] text-white p-4 border border-slate-800"
                        >
                          <p className="font-display text-xl font-bold text-sky-400 tabular-nums">
                            {stat.value}
                          </p>
                          <p className="text-xs text-slate-300 mt-1">{stat.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
