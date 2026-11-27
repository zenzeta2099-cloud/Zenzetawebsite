import { FaqItem } from '../types';

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-products-overview',
    category: 'products',
    question: 'What core software products does ZenZeta Technology offer?',
    answer:
      'ZenZeta offers a unified enterprise suite including ZenZeta ERP (finance, inventory, procurement, manufacturing), ZenZeta CRM (sales pipeline, marketing automation, 360° customer records), ZenZeta HRM (payroll, attendance, onboarding, OKRs), ZenZeta Analytics & BI, ZenZeta AI Studio, and ZenZeta Cloud—plus Project Management, Document Management, and Mobile Access.',
    keywords: ['products', 'software', 'erp', 'crm', 'hrm', 'analytics', 'ai', 'cloud', 'offer'],
    actionLabel: 'Explore Products',
    actionPage: 'products',
  },
  {
    id: 'faq-erp-crm-integration',
    category: 'products',
    question: 'Do ZenZeta ERP and CRM integrate with our existing third-party tools?',
    answer:
      'Yes. Both ZenZeta ERP and CRM include open REST and GraphQL APIs alongside 200+ native connectors for payment gateways, banking feeds, e-commerce storefronts, EDI partners, and identity providers (SAML 2.0 / OIDC).',
    keywords: ['integrate', 'integration', 'api', 'connectors', 'third-party', 'erp', 'crm', 'sync'],
    actionLabel: 'View Integration Services',
    actionPage: 'services',
  },
  {
    id: 'faq-industry-services',
    category: 'services',
    question: 'Which industries do ZenZeta technology services support?',
    answer:
      'We deliver tailored automation and implementation services across Manufacturing & Industrial, Healthcare & Life Sciences, Retail & Omnichannel Commerce, Logistics & Fleet Distribution, Financial Services & FinTech, and Education & Public Sector.',
    keywords: ['industry', 'industries', 'manufacturing', 'healthcare', 'retail', 'logistics', 'finance', 'education', 'services'],
    actionLabel: 'Explore Industry Solutions',
    actionPage: 'services',
  },
  {
    id: 'faq-automation-services',
    category: 'services',
    question: 'What does ZenZeta Business Process Automation include?',
    answer:
      'Our automation pods eliminate manual handoffs across quote-to-cash, automated invoice OCR and three-way PO matching, inventory replenishment triggers, HR onboarding workflows, and scheduled executive reporting.',
    keywords: ['automation', 'process', 'rpa', 'workflow', 'ocr', 'invoice', 'manual'],
    actionLabel: 'View Automation Capabilities',
    actionPage: 'services',
  },
  {
    id: 'faq-implementation-timeline',
    category: 'onboarding',
    question: 'How long does a typical ZenZeta ERP or CRM implementation take?',
    answer:
      'Standard mid-market CRM or HRM rollouts typically go live in 3 to 5 weeks. Full multi-entity ERP and custom industry automation deployments generally complete in 8 to 14 weeks using phased data migration and parallel validation.',
    keywords: ['timeline', 'how long', 'implementation', 'deploy', 'deployment', 'go live', 'weeks', 'onboarding'],
    actionLabel: 'Schedule Implementation Call',
    actionPage: 'contact',
  },
  {
    id: 'faq-demo-request',
    category: 'onboarding',
    question: 'How can I book a live product demonstration or request pricing?',
    answer:
      'You can request a tailored product walkthrough or custom proposal directly through our Contact Us page, by emailing sales@zenzeta.in, calling +91 9281866991, or raising a Service Request right inside this chat assistant.',
    keywords: ['demo', 'demonstration', 'pricing', 'cost', 'quote', 'proposal', 'trial', 'book'],
    actionLabel: 'Go to Contact Us',
    actionPage: 'contact',
  },
  {
    id: 'faq-deployment-options',
    category: 'onboarding',
    question: 'Can ZenZeta software be deployed in private cloud or on-premise environments?',
    answer:
      'Yes. ZenZeta supports multi-tenant SaaS cloud, dedicated single-tenant VPC hosting (AWS, Azure, or GCP), and on-premise containerized deployments for organizations with strict data residency mandates.',
    keywords: ['cloud', 'on-premise', 'vpc', 'aws', 'azure', 'gcp', 'hosting', 'deployment', 'residency'],
    actionLabel: 'Explore Cloud Platform',
    actionPage: 'products',
  },
  {
    id: 'faq-data-security',
    category: 'security',
    question: 'How does ZenZeta protect enterprise data and ensure compliance?',
    answer:
      'ZenZeta follows a Security First architecture featuring TLS/HTTPS encryption in transit, AES-256 encryption at rest, SOC 2 Type II and ISO 27001 controls, role-based access governance (RBAC), immutable audit logs, and compliance with Indian data protection laws and GDPR.',
    keywords: ['security', 'compliance', 'soc 2', 'iso', 'gdpr', 'encryption', 'privacy', 'rbac', 'data'],
    actionLabel: 'Read Privacy Policy',
    actionPage: 'privacy',
  },
  {
    id: 'faq-support-sla',
    category: 'security',
    question: 'What customer support hours and SLA response times are provided?',
    answer:
      'ZenZeta operates a 24/7 enterprise support desk for production workloads. Critical production incidents receive an initial engineering response within 15 minutes, high-priority tickets within 1 hour, and standard enquiries within 4 hours via contact@zenzeta.in or +91 9281866991.',
    keywords: ['support', 'sla', '24/7', 'hours', 'response time', 'ticket', 'help', 'phone', 'email', 'contact'],
    actionLabel: 'Contact 24/7 Support',
    actionPage: 'contact',
  },
  {
    id: 'faq-ai-privacy',
    category: 'security',
    question: 'Does ZenZeta AI Studio train public models on our company data?',
    answer:
      'No. ZenZeta AI Studio runs inside isolated tenant boundaries or your private VPC. Your proprietary financial, customer, and document data is never used to train external or shared public models.',
    keywords: ['ai', 'train', 'training', 'model', 'private', 'confidential', 'llm'],
    actionLabel: 'Read Privacy Policy',
    actionPage: 'privacy',
  },
];

const STOP_WORDS = new Set([
  'the', 'is', 'are', 'a', 'an', 'and', 'or', 'to', 'of', 'in', 'for', 'with',
  'on', 'do', 'does', 'can', 'we', 'our', 'you', 'your', 'how', 'what', 'which',
  'when', 'where', 'i', 'me', 'my', 'about', 'it', 'be', 'have', 'has',
]);

export function findMatchingFaq(query: string): FaqItem | null {
  const normalized = query.toLowerCase().replace(/[^a-z0-9\s/-]/g, ' ').trim();
  if (!normalized) return null;

  // Exact question match
  const exact = FAQ_ITEMS.find((item) => item.question.toLowerCase() === query.trim().toLowerCase());
  if (exact) return exact;

  const tokens = normalized
    .split(/\s+/)
    .filter((t) => t.length > 1 && !STOP_WORDS.has(t));

  if (tokens.length === 0) return null;

  let bestItem: FaqItem | null = null;
  let bestScore = 0;

  for (const item of FAQ_ITEMS) {
    let score = 0;
    const questionLower = item.question.toLowerCase();

    for (const token of tokens) {
      if (item.keywords.some((kw) => kw === token || kw.includes(token))) {
        score += 3;
      }
      if (questionLower.includes(token)) {
        score += 2;
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestItem = item;
    }
  }

  // Require strong overlap so open-ended custom queries route to AI
  return bestScore >= 5 ? bestItem : null;
}
