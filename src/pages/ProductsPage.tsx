import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Layers,
  Users,
  UserCheck,
  BarChart3,
  Bot,
  Cloud,
  FolderKanban,
  PieChart,
  FileText,
  Server,
  Smartphone,
  ShieldCheck,
  Globe,
  Lock,
} from 'lucide-react';
import { ADDITIONAL_SOLUTIONS, PRODUCTS } from '../data/zenzetaData';
import { AdditionalSolution, PageId, ProductCategory, ProductItem } from '../types';
import { LaptopDashboardVisual, ProductMiniPreview } from '../components/Visuals';

interface ProductsPageProps {
  onSelectProduct: (product: ProductItem) => void;
  onSelectAdditional: (solution: AdditionalSolution) => void;
  onNavigate: (page: PageId, topic?: string) => void;
}

const PRODUCT_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  erp: Layers,
  crm: Users,
  hrm: UserCheck,
  analytics: BarChart3,
  'ai-suite': Bot,
  cloud: Cloud,
};

const ADDITIONAL_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'project-management': FolderKanban,
  'business-intelligence': PieChart,
  'document-management': FileText,
  'cloud-services': Server,
  'mobile-access': Smartphone,
};

const CATEGORY_LABELS: Record<Exclude<ProductCategory, 'all'>, string> = {
  core: 'Core Enterprise',
  'ai-analytics': 'AI & Decision Intelligence',
  cloud: 'Cloud & Platform',
};

const FILTER_TABS: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'All Products' },
  { id: 'core', label: 'Core Enterprise' },
  { id: 'ai-analytics', label: 'AI & Analytics' },
  { id: 'cloud', label: 'Cloud & Platform' },
];

const DEPLOYMENT_MODES = [
  {
    icon: Globe,
    title: 'Managed SaaS Cloud',
    subtitle: 'Instant provisioning · Zero maintenance',
    description:
      'Multi-region active-active hosting with automated zero-downtime upgrades, daily encrypted snapshots, and 99.99% availability SLA.',
  },
  {
    icon: ShieldCheck,
    title: 'Dedicated Private VPC',
    subtitle: 'AWS, Azure & GCP · Single-tenant isolation',
    description:
      'Isolated virtual private cloud deployment supporting strict financial, healthcare, and regional data residency governance.',
  },
  {
    icon: Lock,
    title: 'On-Premise Containerized',
    subtitle: 'Kubernetes ready · Full local control',
    description:
      'Air-gapped or hybrid enterprise Kubernetes distribution with SAML 2.0 / OIDC SSO and private AI model inference.',
  },
];

const PRODUCTS_HERO_BG =
  '/assets/aistudio/Futuristic_ERP_Dashboard_with_Digital_Globe_b896b0d5.png';
const CORE_FOUNDATION_IMG =
  '/assets/aistudio/ZenZeta_ERP___CRM_Foundation_46b8e107.png';
const COMPLETE_SUITE_IMG =
  '/assets/aistudio/Complete_Software_Platform_Showcase_32e302ed.png';
const ARCHITECTURE_IMG =
  '/assets/aistudio/Flexible_Deployment___Security_Governance_62eb493c.png';
const ADDITIONAL_SOLUTIONS_IMG =
  '/assets/aistudio/Additional_Specialised_Solutions_Cards_f271d56f.png';

export const ProductsPage: React.FC<ProductsPageProps> = ({
  onSelectProduct,
  onSelectAdditional,
  onNavigate,
}) => {
  const [heroBgError, setHeroBgError] = useState(false);
  const [coreImgError, setCoreImgError] = useState(false);
  const [suiteImgError, setSuiteImgError] = useState(false);
  const [architectureImgError, setArchitectureImgError] = useState(false);
  const [additionalImgError, setAdditionalImgError] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<ProductCategory>('all');
  const [featuredView, setFeaturedView] = useState<Record<string, 'preview' | 'modules'>>({
    erp: 'preview',
    crm: 'preview',
  });

  const featuredProducts = PRODUCTS.filter((p) => p.featured);
  const erpProduct = PRODUCTS.find((p) => p.id === 'erp') || featuredProducts[0];
  const crmProduct = PRODUCTS.find((p) => p.id === 'crm') || featuredProducts[1];
  const getProductById = (id: string) => PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];
  const getAdditionalById = (id: string) =>
    ADDITIONAL_SOLUTIONS.find((s) => s.id === id) || ADDITIONAL_SOLUTIONS[0];
  const filteredSuite = PRODUCTS.filter((p) =>
    categoryFilter === 'all' ? !p.featured : p.category === categoryFilter
  );

  const toggleFeaturedTab = (id: string, tab: 'preview' | 'modules') => {
    setFeaturedView((prev) => ({ ...prev, [id]: tab }));
  };

  return (
    <div>
      {/* 1. Executive Products Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#03091E] via-[#071D49] to-[#0B357A] text-white pt-14 pb-16 lg:pt-20 lg:pb-24">
        {!heroBgError && (
          <img
            src={PRODUCTS_HERO_BG}
            alt="Futuristic ERP dashboard laptop and digital globe with enterprise modules"
            referrerPolicy="no-referrer"
            onError={() => setHeroBgError(true)}
            className="absolute inset-0 w-full h-full object-cover object-right pointer-events-none select-none"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#03091E]/95 via-[#03091E]/75 lg:via-[#03091E]/60 to-transparent pointer-events-none"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-medium tracking-wide text-sky-300">
                02. Our Products · Unified Enterprise Software Suite
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] text-balance">
                Powerful Business{' '}
                <span className="text-sky-400">Solutions</span>
              </h1>
              <p className="text-base sm:text-lg font-medium text-sky-200">
                Integrated. Intelligent. Scalable.
              </p>
              <p className="text-sm sm:text-base text-slate-200 max-w-xl leading-relaxed">
                Drive operational precision and measurable growth across finance, customer
                relationships, human capital, AI intelligence, and cloud infrastructure—engineered
                on one unified data model.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href="#product-catalog"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-sky-500 hover:bg-sky-400 text-white font-semibold text-sm transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                >
                  <span>Explore All Products</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('contact', 'ZenZeta Enterprise Suite Demo')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-white/25 bg-white/5 hover:bg-white/10 text-white font-semibold text-sm transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                >
                  <span>Schedule Product Demo</span>
                </button>
              </div>

              {/* Concise Platform Metrics Row */}
              <div className="pt-6 border-t border-white/10 grid grid-cols-3 gap-3 sm:gap-6 max-w-lg">
                <div>
                  <p className="font-display text-xl sm:text-2xl font-bold text-white tabular-nums">
                    6 Core
                  </p>
                  <p className="text-xs text-slate-300 mt-0.5">Enterprise Suites</p>
                </div>
                <div>
                  <p className="font-display text-xl sm:text-2xl font-bold text-sky-400 tabular-nums">
                    200+
                  </p>
                  <p className="text-xs text-slate-300 mt-0.5">Native Connectors</p>
                </div>
                <div>
                  <p className="font-display text-xl sm:text-2xl font-bold text-white tabular-nums">
                    99.99%
                  </p>
                  <p className="text-xs text-slate-300 mt-0.5">Cloud SLA</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 min-h-[200px] lg:min-h-[340px]">
              {heroBgError && <LaptopDashboardVisual />}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Flagship Product Spotlights — ERP & CRM */}
      <section id="product-catalog" className="py-12 lg:py-16 bg-[#F4F7FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            {/* Tablet & Desktop Interactive Banner Image */}
            {!coreImgError && (
              <div className="hidden md:block relative w-full rounded-2xl overflow-hidden bg-white border border-slate-200/80 shadow-sm select-none">
                <h2 className="sr-only">Flagship Enterprise Core — ERP &amp; CRM Foundation</h2>
                <img
                  src={CORE_FOUNDATION_IMG}
                  alt="Flagship Enterprise Core — ZenZeta ERP and ZenZeta CRM Foundation"
                  referrerPolicy="no-referrer"
                  onError={() => setCoreImgError(true)}
                  className="w-full h-auto block"
                />

                {/* ERP Interactive Hotspots */}
                <button
                  type="button"
                  onClick={() => onNavigate('contact', 'ZenZeta ERP')}
                  title="Book ZenZeta ERP Live Preview"
                  aria-label="ZenZeta ERP Live Preview"
                  className="absolute left-[29.8%] top-[30.5%] w-[8.8%] h-[6.5%] rounded-full hover:ring-2 hover:ring-sky-400/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 transition-all cursor-pointer"
                />
                <button
                  type="button"
                  onClick={() => onSelectProduct(erpProduct)}
                  title="Inspect ZenZeta ERP Key Features"
                  aria-label="ZenZeta ERP Key Features"
                  className="absolute left-[39.4%] top-[30.5%] w-[8.2%] h-[6.5%] rounded-full hover:ring-2 hover:ring-sky-500/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 transition-all cursor-pointer"
                />
                <button
                  type="button"
                  onClick={() => onSelectProduct(erpProduct)}
                  title="Learn more about ZenZeta ERP"
                  aria-label="Know more about ZenZeta ERP"
                  className="absolute left-[3.0%] top-[85.5%] w-[10.5%] h-[6.5%] rounded-lg hover:bg-sky-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 transition-colors cursor-pointer"
                />

                {/* CRM Interactive Hotspots */}
                <button
                  type="button"
                  onClick={() => onNavigate('contact', 'ZenZeta CRM')}
                  title="Book ZenZeta CRM Live Preview"
                  aria-label="ZenZeta CRM Live Preview"
                  className="absolute left-[79.0%] top-[30.5%] w-[8.8%] h-[6.5%] rounded-full hover:ring-2 hover:ring-indigo-400/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 transition-all cursor-pointer"
                />
                <button
                  type="button"
                  onClick={() => onSelectProduct(crmProduct)}
                  title="Inspect ZenZeta CRM Key Features"
                  aria-label="ZenZeta CRM Key Features"
                  className="absolute left-[88.6%] top-[30.5%] w-[8.2%] h-[6.5%] rounded-full hover:ring-2 hover:ring-indigo-500/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 transition-all cursor-pointer"
                />
                <button
                  type="button"
                  onClick={() => onSelectProduct(crmProduct)}
                  title="Learn more about ZenZeta CRM"
                  aria-label="Know more about ZenZeta CRM"
                  className="absolute left-[51.8%] top-[86.5%] w-[10.5%] h-[6.5%] rounded-lg hover:bg-indigo-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 transition-colors cursor-pointer"
                />
              </div>
            )}

            {/* Mobile View & Automatic Fallback Cards */}
            <div className={coreImgError ? 'block' : 'block md:hidden'}>
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
                <div>
                  <p className="text-xs font-semibold tracking-wide text-sky-600">
                    Flagship Enterprise Core
                  </p>
                  <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                    ERP & CRM Foundation
                  </h2>
                </div>
                <p className="text-sm text-slate-600 max-w-md">
                  Switch between live console metrics and core functional modules inside each flagship
                  system.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {featuredProducts.map((product) => {
                const Icon = PRODUCT_ICONS[product.id] || Layers;
                const isErp = product.id === 'erp';
                const activeView = featuredView[product.id] || 'preview';

                return (
                  <div
                    key={product.id}
                    className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8 flex flex-col justify-between shadow-sm hover:border-sky-300 transition-colors"
                  >
                    <div>
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="flex items-start gap-4">
                          <div
                            className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                              isErp
                                ? 'bg-sky-100 text-sky-700'
                                : 'bg-indigo-100 text-indigo-700'
                            }`}
                          >
                            <Icon className="w-6 h-6" />
                          </div>
                          <div>
                            <h3 className="font-display text-2xl font-bold text-slate-900">
                              {product.name}
                            </h3>
                            <p className="text-xs font-medium text-slate-500">
                              {product.fullName}
                            </p>
                          </div>
                        </div>

                        {/* Interactive Preview / Modules Switcher */}
                        <div
                          className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg"
                          role="tablist"
                          aria-label={`${product.name} view mode`}
                        >
                          <button
                            type="button"
                            role="tab"
                            aria-selected={activeView === 'preview'}
                            onClick={() => toggleFeaturedTab(product.id, 'preview')}
                            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                              activeView === 'preview'
                                ? 'bg-white text-slate-900 shadow-xs'
                                : 'text-slate-600 hover:text-slate-900'
                            }`}
                          >
                            Live Metrics
                          </button>
                          <button
                            type="button"
                            role="tab"
                            aria-selected={activeView === 'modules'}
                            onClick={() => toggleFeaturedTab(product.id, 'modules')}
                            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                              activeView === 'modules'
                                ? 'bg-white text-slate-900 shadow-xs'
                                : 'text-slate-600 hover:text-slate-900'
                            }`}
                          >
                            Core Modules
                          </button>
                        </div>
                      </div>

                      <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                        {product.overview}
                      </p>

                      <ul className="mt-4 space-y-2">
                        {product.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                            <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      {activeView === 'preview' ? (
                        <ProductMiniPreview type={isErp ? 'erp' : 'crm'} />
                      ) : (
                        <div className="mt-5 rounded-xl bg-slate-50 border border-slate-200/80 p-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {product.modules.map((mod, idx) => (
                            <div
                              key={mod}
                              className="flex items-start gap-2 rounded-lg bg-white border border-slate-200/70 p-2.5 text-xs text-slate-700"
                            >
                              <span className="font-mono font-semibold text-sky-700 tabular-nums">
                                0{idx + 1}
                              </span>
                              <span className="font-medium leading-snug">{mod}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 hover:text-sky-700 transition-colors"
                        >
                          <span>Know More</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onNavigate('contact', product.name)}
                          className="text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
                        >
                          Book Demo
                        </button>
                      </div>
                      <span className="text-xs font-mono text-slate-500 tabular-nums">
                        {product.metrics[0].label}: {product.metrics[0].value}
                      </span>
                    </div>
                  </div>
                );
              })}
              </div>
            </div>
          </div>

          {/* 3. Filterable Full Software Suite */}
          <div>
            {/* Tablet & Desktop Interactive Banner Image (when All Products selected) */}
            {!suiteImgError && categoryFilter === 'all' && (
              <div className="hidden md:block relative w-full rounded-2xl overflow-hidden bg-white border border-slate-200/80 shadow-sm select-none">
                <h2 className="sr-only">Complete Software Platform</h2>
                <img
                  src={COMPLETE_SUITE_IMG}
                  alt="Complete Software Platform — ZenZeta HRM, Analytics, AI Studio, and Cloud"
                  referrerPolicy="no-referrer"
                  onError={() => setSuiteImgError(true)}
                  className="w-full h-auto block"
                />

                {/* Top-Right Filter Bar Hotspots */}
                {[
                  { id: 'all' as ProductCategory, label: 'All Products', left: '57.1%', width: '9.9%' },
                  { id: 'core' as ProductCategory, label: 'Core Enterprise', left: '67.2%', width: '10.3%' },
                  { id: 'ai-analytics' as ProductCategory, label: 'AI & Analytics', left: '77.6%', width: '9.6%' },
                  { id: 'cloud' as ProductCategory, label: 'Cloud & Platform', left: '87.4%', width: '10.5%' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setCategoryFilter(tab.id)}
                    title={`Filter: ${tab.label}`}
                    aria-label={`Filter software by ${tab.label}`}
                    style={{ left: tab.left, width: tab.width }}
                    className="absolute top-[8%] h-[7%] rounded-full hover:ring-2 hover:ring-sky-500/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 transition-all cursor-pointer"
                  />
                ))}

                {/* Product Card Action Hotspots: View Details, Book Demo, and Top Arrow */}
                {[
                  {
                    id: 'hrm',
                    name: 'ZenZeta HRM',
                    viewLeft: '3.8%',
                    demoLeft: '14.8%',
                    arrowLeft: '21.5%',
                  },
                  {
                    id: 'analytics',
                    name: 'ZenZeta Analytics',
                    viewLeft: '28.1%',
                    demoLeft: '39.1%',
                    arrowLeft: '46.0%',
                  },
                  {
                    id: 'ai-suite',
                    name: 'ZenZeta AI Studio',
                    viewLeft: '52.2%',
                    demoLeft: '63.2%',
                    arrowLeft: '70.4%',
                  },
                  {
                    id: 'cloud',
                    name: 'ZenZeta Cloud',
                    viewLeft: '76.4%',
                    demoLeft: '87.4%',
                    arrowLeft: '94.8%',
                  },
                ].map((card) => (
                  <React.Fragment key={card.id}>
                    <button
                      type="button"
                      onClick={() => onSelectProduct(getProductById(card.id))}
                      title={`View ${card.name} Specifications`}
                      aria-label={`View Details for ${card.name}`}
                      style={{ left: card.viewLeft }}
                      className="absolute top-[85.5%] w-[10.2%] h-[6.8%] rounded-full hover:ring-2 hover:ring-sky-400/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 transition-all cursor-pointer"
                    />
                    <button
                      type="button"
                      onClick={() => onNavigate('contact', card.name)}
                      title={`Book ${card.name} Demo`}
                      aria-label={`Book Demo for ${card.name}`}
                      style={{ left: card.demoLeft }}
                      className="absolute top-[85.5%] w-[9.2%] h-[6.8%] rounded-full hover:ring-2 hover:ring-sky-500/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 transition-all cursor-pointer"
                    />
                    <button
                      type="button"
                      onClick={() => onSelectProduct(getProductById(card.id))}
                      title={`Open ${card.name} Specifications`}
                      aria-label={`Open ${card.name} details`}
                      style={{ left: card.arrowLeft }}
                      className="absolute top-[30.5%] w-[2.8%] h-[4.5%] rounded-full hover:ring-2 hover:ring-sky-500/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 transition-all cursor-pointer"
                    />
                  </React.Fragment>
                ))}
              </div>
            )}

            {/* Mobile View, Filtered Category View & Automatic Fallback */}
            <div className={suiteImgError || categoryFilter !== 'all' ? 'block' : 'block md:hidden'}>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                  Complete Software Platform
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Workforce management, decision intelligence, applied AI, and resilient cloud
                  orchestration.
                </p>
              </div>

              <div
                className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-xl w-fit"
                role="tablist"
                aria-label="Filter software products"
              >
                {FILTER_TABS.map((tab) => {
                  const active = categoryFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setCategoryFilter(tab.id)}
                      className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              className={`grid grid-cols-1 gap-5 ${
                filteredSuite.length === 1
                  ? 'md:grid-cols-1 max-w-md'
                  : filteredSuite.length === 2
                    ? 'md:grid-cols-2'
                    : filteredSuite.length === 3
                      ? 'md:grid-cols-3'
                      : 'md:grid-cols-2 lg:grid-cols-4'
              }`}
            >
              {filteredSuite.map((product) => {
                const Icon = PRODUCT_ICONS[product.id] || Layers;
                return (
                  <div
                    key={product.id}
                    className="bg-white rounded-2xl border border-slate-200/90 p-6 flex flex-col justify-between hover:border-sky-300 hover:shadow-md transition-all duration-150"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-11 h-11 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-600">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-[11px] font-medium text-sky-700">
                          {CATEGORY_LABELS[product.category]}
                        </span>
                      </div>

                      <h3 className="font-display text-lg font-bold text-slate-900">
                        {product.name}
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">{product.fullName}</p>
                      <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                        {product.shortDesc}
                      </p>

                      {/* Key Metrics */}
                      <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5">
                        {product.metrics.map((m) => (
                          <div key={m.label} className="flex items-center justify-between text-xs">
                            <span className="text-slate-500">{m.label}</span>
                            <span className="font-mono font-semibold text-slate-900 tabular-nums">
                              {m.value}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Top 2 Modules */}
                      <ul className="mt-4 pt-3 border-t border-slate-100 space-y-1.5">
                        {product.modules.slice(0, 2).map((mod) => (
                          <li
                            key={mod}
                            className="flex items-start gap-2 text-xs text-slate-600"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-sky-600 shrink-0 mt-0.5" />
                            <span className="leading-snug">{mod}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 hover:text-sky-700 transition-colors"
                      >
                        <span>View Specs</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate('contact', product.name)}
                        className="text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors whitespace-nowrap"
                      >
                        Book Demo
                      </button>
                    </div>
                  </div>
                );
              })}
              </div>
            </div>
          </div>

          {/* 4. Deployment & Enterprise Architecture Strip */}
          <div>
            {/* Tablet & Desktop Interactive Banner Image */}
            {!architectureImgError && (
              <div className="hidden md:block relative w-full rounded-2xl overflow-hidden bg-white border border-slate-200/80 shadow-sm select-none">
                <h2 className="sr-only">
                  Enterprise Architecture — Flexible Deployment &amp; Security Governance
                </h2>
                <img
                  src={ARCHITECTURE_IMG}
                  alt="Enterprise Architecture — Flexible Deployment, Enterprise-Grade Security, and Complete Governance"
                  referrerPolicy="no-referrer"
                  onError={() => setArchitectureImgError(true)}
                  className="w-full h-auto block"
                />

                {/* Interactive Architecture Card Hotspots */}
                <button
                  type="button"
                  onClick={() => onNavigate('contact', 'Cloud Ready Modernization')}
                  title="Flexible Deployment — Request cloud, hybrid, or on-premise consultation"
                  aria-label="Flexible Deployment — Request Cloud Ready Modernization consultation"
                  className="absolute left-[3.8%] top-[39%] w-[30.1%] h-[50%] rounded-2xl hover:ring-2 hover:ring-sky-500/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 transition-all cursor-pointer"
                />
                <button
                  type="button"
                  onClick={() => onNavigate('contact', 'Security First Architecture')}
                  title="Enterprise-Grade Security — Discuss encryption, RBAC, and threat monitoring"
                  aria-label="Enterprise-Grade Security — Request Security Architecture consultation"
                  className="absolute left-[35.3%] top-[39%] w-[30.1%] h-[50%] rounded-2xl hover:ring-2 hover:ring-sky-500/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 transition-all cursor-pointer"
                />
                <button
                  type="button"
                  onClick={() => onNavigate('privacy')}
                  title="Complete Governance — View compliance, audit trails, and privacy governance"
                  aria-label="Complete Governance — View Compliance and Privacy Governance"
                  className="absolute left-[66.8%] top-[39%] w-[30.1%] h-[50%] rounded-2xl hover:ring-2 hover:ring-sky-500/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 transition-all cursor-pointer"
                />
              </div>
            )}

            {/* Mobile View & Automatic Fallback */}
            <div
              className={`${architectureImgError ? 'block' : 'block md:hidden'} bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8 shadow-sm`}
            >
              <div className="max-w-2xl mb-6">
                <p className="text-xs font-semibold tracking-wide text-sky-600">
                  Enterprise Architecture
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 tracking-tight">
                  Flexible Deployment &amp; Security Governance
                </h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  Deploy across multi-region SaaS, private cloud VPCs, or air-gapped infrastructure
                  without compromising velocity.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {DEPLOYMENT_MODES.map((mode) => {
                  const Icon = mode.icon;
                  return (
                    <div
                      key={mode.title}
                      className="rounded-xl bg-[#F4F7FC] border border-slate-200/80 p-5 space-y-2.5"
                    >
                      <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-sky-600">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-display text-base font-bold text-slate-900">
                          {mode.title}
                        </h3>
                        <p className="text-xs font-medium text-sky-700 mt-0.5">{mode.subtitle}</p>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {mode.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 5. Additional Solutions & Custom Bundle CTA */}
          <div>
            {/* Tablet & Desktop Interactive Banner Image */}
            {!additionalImgError && (
              <div className="hidden md:block relative w-full rounded-2xl overflow-hidden bg-slate-900 border border-slate-200/80 shadow-sm select-none">
                <h2 className="sr-only">Additional Specialized Solutions</h2>
                <img
                  src={ADDITIONAL_SOLUTIONS_IMG}
                  alt="Additional Specialized Solutions — Project Management, Business Intelligence, Document Management, Cloud Services, and Mobile Access"
                  referrerPolicy="no-referrer"
                  onError={() => setAdditionalImgError(true)}
                  className="w-full h-auto block"
                />

                {/* Top-Right Request Custom Bundle CTA Hotspot */}
                <button
                  type="button"
                  onClick={() => onNavigate('contact', 'Custom Enterprise Bundle')}
                  title="Request Custom Enterprise Bundle"
                  aria-label="Request Custom Bundle"
                  className="absolute left-[80.7%] top-[19.8%] w-[16.5%] h-[8.8%] rounded-full hover:ring-2 hover:ring-sky-300/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 transition-all cursor-pointer"
                />

                {/* Five Specialized Extension Card Hotspots */}
                {[
                  { id: 'project-management', name: 'Project Management', left: '2.7%' },
                  { id: 'business-intelligence', name: 'Business Intelligence', left: '21.8%' },
                  { id: 'document-management', name: 'Document Management', left: '40.9%' },
                  { id: 'cloud-services', name: 'Cloud Services', left: '60.0%' },
                  { id: 'mobile-access', name: 'Mobile Access', left: '79.1%' },
                ].map((card) => (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => onSelectAdditional(getAdditionalById(card.id))}
                    title={`Explore ${card.name} Module`}
                    aria-label={`Explore ${card.name} module`}
                    style={{ left: card.left }}
                    className="absolute top-[38.8%] w-[18.1%] h-[50.4%] rounded-2xl hover:ring-2 hover:ring-sky-400/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 transition-all cursor-pointer"
                  />
                ))}
              </div>
            )}

            {/* Mobile View & Automatic Fallback */}
            <div className={additionalImgError ? 'block' : 'block md:hidden'}>
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-5">
                <div>
                  <h2 className="font-display text-2xl font-bold text-slate-900 tracking-tight">
                    Additional Specialized Solutions
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    Extend your ZenZeta core with targeted productivity, governance, and mobile tools.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('contact', 'Custom Enterprise Bundle')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 hover:text-sky-700 transition-colors whitespace-nowrap"
                >
                  <span>Request Custom Bundle</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {ADDITIONAL_SOLUTIONS.map((sol) => {
                  const Icon = ADDITIONAL_ICONS[sol.id] || FolderKanban;
                  return (
                    <button
                      key={sol.id}
                      type="button"
                      onClick={() => onSelectAdditional(sol)}
                      className="group bg-white rounded-xl border border-slate-200/90 hover:border-sky-400 p-5 text-left flex flex-col justify-between gap-4 transition-all duration-150 hover:-translate-y-0.5 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                    >
                      <div>
                        <div className="w-10 h-10 rounded-lg bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-600 mb-3">
                          <Icon className="w-5 h-5" />
                        </div>
                        <h3 className="font-display text-sm font-bold text-slate-900">
                          {sol.name}
                        </h3>
                        <p className="mt-1.5 text-xs text-slate-600 leading-relaxed line-clamp-3">
                          {sol.summary}
                        </p>
                      </div>

                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-sky-600 group-hover:text-sky-700">
                        <span>Explore Module</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 6. Bottom Enterprise Conversion Banner */}
          <div className="rounded-2xl bg-gradient-to-r from-[#03091E] via-[#071D49] to-[#0A2E6E] text-white p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                Ready to unify your enterprise technology stack?
              </h2>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                Speak with a ZenZeta solution architect for a customized module blueprint,
                migration timeline, and transparent licensing estimate.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('contact', 'ZenZeta Enterprise Proposal')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-sky-500 hover:bg-sky-400 text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <span>Request Proposal</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-white/25 bg-white/5 hover:bg-white/10 text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <span>View Industry Services</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
