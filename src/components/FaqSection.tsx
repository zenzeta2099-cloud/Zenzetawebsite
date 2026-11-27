import React, { useMemo, useState } from 'react';
import { ChevronDown, Search, MessageSquare, ArrowRight } from 'lucide-react';
import { FAQ_ITEMS } from '../data/faqData';
import { FaqCategory, PageId } from '../types';

interface FaqSectionProps {
  onNavigate: (page: PageId, topic?: string) => void;
  onOpenChatWithQuestion: (question: string) => void;
}

const CATEGORY_TABS: { id: FaqCategory; label: string }[] = [
  { id: 'all', label: 'All FAQs' },
  { id: 'products', label: 'Products' },
  { id: 'services', label: 'Services' },
  { id: 'onboarding', label: 'Onboarding' },
  { id: 'security', label: 'Security & Support' },
];

const CATEGORY_LABELS: Record<Exclude<FaqCategory, 'all'>, string> = {
  products: 'Products & Platform',
  services: 'Services & Automation',
  onboarding: 'Onboarding & Hosting',
  security: 'Security & Support',
};

export const FaqSection: React.FC<FaqSectionProps> = ({
  onNavigate,
  onOpenChatWithQuestion,
}) => {
  const [category, setCategory] = useState<FaqCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const matchesCat = category === 'all' || item.category === category;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.keywords.some((k) => k.includes(q))
      );
    });
  }, [category, searchQuery]);

  return (
    <section id="faq-center" className="py-14 lg:py-18 bg-white border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-sky-600">
              Instant Answers · Knowledge Base
            </p>
            <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Get immediate automated answers on ZenZeta products, industry automation, onboarding
              timelines, security compliance, and support SLAs.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search FAQs..."
                aria-label="Search frequently asked questions"
                className="w-full sm:w-64 rounded-lg border border-slate-300 bg-[#F4F7FC] pl-9 pr-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white"
              />
            </div>

            <button
              type="button"
              onClick={() => onOpenChatWithQuestion(searchQuery.trim())}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#040C22] hover:bg-slate-800 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <MessageSquare className="w-4 h-4 text-sky-400" />
              <span>Ask Chatbot</span>
            </button>
          </div>
        </div>

        {/* Category Segmented Filter */}
        <div
          className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl w-fit mb-6"
          role="tablist"
          aria-label="Filter FAQs by category"
        >
          {CATEGORY_TABS.map((tab) => {
            const active = category === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(tab.id)}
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

        {/* FAQ List */}
        {filteredFaqs.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-[#F4F7FC] p-8 text-center space-y-3">
            <p className="text-sm font-medium text-slate-700">
              No matching FAQs found for &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => onOpenChatWithQuestion(searchQuery)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Ask ZenZeta Assistant Instead</span>
            </button>
          </div>
        ) : (
          <div className="divide-y divide-slate-200 border border-slate-200/90 rounded-2xl overflow-hidden bg-white">
            {filteredFaqs.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className="transition-colors">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? '' : item.id)}
                    className="w-full px-6 py-4.5 text-left flex items-center justify-between gap-4 hover:bg-slate-50/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-500"
                  >
                    <div className="space-y-0.5">
                      <span className="text-xs font-medium text-sky-700">
                        {CATEGORY_LABELS[item.category]}
                      </span>
                      <h3 className="font-display text-sm sm:text-base font-bold text-slate-900">
                        {item.question}
                      </h3>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-sky-600' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 bg-slate-50/60 border-t border-slate-100 space-y-3">
                      <p className="text-sm text-slate-700 leading-relaxed max-w-4xl">
                        {item.answer}
                      </p>
                      <div className="flex flex-wrap items-center gap-4 pt-1">
                        <button
                          type="button"
                          onClick={() => onOpenChatWithQuestion(item.question)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-800 transition-colors"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>Ask follow-up in Chatbot</span>
                        </button>

                        {item.actionPage && item.actionLabel && (
                          <button
                            type="button"
                            onClick={() => onNavigate(item.actionPage!)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 hover:text-slate-900 transition-colors"
                          >
                            <span>{item.actionLabel}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
