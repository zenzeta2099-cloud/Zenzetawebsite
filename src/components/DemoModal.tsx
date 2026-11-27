import React, { useEffect, useState } from 'react';
import { X, ArrowRight, CheckCircle2, Layers, Users, TrendingUp } from 'lucide-react';

interface DemoModalProps {
  open: boolean;
  onClose: () => void;
  onRequestLiveDemo: (productName?: string) => void;
}

const DEMO_TABS = [
  {
    id: 'erp',
    label: 'ZenZeta ERP',
    icon: Layers,
    summary: 'Automated multi-entity accounting, vendor procurement, and warehouse stock synchronization.',
    kpis: [
      { label: 'Automated Ledger Entries', value: '98.6%' },
      { label: 'Active Purchase Orders', value: '1,248' },
      { label: 'Month-End Close Time', value: '2.1 Days' },
    ],
    rows: [
      {
        item: 'Global Treasury Reconciliation',
        dept: 'Finance',
        state: 'Completed',
        detail: 'Automated bank feed matching across 14 currencies with zero manual variance.',
      },
      {
        item: 'APAC Hub Replenishment Batch',
        dept: 'Supply Chain',
        state: 'In Transit',
        detail: 'Reorder thresholds triggered automatically across 6 regional fulfillment centers.',
      },
      {
        item: 'Q4 Multi-Currency Consolidation',
        dept: 'Controlling',
        state: 'Verified',
        detail: 'Intercompany eliminations and tax compliance ledgers ready for audit export.',
      },
    ],
  },
  {
    id: 'crm',
    label: 'ZenZeta CRM',
    icon: Users,
    summary: 'Unified 360-degree buyer timeline, AI deal-health scoring, and automated revenue sequences.',
    kpis: [
      { label: 'Qualified Pipeline', value: '$14.8M' },
      { label: 'Win Rate Lift', value: '+34%' },
      { label: 'Avg Response SLA', value: '6.4 mins' },
    ],
    rows: [
      {
        item: 'Enterprise Manufacturing Renewal',
        dept: 'APAC Sales',
        state: 'Contract Sent',
        detail: 'Multi-year ERP + CRM expansion synced directly with billing approvals.',
      },
      {
        item: 'Healthcare Network Expansion',
        dept: 'EMEA Enterprise',
        state: 'Negotiation',
        detail: 'Stakeholder activity timeline consolidated across 9 clinical facilities.',
      },
      {
        item: 'Retail POS Integration Rollout',
        dept: 'Customer Success',
        state: 'Live',
        detail: 'Onboarding milestone tracker connected to automated health-score alerts.',
      },
    ],
  },
  {
    id: 'analytics',
    label: 'ZenZeta Analytics',
    icon: TrendingUp,
    summary: 'Cross-module live KPIs combining ERP margins, CRM velocity, and predictive cashflow.',
    kpis: [
      { label: 'Query Response Time', value: '320 ms' },
      { label: 'Forecast Confidence', value: '96.4%' },
      { label: 'Automated Reports', value: '48 Active' },
    ],
    rows: [
      {
        item: '90-Day Working Capital Forecast',
        dept: 'Executive BI',
        state: 'Updated',
        detail: 'Real-time receivables and payables projection modeled across 3 scenarios.',
      },
      {
        item: 'SKU Margin Anomaly Scan',
        dept: 'Operations AI',
        state: 'Verified',
        detail: 'Flagged supplier freight variance on 12 high-velocity product lines.',
      },
      {
        item: 'Regional Churn Cohort Report',
        dept: 'Revenue Ops',
        state: 'Scheduled',
        detail: 'Weekly executive digest pushed to Slack and leadership inbox every Monday.',
      },
    ],
  },
];

export const DemoModal: React.FC<DemoModalProps> = ({ open, onClose, onRequestLiveDemo }) => {
  const [activeTab, setActiveTab] = useState('erp');
  const [selectedRowIdx, setSelectedRowIdx] = useState<number>(0);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const current = DEMO_TABS.find((t) => t.id === activeTab) || DEMO_TABS[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] flex flex-col rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 bg-[#040C22] text-white border-b border-white/10 shrink-0">
          <div>
            <h2 id="demo-modal-title" className="font-display text-lg font-bold">
              Interactive Platform Walkthrough
            </h2>
            <p className="text-xs text-slate-300">
              Preview live module workflows across ZenZeta ERP, CRM, and Analytics
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close walkthrough modal"
            className="w-9 h-9 rounded-lg inline-flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto">
          {/* Segmented Module Tabs */}
          <div className="flex flex-wrap gap-2 p-1 bg-slate-100 rounded-xl mb-6" role="tablist">
            {DEMO_TABS.map((tab) => {
              const Icon = tab.icon;
              const selected = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setSelectedRowIdx(0);
                  }}
                  className={`flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${
                    selected
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Icon className="w-4 h-4 text-sky-600" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <p className="text-sm text-slate-600 mb-5">{current.summary}</p>

          {/* KPI Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
            {current.kpis.map((kpi) => (
              <div
                key={kpi.label}
                className="rounded-xl bg-slate-50 border border-slate-200/80 p-4"
              >
                <p className="text-xs text-slate-500">{kpi.label}</p>
                <p className="mt-1 font-display text-xl font-bold text-slate-900 tabular-nums">
                  {kpi.value}
                </p>
              </div>
            ))}
          </div>

          {/* Interactive Workflow Table */}
          <div className="rounded-xl border border-slate-200 overflow-hidden mb-6">
            <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600 flex justify-between">
              <span>Active Enterprise Workflow (Click row to inspect)</span>
              <span>State</span>
            </div>
            <div className="divide-y divide-slate-100">
              {current.rows.map((row, idx) => {
                const expanded = selectedRowIdx === idx;
                return (
                  <button
                    key={row.item}
                    type="button"
                    onClick={() => setSelectedRowIdx(idx)}
                    className={`w-full text-left px-4 py-3 transition-colors ${
                      expanded ? 'bg-sky-50/60' : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4 text-sm">
                      <div>
                        <p className="font-medium text-slate-900">{row.item}</p>
                        <p className="text-xs text-slate-500">{row.dept}</p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 whitespace-nowrap">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {row.state}
                      </span>
                    </div>
                    {expanded && (
                      <p className="mt-2 pt-2 border-t border-sky-100 text-xs text-slate-600 leading-relaxed">
                        {row.detail}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-2 border-t border-slate-100">
            <p className="text-xs text-slate-500">
              Want a tailored walkthrough using your industry data?
            </p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRequestLiveDemo(current.label);
                }}
                className="inline-flex items-center gap-1.5 px-5 py-2 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-500 rounded-lg transition-colors whitespace-nowrap"
              >
                <span>Schedule Live Demo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
