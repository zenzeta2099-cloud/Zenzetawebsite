import React, { useEffect, useRef, useState } from 'react';
import {
  MessageSquare,
  X,
  Send,
  ArrowRight,
  FileCheck2,
  HelpCircle,
  Loader2,
  CheckCircle2,
  RotateCcw,
  Copy,
  Check,
} from 'lucide-react';
import { FAQ_ITEMS, findMatchingFaq } from '../data/faqData';
import { ChatMessage, PageId } from '../types';
import { BrandMark } from './BrandMark';

interface ChatbotWidgetProps {
  isOpen: boolean;
  onToggle: (open: boolean) => void;
  externalPrompt?: string;
  onClearExternalPrompt: () => void;
  onNavigate: (page: PageId, topic?: string) => void;
}

type WidgetTab = 'chat' | 'service-request';

const QUICK_FAQS = [
  'What core software products does ZenZeta Technology offer?',
  'How long does a typical ZenZeta ERP or CRM implementation take?',
  'What customer support hours and SLA response times are provided?',
  'How does ZenZeta protect enterprise data and ensure compliance?',
];

const SERVICE_TYPES = [
  'ERP Implementation & Setup',
  'CRM & Sales Automation',
  'Custom Software & API Integration',
  'AI & Predictive Analytics',
  '24/7 Technical Support Issue',
  'Live Product Demo Request',
];

function nowTime(): string {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export const ChatbotWidget: React.FC<ChatbotWidgetProps> = ({
  isOpen,
  onToggle,
  externalPrompt,
  onClearExternalPrompt,
  onNavigate,
}) => {
  const [activeTab, setActiveTab] = useState<WidgetTab>('chat');
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: 'Welcome to ZenZeta Support. Ask a question for instant FAQ answers, inquire about ERP/CRM/industry services, or submit a service request directly.',
      source: 'faq',
      timestamp: nowTime(),
    },
  ]);

  // Inline Service Request form state
  const [srName, setSrName] = useState('');
  const [srEmail, setSrEmail] = useState('');
  const [srType, setSrType] = useState(SERVICE_TYPES[0]);
  const [srDetails, setSrDetails] = useState('');
  const [srError, setSrError] = useState<string | null>(null);
  const [srSubmitting, setSrSubmitting] = useState(false);
  const [srTicket, setSrTicket] = useState<{ ticketId: string; serviceType: string } | null>(null);
  const [copiedTicket, setCopiedTicket] = useState(false);

  const listEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onToggle(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onToggle]);

  useEffect(() => {
    if (isOpen) {
      listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, activeTab]);

  useEffect(() => {
    if (isOpen && externalPrompt && externalPrompt.trim()) {
      setActiveTab('chat');
      const promptText = externalPrompt.trim();
      onClearExternalPrompt();
      void sendUserQuery(promptText);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, externalPrompt]);

  const sendUserQuery = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
      timestamp: nowTime(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');

    // 1. Check automated FAQ knowledge base first for instant responses
    const faqMatch = findMatchingFaq(trimmed);
    if (faqMatch) {
      const botFaqMsg: ChatMessage = {
        id: `b-${Date.now() + 1}`,
        sender: 'bot',
        text: faqMatch.answer,
        source: 'faq',
        actionCta:
          faqMatch.actionLabel && faqMatch.actionPage
            ? { label: faqMatch.actionLabel, page: faqMatch.actionPage }
            : { label: 'Raise a Service Request', openTicket: true },
        timestamp: nowTime(),
      };
      setMessages((prev) => [...prev, botFaqMsg]);
      return;
    }

    // 2. Otherwise query server-side Gemini assistant (/api/chat)
    setIsLoading(true);
    try {
      const historyPayload = messages
        .filter((m) => m.id !== 'welcome' && m.source !== 'error')
        .slice(-8)
        .map((m) => ({
          role: m.sender === 'user' ? ('user' as const) : ('model' as const),
          text: m.text,
        }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: historyPayload,
        }),
      });

      const data = (await res.json()) as { reply?: string; error?: string };

      if (!res.ok || !data.reply) {
        setMessages((prev) => [
          ...prev,
          {
            id: `e-${Date.now()}`,
            sender: 'bot',
            text:
              data.error ||
              'Unable to reach the AI assistant right now. You can select an instant FAQ below or submit a Service Request.',
            source: 'error',
            actionCta: { label: 'Submit Service Request', openTicket: true },
            timestamp: nowTime(),
          },
        ]);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          sender: 'bot',
          text: data.reply!,
          source: 'ai',
          actionCta: { label: 'Raise Service Request', openTicket: true },
          timestamp: nowTime(),
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          sender: 'bot',
          text: 'Network error contacting the assistant. Please submit a Service Request or check our instant FAQs.',
          source: 'error',
          actionCta: { label: 'Submit Service Request', openTicket: true },
          timestamp: nowTime(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        sender: 'bot',
        text: 'Welcome to ZenZeta Support. Ask a question for instant FAQ answers, inquire about ERP/CRM/industry services, or submit a service request directly.',
        source: 'faq',
        timestamp: nowTime(),
      },
    ]);
    setInput('');
  };

  const handleCopyTicket = async () => {
    if (!srTicket) return;
    try {
      await navigator.clipboard.writeText(srTicket.ticketId);
      setCopiedTicket(true);
      setTimeout(() => setCopiedTicket(false), 2000);
    } catch {
      setCopiedTicket(false);
    }
  };

  const handleSubmitServiceRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setSrError(null);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!srName.trim()) {
      setSrError('Please enter your name.');
      return;
    }
    if (!emailRegex.test(srEmail.trim())) {
      setSrError('Please enter a valid work email address.');
      return;
    }
    if (srDetails.trim().length < 8) {
      setSrError('Please include a brief description (at least 8 characters).');
      return;
    }

    setSrSubmitting(true);
    try {
      const res = await fetch('/api/service-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: srName,
          email: srEmail,
          serviceType: srType,
          details: srDetails,
        }),
      });

      const data = (await res.json()) as {
        ticketId?: string;
        serviceType?: string;
        error?: string;
      };

      if (!res.ok || !data.ticketId) {
        setSrError(data.error || 'Could not submit service request. Please check your details.');
        return;
      }

      setSrTicket({ ticketId: data.ticketId, serviceType: data.serviceType || srType });
      setCopiedTicket(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `sr-${Date.now()}`,
          sender: 'bot',
          text: `Service Request logged (${data.ticketId}) for ${srType}. Our team will follow up at ${srEmail}.`,
          source: 'service',
          timestamp: nowTime(),
        },
      ]);
      setSrDetails('');
    } catch {
      setSrError('Network error submitting request. Please try again or email contact@zenzeta.in.');
    } finally {
      setSrSubmitting(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50">
      {/* Collapsed Launcher Button */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => onToggle(true)}
          aria-label="Open ZenZeta Support Chatbot and FAQs"
          className="group flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#040C22] hover:bg-[#0A225A] text-white border border-sky-400/40 shadow-xl shadow-slate-950/30 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
        >
          <MessageSquare className="w-5 h-5 text-sky-400" />
          <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap">
            Support & FAQs
          </span>
        </button>
      )}

      {/* Expanded Chat Panel */}
      {isOpen && (
        <div
          className="w-[calc(100vw-2rem)] sm:w-[400px] h-[540px] max-h-[82vh] rounded-2xl bg-white border border-slate-200 shadow-2xl flex flex-col overflow-hidden"
          role="dialog"
          aria-label="ZenZeta Support Chatbot"
        >
          {/* Header */}
          <div className="bg-[#040C22] text-white px-4 py-3.5 flex items-center justify-between border-b border-white/10 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <BrandMark className="h-6 w-auto shrink-0" />
              <div className="min-w-0">
                <h2 className="font-display text-sm font-bold truncate">
                  ZenZeta Service Assistant
                </h2>
                <p className="text-[11px] text-sky-300 truncate">
                  Instant FAQs · Service Requests
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              {activeTab === 'chat' && messages.length > 1 && (
                <button
                  type="button"
                  onClick={handleResetChat}
                  aria-label="Reset conversation"
                  title="New conversation"
                  className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => onToggle(false)}
                aria-label="Close chatbot"
                className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Mode Tabs */}
          <div className="grid grid-cols-2 gap-1 p-1.5 bg-slate-100 border-b border-slate-200 shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('chat')}
              className={`inline-flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'chat'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5 text-sky-600" />
              <span>Chat & FAQs</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('service-request')}
              className={`inline-flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'service-request'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FileCheck2 className="w-3.5 h-3.5 text-sky-600" />
              <span>Service Request</span>
            </button>
          </div>

          {activeTab === 'chat' ? (
            <>
              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-[#F4F7FC]">
                {messages.map((msg) => {
                  const isUser = msg.sender === 'user';
                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                    >
                      <div
                        className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed ${
                          isUser
                            ? 'bg-sky-600 text-white rounded-br-sm'
                            : msg.source === 'error'
                              ? 'bg-amber-50 border border-amber-200 text-slate-800 rounded-bl-sm'
                              : 'bg-white border border-slate-200/90 text-slate-800 rounded-bl-sm shadow-xs'
                        }`}
                      >
                        {!isUser && msg.source && msg.source !== 'error' && (
                          <p className="text-[10px] font-semibold text-sky-700 mb-1">
                            {msg.source === 'faq'
                              ? 'Automated FAQ Response'
                              : msg.source === 'service'
                                ? 'Service Desk Confirmation'
                                : 'ZenZeta Assistant'}
                          </p>
                        )}
                        <p className="whitespace-pre-line">{msg.text}</p>

                        {msg.actionCta && (
                          <button
                            type="button"
                            onClick={() => {
                              if (msg.actionCta?.openTicket) {
                                setActiveTab('service-request');
                              } else if (msg.actionCta?.page) {
                                onNavigate(msg.actionCta.page);
                                onToggle(false);
                              }
                            }}
                            className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-sky-600 hover:text-sky-700 transition-colors"
                          >
                            <span>{msg.actionCta.label}</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                      <span className="text-[10px] text-slate-400 mt-1 px-1 tabular-nums">
                        {msg.timestamp}
                      </span>
                    </div>
                  );
                })}

                {isLoading && (
                  <div className="flex items-start">
                    <div className="bg-white border border-slate-200 rounded-2xl rounded-bl-sm px-3.5 py-2.5 text-xs text-slate-500 inline-flex items-center gap-2">
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-sky-600" />
                      <span>Preparing response...</span>
                    </div>
                  </div>
                )}

                {/* Quick Automated FAQ Prompts */}
                <div className="pt-2 space-y-1.5">
                  <p className="text-[11px] font-semibold text-slate-500">
                    Instant FAQ Topics
                  </p>
                  <div className="flex flex-col gap-1.5">
                    {QUICK_FAQS.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => void sendUserQuery(q)}
                        className="text-left text-xs px-3 py-2 rounded-lg bg-white border border-slate-200 hover:border-sky-400 text-slate-700 hover:text-sky-700 transition-colors"
                      >
                        {q}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => {
                        onNavigate('contact');
                        onToggle(false);
                        setTimeout(() => {
                          document.getElementById('faq-center')?.scrollIntoView({ behavior: 'smooth' });
                        }, 120);
                      }}
                      className="text-left text-xs font-semibold text-sky-700 hover:text-sky-800 px-1 py-1 inline-flex items-center gap-1"
                    >
                      <span>View all {FAQ_ITEMS.length} FAQs</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                <div ref={listEndRef} />
              </div>

              {/* Input Bar */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  void sendUserQuery(input);
                }}
                className="p-3 bg-white border-t border-slate-200 flex items-center gap-2 shrink-0"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about services, ERP, pricing..."
                  aria-label="Ask ZenZeta Assistant"
                  className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
                <button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  aria-label="Send message"
                  className="w-9 h-9 rounded-lg bg-sky-600 hover:bg-sky-500 disabled:bg-slate-300 text-white inline-flex items-center justify-center transition-colors shrink-0"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </>
          ) : (
            /* Inline Service Request Form */
            <div className="flex-1 overflow-y-auto p-4 bg-[#F4F7FC]">
              {srTicket ? (
                <div className="bg-white rounded-xl border border-slate-200 p-5 text-center space-y-3 mt-4">
                  <div className="w-10 h-10 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 mx-auto">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-base font-bold text-slate-900">
                    Service Request Created
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Your request for <span className="font-semibold text-slate-900">{srTicket.serviceType}</span> has been assigned to our engineering desk.
                  </p>
                  <div className="rounded-lg bg-slate-50 border border-slate-200 px-3 py-2 text-xs font-mono font-bold text-slate-900 tabular-nums flex items-center justify-between gap-2">
                    <span>{srTicket.ticketId}</span>
                    <button
                      type="button"
                      onClick={() => void handleCopyTicket()}
                      className="inline-flex items-center gap-1 font-sans font-semibold text-[11px] px-2 py-0.5 rounded bg-white border border-slate-200 hover:border-sky-400 text-slate-700"
                    >
                      {copiedTicket ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-600" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <div className="pt-2 flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => setSrTicket(null)}
                      className="w-full py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold transition-colors"
                    >
                      Submit Another Request
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('chat')}
                      className="w-full py-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors"
                    >
                      Return to Chat
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmitServiceRequest} className="space-y-3 bg-white rounded-xl border border-slate-200 p-4">
                  <div>
                    <h3 className="font-display text-sm font-bold text-slate-900">
                      Log a Service Request
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Direct routing to ZenZeta solution & support engineers.
                    </p>
                  </div>

                  <div>
                    <label htmlFor="sr-name" className="block text-[11px] font-semibold text-slate-700 mb-1">
                      Your Name *
                    </label>
                    <input
                      id="sr-name"
                      type="text"
                      value={srName}
                      onChange={(e) => {
                        setSrName(e.target.value);
                        if (srError) setSrError(null);
                      }}
                      placeholder="Full name"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                  </div>

                  <div>
                    <label htmlFor="sr-email" className="block text-[11px] font-semibold text-slate-700 mb-1">
                      Work Email *
                    </label>
                    <input
                      id="sr-email"
                      type="email"
                      value={srEmail}
                      onChange={(e) => {
                        setSrEmail(e.target.value);
                        if (srError) setSrError(null);
                      }}
                      placeholder="name@company.com"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                  </div>

                  <div>
                    <label htmlFor="sr-type" className="block text-[11px] font-semibold text-slate-700 mb-1">
                      Service Type
                    </label>
                    <select
                      id="sr-type"
                      value={srType}
                      onChange={(e) => setSrType(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                    >
                      {SERVICE_TYPES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="sr-details" className="block text-[11px] font-semibold text-slate-700 mb-1">
                      Request Details *
                    </label>
                    <textarea
                      id="sr-details"
                      rows={3}
                      value={srDetails}
                      onChange={(e) => {
                        setSrDetails(e.target.value);
                        if (srError) setSrError(null);
                      }}
                      placeholder="Describe your service need, product module, or support query..."
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                  </div>

                  {srError && <p className="text-xs text-red-600">{srError}</p>}

                  <button
                    type="submit"
                    disabled={srSubmitting}
                    className="w-full py-2.5 rounded-lg bg-sky-600 hover:bg-sky-500 disabled:bg-slate-300 text-white text-xs font-semibold transition-colors inline-flex items-center justify-center gap-1.5"
                  >
                    {srSubmitting ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <span>Submit Service Request</span>
                    )}
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
