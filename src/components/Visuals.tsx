import React from 'react';
import {
  BarChart3,
  Users,
  TrendingUp,
  Cloud,
  Factory,
  HeartPulse,
  ShoppingCart,
  Truck,
  Landmark,
  GraduationCap,
} from 'lucide-react';
import { BrandMark } from './BrandMark';

interface GlobeProps {
  onSelectNode: (productId: string) => void;
}

export const DigitalGlobeVisual: React.FC<GlobeProps> = ({ onSelectNode }) => {
  const nodes = [
    { id: 'erp', label: 'ERP', icon: BarChart3, pos: 'top-3 right-6 sm:right-10' },
    { id: 'crm', label: 'CRM', icon: Users, pos: 'top-1/2 -translate-y-1/2 right-0 sm:right-2' },
    { id: 'analytics', label: 'Analytics', icon: TrendingUp, pos: 'bottom-6 left-4 sm:left-8' },
    { id: 'cloud', label: 'Cloud', icon: Cloud, pos: 'bottom-4 right-8 sm:right-12' },
  ];

  return (
    <div className="relative w-full max-w-[480px] aspect-[5/4] mx-auto select-none">
      {/* Subtle atmospheric glow */}
      <div
        aria-hidden="true"
        className="absolute inset-6 rounded-full bg-sky-500/20 blur-3xl pointer-events-none"
      />

      {/* Orbital & Wireframe Globe SVG */}
      <svg
        viewBox="0 0 400 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="globeCore" cx="50%" cy="45%" r="50%">
            <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.45" />
            <stop offset="55%" stopColor="#1D4ED8" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#040C22" stopOpacity="0.95" />
          </radialGradient>
          <linearGradient id="orbitStroke" x1="0" y1="0" x2="400" y2="340" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#2563EB" stopOpacity="0.15" />
          </linearGradient>
        </defs>

        {/* Orbital rings */}
        <ellipse
          cx="200"
          cy="170"
          rx="165"
          ry="62"
          transform="rotate(-18 200 170)"
          stroke="url(#orbitStroke)"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />
        <ellipse
          cx="200"
          cy="170"
          rx="155"
          ry="58"
          transform="rotate(24 200 170)"
          stroke="#38BDF8"
          strokeOpacity="0.35"
          strokeWidth="1"
        />

        {/* Globe sphere */}
        <circle cx="200" cy="170" r="108" fill="url(#globeCore)" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="1.5" />

        {/* Meridians & Parallels */}
        <ellipse cx="200" cy="170" rx="48" ry="108" stroke="#60A5FA" strokeOpacity="0.28" strokeWidth="1" />
        <ellipse cx="200" cy="170" rx="84" ry="108" stroke="#60A5FA" strokeOpacity="0.2" strokeWidth="1" />
        <ellipse cx="200" cy="170" rx="108" ry="34" stroke="#60A5FA" strokeOpacity="0.25" strokeWidth="1" />
        <ellipse cx="200" cy="126" rx="97" ry="22" stroke="#60A5FA" strokeOpacity="0.2" strokeWidth="1" />
        <ellipse cx="200" cy="214" rx="97" ry="22" stroke="#60A5FA" strokeOpacity="0.2" strokeWidth="1" />

        {/* Stylized continent node clusters */}
        <g fill="#7DD3FC" fillOpacity="0.75">
          <circle cx="155" cy="135" r="2.5" />
          <circle cx="168" cy="126" r="2" />
          <circle cx="182" cy="138" r="2.5" />
          <circle cx="164" cy="150" r="2" />
          <circle cx="218" cy="122" r="2.5" />
          <circle cx="235" cy="134" r="3" />
          <circle cx="248" cy="148" r="2" />
          <circle cx="228" cy="160" r="2.5" />
          <circle cx="242" cy="176" r="2" />
          <circle cx="188" cy="192" r="2.5" />
          <circle cx="206" cy="204" r="2" />
          <circle cx="258" cy="192" r="2.5" />
        </g>

        {/* Connection arcs */}
        <path
          d="M155 135 Q200 95 235 134"
          stroke="#38BDF8"
          strokeWidth="1.2"
          strokeOpacity="0.7"
          fill="none"
        />
        <path
          d="M164 150 Q205 182 248 148"
          stroke="#7DD3FC"
          strokeWidth="1.1"
          strokeOpacity="0.6"
          fill="none"
        />
        <path
          d="M235 134 L318 76"
          stroke="#38BDF8"
          strokeOpacity="0.4"
          strokeDasharray="3 3"
        />
        <path
          d="M258 192 L322 260"
          stroke="#38BDF8"
          strokeOpacity="0.4"
          strokeDasharray="3 3"
        />
        <path
          d="M164 150 L92 254"
          stroke="#38BDF8"
          strokeOpacity="0.4"
          strokeDasharray="3 3"
        />
      </svg>

      {/* Interactive Product Nodes */}
      {nodes.map((node) => {
        const Icon = node.icon;
        return (
          <button
            key={node.id}
            type="button"
            onClick={() => onSelectNode(node.id)}
            className={`absolute ${node.pos} group flex flex-col items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-[#0A1E4D]/90 border border-sky-400/35 hover:border-sky-300 shadow-lg shadow-sky-950/60 backdrop-blur-md transition-transform duration-150 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300`}
          >
            <Icon className="w-6 h-6 text-sky-300 group-hover:text-white transition-colors" />
            <span className="mt-1.5 text-xs font-semibold text-white tracking-wide">
              {node.label}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export const LaptopDashboardVisual: React.FC = () => {
  const [view, setView] = React.useState<'erp' | 'crm' | 'ai'>('erp');

  const views = {
    erp: {
      title: 'ZenZeta ERP Console',
      tag: 'Q4 Ledger Live',
      kpis: [
        { label: 'Revenue YTD', value: '$4.82M', tone: 'text-slate-900' },
        { label: 'Active Orders', value: '12,480', tone: 'text-sky-700' },
        { label: 'Fulfillment', value: '99.2%', tone: 'text-emerald-700' },
      ],
      bars: [42, 58, 52, 74, 68, 86, 94],
      barColor: 'from-blue-600 to-sky-400',
    },
    crm: {
      title: 'ZenZeta CRM Pipeline',
      tag: '+34% Velocity',
      kpis: [
        { label: 'Open Pipeline', value: '$14.8M', tone: 'text-slate-900' },
        { label: 'Win Rate', value: '38.4%', tone: 'text-indigo-700' },
        { label: 'Avg SLA', value: '6.4 min', tone: 'text-emerald-700' },
      ],
      bars: [36, 48, 62, 69, 78, 84, 96],
      barColor: 'from-indigo-600 to-sky-400',
    },
    ai: {
      title: 'ZenZeta AI & BI Studio',
      tag: '99.2% OCR',
      kpis: [
        { label: 'Forecast Accuracy', value: '96.4%', tone: 'text-slate-900' },
        { label: 'Docs Automated', value: '48,900', tone: 'text-sky-700' },
        { label: 'Query Speed', value: '320 ms', tone: 'text-emerald-700' },
      ],
      bars: [54, 61, 72, 79, 85, 91, 98],
      barColor: 'from-cyan-600 to-sky-400',
    },
  }[view];

  return (
    <div className="relative w-full max-w-[540px] mx-auto select-none py-4">
      <div
        aria-hidden="true"
        className="absolute inset-8 bg-sky-500/20 blur-3xl rounded-full pointer-events-none"
      />

      {/* Interactive Floating ERP Button */}
      <button
        type="button"
        onClick={() => setView('erp')}
        className={`hidden sm:flex absolute left-0 top-10 z-20 items-center gap-2.5 px-3.5 py-2.5 rounded-xl border backdrop-blur-md shadow-xl transition-all duration-150 ${
          view === 'erp'
            ? 'bg-sky-600/95 border-sky-300 scale-105'
            : 'bg-[#0A1E4D]/90 border-sky-400/35 hover:border-sky-300'
        }`}
      >
        <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center text-white">
          <BarChart3 className="w-4 h-4" />
        </div>
        <div className="text-left">
          <p className="text-xs font-bold text-white leading-tight">ERP Core</p>
          <p className="text-[11px] text-sky-200 tabular-nums">99.4% Sync</p>
        </div>
      </button>

      {/* Interactive Floating CRM Button */}
      <button
        type="button"
        onClick={() => setView('crm')}
        className={`hidden sm:flex absolute right-0 top-16 z-20 items-center gap-2.5 px-3.5 py-2.5 rounded-xl border backdrop-blur-md shadow-xl transition-all duration-150 ${
          view === 'crm'
            ? 'bg-indigo-600/95 border-indigo-300 scale-105'
            : 'bg-[#0A1E4D]/90 border-indigo-400/35 hover:border-indigo-300'
        }`}
      >
        <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center text-white">
          <Users className="w-4 h-4" />
        </div>
        <div className="text-left">
          <p className="text-xs font-bold text-white leading-tight">CRM Suite</p>
          <p className="text-[11px] text-indigo-200 tabular-nums">+34% Velocity</p>
        </div>
      </button>

      {/* Laptop Screen Frame */}
      <div className="relative z-10 mx-auto max-w-[440px]">
        <div className="rounded-t-2xl border-4 border-slate-700 bg-[#0B1736] p-3 shadow-2xl">
          <div className="rounded-lg bg-white p-4 text-slate-900">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 mb-3">
              <span className="text-xs font-bold text-slate-900">{views.title}</span>
              <span className="text-[11px] font-mono text-sky-700 tabular-nums">{views.tag}</span>
            </div>

            {/* Console View Switcher */}
            <div className="flex items-center gap-1 p-0.5 bg-slate-100 rounded-lg mb-3">
              {(
                [
                  { id: 'erp', label: 'ERP' },
                  { id: 'crm', label: 'CRM' },
                  { id: 'ai', label: 'AI & BI' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setView(tab.id)}
                  className={`flex-1 py-1 text-[11px] font-semibold rounded-md transition-colors ${
                    view === tab.id
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-2 mb-3">
              {views.kpis.map((kpi) => (
                <div key={kpi.label} className="rounded-lg bg-slate-50 border border-slate-100 p-2">
                  <p className="text-[10px] text-slate-500 truncate">{kpi.label}</p>
                  <p className={`text-sm font-bold tabular-nums ${kpi.tone}`}>{kpi.value}</p>
                </div>
              ))}
            </div>

            {/* Bar Chart */}
            <div className="flex items-end justify-between gap-2 h-24 px-2 pt-3 pb-1 rounded-lg bg-slate-50 border border-slate-100">
              {views.bars.map((h, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                  <div
                    className={`w-full rounded-t bg-gradient-to-t ${views.barColor} transition-all duration-200`}
                    style={{ height: `${h}%` }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* Laptop Base */}
        <div className="mx-auto h-3 w-[108%] -ml-[4%] rounded-b-xl bg-gradient-to-b from-slate-300 to-slate-500 shadow-lg" />
      </div>
    </div>
  );
};

export const ProductMiniPreview: React.FC<{ type: 'erp' | 'crm' }> = ({ type }) => {
  if (type === 'erp') {
    return (
      <div className="mt-5 rounded-xl bg-slate-50 border border-slate-200/80 p-3.5">
        <div className="flex items-center justify-between text-[11px] font-medium text-slate-500 mb-2.5">
          <span>Ledger & Supply Sync</span>
          <span className="font-mono text-blue-700 tabular-nums">99.4% Matched</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-md bg-white border border-slate-200/70 p-2">
            <span className="block text-[10px] text-slate-400">Payables</span>
            <span className="text-xs font-bold text-slate-900 tabular-nums">$142.8K</span>
          </div>
          <div className="rounded-md bg-white border border-slate-200/70 p-2">
            <span className="block text-[10px] text-slate-400">SKUs Active</span>
            <span className="text-xs font-bold text-slate-900 tabular-nums">8,410</span>
          </div>
          <div className="rounded-md bg-white border border-slate-200/70 p-2">
            <span className="block text-[10px] text-slate-400">Close Cycle</span>
            <span className="text-xs font-bold text-blue-700 tabular-nums">2.1 Days</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-5 rounded-xl bg-slate-50 border border-slate-200/80 p-3.5">
      <div className="flex items-center justify-between text-[11px] font-medium text-slate-500 mb-2.5">
        <span>Active Deal Velocity</span>
        <span className="font-mono text-indigo-700 tabular-nums">+34% QoQ</span>
      </div>
      <div className="space-y-1.5">
        {[
          { stage: 'Qualified Pipeline', width: '88%', val: '$1.9M' },
          { stage: 'Proposal & Legal', width: '64%', val: '$1.1M' },
          { stage: 'Closed Won', width: '48%', val: '$840K' },
        ].map((row) => (
          <div key={row.stage} className="flex items-center gap-2 text-[11px]">
            <span className="w-28 truncate text-slate-600">{row.stage}</span>
            <div className="flex-1 h-2 rounded-full bg-slate-200 overflow-hidden">
              <div className="h-full rounded-full bg-indigo-600" style={{ width: row.width }} />
            </div>
            <span className="w-12 text-right font-mono font-medium text-slate-800 tabular-nums">
              {row.val}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export const ArchitecturalHQVisual: React.FC = () => {
  return (
    <div className="relative w-full h-full min-h-[260px] rounded-2xl overflow-hidden bg-gradient-to-br from-[#071A42] via-[#0B2A66] to-[#040C22] border border-sky-400/25 p-6 flex flex-col justify-between">
      <svg
        viewBox="0 0 420 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full object-cover opacity-90"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="glassWall" x1="60" y1="30" x2="360" y2="250" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1E40AF" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#082F49" stopOpacity="0.9" />
          </linearGradient>
        </defs>
        {/* Architectural grid lines */}
        <polygon points="40,250 180,45 400,75 400,250" fill="url(#glassWall)" stroke="#38BDF8" strokeOpacity="0.5" strokeWidth="1.5" />
        <line x1="180" y1="45" x2="180" y2="250" stroke="#38BDF8" strokeOpacity="0.65" strokeWidth="2" />
        <line x1="110" y1="147" x2="400" y2="162" stroke="#7DD3FC" strokeOpacity="0.25" strokeWidth="1" />
        <line x1="75" y1="198" x2="400" y2="208" stroke="#7DD3FC" strokeOpacity="0.25" strokeWidth="1" />
        <line x1="255" y1="56" x2="255" y2="250" stroke="#7DD3FC" strokeOpacity="0.2" strokeWidth="1" />
        <line x1="330" y1="66" x2="330" y2="250" stroke="#7DD3FC" strokeOpacity="0.2" strokeWidth="1" />
      </svg>

      <div className="relative z-10 flex items-center justify-between">
        <span className="text-xs font-medium tracking-wide text-sky-300">
          Global Engineering Campus
        </span>
        <span className="text-xs font-mono text-slate-300 tabular-nums">EST. 2008</span>
      </div>

      <div className="relative z-10 flex items-end justify-between mt-16">
        <div>
          <p className="font-display text-lg font-bold text-white">ZenZeta Tower</p>
          <p className="text-xs text-slate-300">Hyderabad · Singapore · London · San Francisco</p>
        </div>
        <div className="p-2.5 rounded-xl bg-[#040C22]/85 border border-sky-400/30 backdrop-blur-sm">
          <BrandMark className="h-9 w-auto" />
        </div>
      </div>
    </div>
  );
};

export const IndustryMosaicVisual: React.FC = () => {
  const tiles = [
    { name: 'Manufacturing', icon: Factory, bg: 'from-blue-900/90 to-slate-900' },
    { name: 'Healthcare', icon: HeartPulse, bg: 'from-sky-900/90 to-slate-900' },
    { name: 'Finance', icon: Landmark, bg: 'from-indigo-900/90 to-slate-900' },
    { name: 'Retail', icon: ShoppingCart, bg: 'from-cyan-900/90 to-slate-900' },
    { name: 'Education', icon: GraduationCap, bg: 'from-blue-950/90 to-slate-900' },
    { name: 'Logistics', icon: Truck, bg: 'from-sky-950/90 to-slate-900' },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-lg mx-auto">
      {tiles.map((tile) => {
        const Icon = tile.icon;
        return (
          <div
            key={tile.name}
            className={`group rounded-xl bg-gradient-to-br ${tile.bg} border border-sky-400/25 p-4 flex flex-col justify-between aspect-[4/3] shadow-lg`}
          >
            <div className="w-9 h-9 rounded-lg bg-sky-500/15 border border-sky-400/30 flex items-center justify-center text-sky-300">
              <Icon className="w-5 h-5" />
            </div>
            <p className="text-xs font-semibold text-white tracking-wide mt-3">{tile.name}</p>
          </div>
        );
      })}
    </div>
  );
};

export const WorldMapDotsVisual: React.FC = () => {
  const dots: [number, number][] = [
    [45, 58], [55, 52], [65, 62], [75, 54], [85, 68], [60, 75], [70, 82],
    [95, 112], [105, 125], [112, 140], [102, 152],
    [168, 48], [180, 44], [192, 52], [176, 62], [188, 66],
    [174, 88], [186, 98], [194, 114], [182, 128],
    [232, 56], [248, 52], [262, 62], [274, 58], [286, 68], [244, 76], [258, 82], [272, 86],
    [292, 126], [306, 132], [316, 142],
  ];

  return (
    <svg
      viewBox="0 0 360 175"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto mt-4"
      aria-hidden="true"
    >
      {/* Subtle latitude curves */}
      <line x1="15" y1="60" x2="345" y2="60" stroke="#1E3A8A" strokeOpacity="0.45" strokeDasharray="3 4" />
      <line x1="15" y1="105" x2="345" y2="105" stroke="#1E3A8A" strokeOpacity="0.45" strokeDasharray="3 4" />

      {/* Connection arcs */}
      <path d="M75 54 Q130 22 180 44" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="1.2" />
      <path d="M180 44 Q225 28 262 62" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="1.2" />
      <path d="M262 62 Q295 92 306 132" stroke="#38BDF8" strokeOpacity="0.4" strokeWidth="1.2" />

      {/* Global presence dots */}
      {dots.map(([cx, cy], idx) => (
        <g key={idx}>
          <circle cx={cx} cy={cy} r="4.5" fill="#0EA5E9" fillOpacity="0.18" />
          <circle cx={cx} cy={cy} r="2.2" fill="#38BDF8" />
        </g>
      ))}
    </svg>
  );
};
