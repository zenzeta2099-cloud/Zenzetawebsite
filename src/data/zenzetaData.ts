import {
  AdditionalSolution,
  CoreValue,
  IndustryService,
  ProductItem,
  ServiceCapability,
} from '../types';

export const HERO_BENEFITS = [
  {
    id: 'scalable',
    title: 'Scalable Architecture',
    detail: 'Elastic multi-tenant cloud infrastructure',
  },
  {
    id: 'ai',
    title: 'AI-Powered Insights',
    detail: 'Automated forecasting and anomaly detection',
  },
  {
    id: 'security',
    title: 'Secure & Compliant',
    detail: 'SOC 2 Type II, ISO 27001, and GDPR ready',
  },
  {
    id: 'integrations',
    title: 'Seamless Integrations',
    detail: 'Open REST & GraphQL APIs with 200+ connectors',
  },
  {
    id: 'support',
    title: '24/7 Support',
    detail: 'Dedicated enterprise SLA engineering response',
  },
];

export const COMPANY_PROFILE = {
  headline: 'Building a smarter, more connected future.',
  intro:
    'ZenZeta Technology is an enterprise software and industrial automation engineering company. We unify fragmented business operations—finance, customer pipelines, workforce management, predictive analytics, and cloud infrastructure—into one cohesive platform built for scale.',
  mission:
    'To simplify operational complexity for growing and enterprise organizations through reliable, unified software and pragmatic business automation.',
  vision:
    'To become the foundational digital backbone for modern enterprises across manufacturing, healthcare, commerce, logistics, and financial services worldwide.',
  expertise: [
    {
      label: 'Enterprise Platforms',
      detail: '18+ years designing multi-entity ERP, CRM, and high-throughput transactional ledgers.',
    },
    {
      label: 'Applied AI & Data',
      detail: 'Production machine learning pipelines for demand forecasting, churn scoring, and OCR extraction.',
    },
    {
      label: 'Cloud & Security',
      detail: 'Zero-trust multi-region cloud deployments maintaining 99.9% contractual uptime across 50+ countries.',
    },
  ],
  stats: [
    { value: '10K+', label: 'Happy Customers' },
    { value: '99.9%', label: 'Platform Uptime' },
    { value: '50+', label: 'Countries Served' },
    { value: '200+', label: 'Native Integrations' },
  ],
};

export const CORE_VALUES: CoreValue[] = [
  {
    title: 'Innovation',
    subtitle: 'Always ahead',
    description: 'Continuous engineering investment in applied AI, distributed ledgers, and friction-free workflows.',
    iconKey: 'innovation',
  },
  {
    title: 'Customer First',
    subtitle: 'Your success',
    description: 'Every release roadmap is shaped alongside operational teams running mission-critical workloads.',
    iconKey: 'customer',
  },
  {
    title: 'Integrity',
    subtitle: 'With transparency',
    description: 'Clear pricing, verifiable SLA metrics, strict data ownership, and auditable security controls.',
    iconKey: 'integrity',
  },
  {
    title: 'Collaboration',
    subtitle: 'Together stronger',
    description: 'Cross-functional engineering pods embedded directly with client IT and domain leadership.',
    iconKey: 'collaboration',
  },
  {
    title: 'Sustainability',
    subtitle: 'For a better tomorrow',
    description: 'Carbon-aware cloud workload scheduling and supply chain waste reduction analytics.',
    iconKey: 'sustainability',
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'erp',
    code: 'ERP',
    name: 'ZenZeta ERP',
    fullName: 'Enterprise Resource Planning',
    category: 'core',
    shortDesc: 'Streamline finance, inventory, and supply chain operations across your business.',
    overview:
      'Unify global operations with a modular ERP platform covering multi-currency accounting, automated procurement, warehouse logistics, and production scheduling.',
    highlights: [
      'Integrated Modules across finance, supply chain, and manufacturing',
      'Real-time Analytics with automated period-close reconciliation',
      'Scalable & Flexible multi-subsidiary tax and compliance engine',
    ],
    metrics: [
      { label: 'Month-End Close', value: '62% Faster' },
      { label: 'Inventory Accuracy', value: '99.4%' },
    ],
    modules: [
      'General Ledger & Multi-Entity Consolidation',
      'Automated Procurement & Vendor Portal',
      'Warehouse Management & Barcode Tracking',
      'Production BOM & Shop Floor Scheduling',
    ],
    accentColor: 'blue',
    featured: true,
  },
  {
    id: 'crm',
    code: 'CRM',
    name: 'ZenZeta CRM',
    fullName: 'Customer Relationship Management',
    category: 'core',
    shortDesc: 'Build stronger customer relationships and accelerate pipeline velocity.',
    overview:
      'Equip revenue, marketing, and customer success teams with a 360-degree account record, intelligent lead scoring, automated omnichannel sequences, and revenue forecasting.',
    highlights: [
      '360° Customer View uniting sales, billing, and support tickets',
      'Marketing Automation with multi-touch attribution modeling',
      'Sales Intelligence powered by predictive deal-health alerts',
    ],
    metrics: [
      { label: 'Pipeline Conversion', value: '+34% Lift' },
      { label: 'Response Latency', value: '< 8 mins' },
    ],
    modules: [
      'Visual Deal Pipeline & Quote-to-Cash',
      'Omnichannel Campaign & Journey Builder',
      'AI Deal Risk & Revenue Forecasting',
      'Self-Service Customer & Partner Portal',
    ],
    accentColor: 'indigo',
    featured: true,
  },
  {
    id: 'hrm',
    code: 'HRM',
    name: 'ZenZeta HRM',
    fullName: 'Human Resource Management',
    category: 'core',
    shortDesc: 'Simplify workforce planning, payroll accuracy, and employee lifecycle culture.',
    overview:
      'Centralize global payroll, biometric/shift attendance, statutory compliance, talent acquisition, and structured OKR performance cycles in one intuitive workspace.',
    highlights: [
      'Automated multi-country payroll & statutory tax filings',
      'Biometric, geofenced, and hybrid shift attendance tracking',
      'Structured performance reviews & skill matrix planning',
    ],
    metrics: [
      { label: 'Payroll Processing', value: '4.5x Faster' },
      { label: 'Onboarding Time', value: '-55%' },
    ],
    modules: [
      'Global Payroll & Expense Reimbursement',
      'Applicant Tracking & Digital Onboarding',
      'Leave, Shift Rostering & Time Tracking',
      '360° Appraisal & Learning Management',
    ],
    accentColor: 'sky',
  },
  {
    id: 'analytics',
    code: 'Analytics',
    name: 'ZenZeta Analytics',
    fullName: 'Enterprise BI & Decision Intelligence',
    category: 'ai-analytics',
    shortDesc: 'Turn raw operational data into real-time executive insights and forecasts.',
    overview:
      'Connect ERP, CRM, and external data warehouses into unified live dashboards with drill-down cohort analysis, anomaly alerts, and scheduled board reporting.',
    highlights: [
      'Cross-module data warehouse with zero-ETL connectors',
      'Sub-second interactive pivot tables and executive KPIs',
      'Automated anomaly detection and Slack/email digest alerts',
    ],
    metrics: [
      { label: 'Query Speed', value: '< 400ms' },
      { label: 'Report Automation', value: '18 hrs/wk saved' },
    ],
    modules: [
      'Drag-and-Drop Executive Dashboard Builder',
      'Financial & Cashflow Scenario Modeling',
      'Automated Scheduled Board Reporting',
      'Row-Level Governance & Audit Trails',
    ],
    accentColor: 'cyan',
  },
  {
    id: 'ai-suite',
    code: 'AI',
    name: 'ZenZeta AI Studio',
    fullName: 'Applied Enterprise AI & Copilot Engine',
    category: 'ai-analytics',
    shortDesc: 'Automate document intake, demand forecasting, and natural-language data queries.',
    overview:
      'Deploy domain-tuned AI agents directly inside your operational workflows—from intelligent invoice OCR and PO matching to conversational SQL reporting and ticket triage.',
    highlights: [
      'Intelligent document processing for invoices, BOLs, and contracts',
      'Predictive inventory replenishment & churn risk scoring',
      'Private VPC deployment with zero external model training',
    ],
    metrics: [
      { label: 'Document Accuracy', value: '99.2% OCR' },
      { label: 'Manual Triage Cut', value: '70% Reduced' },
    ],
    modules: [
      'Intelligent Invoice & Contract Extraction',
      'Demand & Cashflow Predictive Models',
      'Natural Language Business Query Assistant',
      'Automated Support Routing & Summarization',
    ],
    accentColor: 'blue',
  },
  {
    id: 'cloud',
    code: 'Cloud',
    name: 'ZenZeta Cloud',
    fullName: 'Cloud Orchestration & Integration Fabric',
    category: 'cloud',
    shortDesc: 'Run mission-critical enterprise workloads on resilient, compliant cloud infrastructure.',
    overview:
      'A managed enterprise cloud foundation delivering API gateway orchestration, zero-downtime deployment pipelines, SSO identity federation, and continuous compliance telemetry.',
    highlights: [
      'Multi-region active-active failover with automated backups',
      'Unified API gateway with rate limiting and webhook retries',
      'Enterprise SSO (SAML 2.0 / OIDC) and fine-grained RBAC',
    ],
    metrics: [
      { label: 'Availability SLA', value: '99.99%' },
      { label: 'API Throughput', value: '50K req/sec' },
    ],
    modules: [
      'Managed Kubernetes & Multi-Region Clusters',
      'Enterprise API Gateway & Event Bus',
      'Zero-Trust Identity & Audit Logging',
      'Automated Disaster Recovery & Encryption',
    ],
    accentColor: 'indigo',
  },
];

export const ADDITIONAL_SOLUTIONS: AdditionalSolution[] = [
  {
    id: 'project-management',
    name: 'Project Management',
    summary: 'Gantt timelines, resource capacity heatmaps, milestone billing, and agile sprint boards synced directly with ERP budgets.',
    capabilities: ['Critical-path Gantt planning', 'Billable timesheet capture', 'Budget vs. actual variance alerts'],
    deployment: 'Cloud or On-Premise · Ready in 48 hours',
  },
  {
    id: 'business-intelligence',
    name: 'Business Intelligence',
    summary: 'Self-service semantic layer turning multi-branch finance and sales records into governable, live visual scorecards.',
    capabilities: ['Unified semantic KPI dictionary', 'Predictive trend overlays', 'Scheduled PDF & CSV exports'],
    deployment: 'Native ZenZeta Data Lake · Zero ETL',
  },
  {
    id: 'document-management',
    name: 'Document Management',
    summary: 'Version-controlled enterprise document vault with automated OCR indexing, e-signatures, and retention compliance.',
    capabilities: ['Full-text OCR search', 'Automated approval routing', 'Immutable compliance audit trail'],
    deployment: 'AES-256 Encrypted · ISO 27001',
  },
  {
    id: 'cloud-services',
    name: 'Cloud Services',
    summary: 'Managed migration, database optimization, and hybrid cloud networking designed for regulated global enterprises.',
    capabilities: ['AWS, Azure & GCP orchestration', '24/7 infrastructure SRE desk', 'Automated cost right-sizing'],
    deployment: 'Multi-Region Active-Active SLA',
  },
  {
    id: 'mobile-access',
    name: 'Mobile Access',
    summary: 'Native iOS and Android field apps for executive approvals, warehouse scanning, expense capture, and CRM updates offline.',
    capabilities: ['Offline-first local sync', 'Biometric & SSO authentication', 'Barcode & QR camera scanning'],
    deployment: 'iOS & Android Enterprise MDM Ready',
  },
];

export const INDUSTRY_SERVICES: IndustryService[] = [
  {
    id: 'manufacturing',
    name: 'Manufacturing & Industrial',
    headline: 'Smart Factory ERP, Robotics Telemetry & Supply Chain Automation',
    description:
      'Unify shop-floor IoT telemetry, bill-of-materials planning, predictive equipment maintenance, and supplier procurement into one real-time operational backbone.',
    challenges: [
      'Disconnected MES shop-floor data and corporate accounting ledgers',
      'Unplanned line downtime and excess safety-stock carrying costs',
      'Manual vendor quality audits and traceability bottlenecks',
    ],
    solutions: [
      'PLC & SCADA sensor ingestion linked directly to ZenZeta ERP work orders',
      'AI predictive maintenance scheduling before component failure',
      'Automated lot-to-serial quality traceability across multi-tier suppliers',
    ],
    outcomeMetric: '+42% Plant Throughput',
    outcomeContext: 'Measured across 14 discrete manufacturing plants within 9 months of rollout.',
  },
  {
    id: 'healthcare',
    name: 'Healthcare & Life Sciences',
    headline: 'Compliant Clinical Operations, Pharmacy Inventory & Patient Portals',
    description:
      'Deliver HIPAA and GDPR-compliant hospital resource scheduling, cold-chain pharmaceutical tracking, and automated insurance claims reconciliation.',
    challenges: [
      'Fragmented EHR, laboratory billing, and medical supply procurement systems',
      'Cold-chain compliance gaps across regional clinic networks',
      'High administrative overhead in claims adjudication and staff rostering',
    ],
    solutions: [
      'HL7 / FHIR API middleware bridging clinical systems with ZenZeta ERP',
      'Automated batch expiry alerts and cold-storage IoT threshold logs',
      'Shift-optimized clinical workforce rostering in ZenZeta HRM',
    ],
    outcomeMetric: '65% Less Admin Time',
    outcomeContext: 'Reduction in manual billing reconciliation across 38 outpatient centers.',
  },
  {
    id: 'retail',
    name: 'Retail & Omnichannel Commerce',
    headline: 'Unified Inventory, POS Sync & AI Demand Merchandising',
    description:
      'Synchronize flagship storefronts, e-commerce marketplaces, and regional distribution hubs with sub-second stock visibility and personalized CRM loyalty.',
    challenges: [
      'Overselling and stockouts caused by delayed POS-to-warehouse sync',
      'Siloed online and in-store customer purchase histories',
      'Markdown margin erosion from static seasonal forecasting',
    ],
    solutions: [
      'Real-time omnichannel order routing (ship-from-store & click-and-collect)',
      'Unified CRM customer profile linking web sessions with POS receipts',
      'AI SKU-level replenishment tuned to weather, promotions, and local velocity',
    ],
    outcomeMetric: '+28% Inventory Turn',
    outcomeContext: 'Achieved across 240+ multi-brand retail locations in 2 quarters.',
  },
  {
    id: 'logistics',
    name: 'Logistics & Fleet Distribution',
    headline: 'Route Optimization, Customs Automation & Warehouse Robotics',
    description:
      'Orchestrate cross-border freight, automated dock scheduling, digital proof-of-delivery, and carrier cost auditing from a single control tower.',
    challenges: [
      'Empty backhaul miles and suboptimal multi-stop dispatch routing',
      'Paper-heavy customs manifests and delayed freight invoice audits',
      'Lack of live shipment ETA visibility for enterprise B2B buyers',
    ],
    solutions: [
      'Dynamic AI route and load consolidation across owned and 3PL fleets',
      'Automated OCR bill-of-lading extraction and freight rate matching',
      'Branded live tracking portals integrated with ZenZeta CRM alerts',
    ],
    outcomeMetric: '22% Lower Freight Cost',
    outcomeContext: 'Verified fuel and carrier savings across 1.2M annual shipments.',
  },
  {
    id: 'finance',
    name: 'Financial Services & FinTech',
    headline: 'Automated Reconciliation, Risk Scoring & Regulatory Audit Trails',
    description:
      'Modernize multi-entity treasury operations, high-volume transaction reconciliation, KYC document verification, and real-time regulatory reporting.',
    challenges: [
      'Slow manual ledger reconciliation across payment gateways and banks',
      'Rigid legacy core systems incapable of real-time fraud or credit signals',
      'Complex multi-jurisdiction audit preparation cycles',
    ],
    solutions: [
      'Automated bank-feed and settlement matching processing 100K+ rows/min',
      'Immutable audit logs with role-based cryptographic approval chains',
      'AI anomaly detection flagging unusual disbursement patterns instantly',
    ],
    outcomeMetric: '99.98% Match Accuracy',
    outcomeContext: 'Automated daily treasury reconciliation for $4.2B in annual volume.',
  },
  {
    id: 'education',
    name: 'Education & Public Sector',
    headline: 'Campus Resource Planning, Grant Tracking & Digital Admissions',
    description:
      'Streamline multi-campus student lifecycle CRM, grant and fund accounting, faculty payroll, and digital document workflows with full accessibility.',
    challenges: [
      'Disjointed admissions CRMs, fee ledgers, and academic scheduling tools',
      'Manual tracking of restricted research grants and compliance milestones',
      'Slow paper-based procurement across university departments',
    ],
    solutions: [
      'End-to-end applicant-to-alumni CRM integrated with automated fee billing',
      'Fund-level ERP budget controls with automated grant compliance reports',
      'Self-service faculty and student portals with SSO authentication',
    ],
    outcomeMetric: '3.1x Faster Procurement',
    outcomeContext: 'Deployed across a 45,000-student multi-campus university system.',
  },
];

export const SERVICE_CAPABILITIES: ServiceCapability[] = [
  {
    index: '01',
    title: 'AI & Predictive Analytics',
    description:
      'Custom machine learning pipelines, demand forecasting models, and executive BI lakes tailored to your proprietary operational data.',
    deliverables: ['Forecasting & anomaly models', 'Executive data warehouse setup', 'Document OCR automation'],
  },
  {
    index: '02',
    title: 'Cloud Ready Modernization',
    description:
      'Zero-downtime migration of legacy monoliths into resilient, auto-scaling cloud architectures on AWS, Azure, or GCP.',
    deliverables: ['Multi-region cloud architecture', 'Container & Kubernetes orchestration', 'Cost & latency optimization'],
  },
  {
    index: '03',
    title: 'Business Process Automation',
    description:
      'Eliminate repetitive manual handoffs across finance approvals, procurement, HR onboarding, and order fulfillment.',
    deliverables: ['RPA & event-driven workflows', 'Quote-to-cash automation', 'Automated invoice reconciliation'],
  },
  {
    index: '04',
    title: 'Security First Architecture',
    description:
      'Enterprise-grade data protection, continuous vulnerability scanning, zero-trust identity federation, and audit readiness.',
    deliverables: ['SOC 2 & ISO 27001 controls', 'SSO / SAML 2.0 & RBAC governance', 'End-to-end encryption & backups'],
  },
  {
    index: '05',
    title: 'Custom Software Engineering',
    description:
      'Bespoke enterprise web platforms, high-throughput portals, and domain-specific extensions built by dedicated product pods.',
    deliverables: ['Full-stack TypeScript & cloud apps', 'Custom ERP/CRM module extensions', 'Dedicated QA & SRE support'],
  },
  {
    index: '06',
    title: 'Ecosystem & API Integration',
    description:
      'Connect payment gateways, EDI partners, warehouse robotics, and third-party SaaS tools through a resilient API fabric.',
    deliverables: ['REST, GraphQL & EDI connectors', 'Real-time webhook event bus', 'Legacy database sync bridges'],
  },
];
