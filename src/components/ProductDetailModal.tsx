import React, { useEffect } from 'react';
import { X, CheckCircle2, ArrowRight } from 'lucide-react';
import { AdditionalSolution, ProductItem } from '../types';

interface ProductDetailModalProps {
  product: ProductItem | null;
  additionalSolution: AdditionalSolution | null;
  onClose: () => void;
  onRequestDemo: (productName: string) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  additionalSolution,
  onClose,
  onRequestDemo,
}) => {
  const isOpen = Boolean(product || additionalSolution);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const title = product ? product.name : additionalSolution!.name;
  const subtitle = product ? product.fullName : additionalSolution!.deployment;
  const overview = product ? product.overview : additionalSolution!.summary;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] flex flex-col rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 bg-[#040C22] text-white flex items-start justify-between gap-4 border-b border-white/10 shrink-0">
          <div>
            <p className="text-xs font-medium text-sky-400">{subtitle}</p>
            <h2 id="product-modal-title" className="font-display text-xl font-bold mt-0.5">
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="w-9 h-9 rounded-lg inline-flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6 overflow-y-auto">
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{overview}</p>

          {product && (
            <>
              <div className="grid grid-cols-2 gap-3">
                {product.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl bg-slate-50 border border-slate-200/80 p-4"
                  >
                    <p className="text-xs text-slate-500">{m.label}</p>
                    <p className="mt-1 font-display text-xl font-bold text-slate-900 tabular-nums">
                      {m.value}
                    </p>
                  </div>
                ))}
              </div>

              <div>
                <h3 className="font-display text-sm font-semibold text-slate-900 mb-3">
                  Core Functional Modules
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {product.modules.map((mod) => (
                    <li key={mod} className="flex items-start gap-2 text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                      <span>{mod}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}

          {additionalSolution && (
            <div>
              <h3 className="font-display text-sm font-semibold text-slate-900 mb-3">
                Key Capabilities
              </h3>
              <ul className="space-y-2.5">
                {additionalSolution.capabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-2 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-end gap-3 pt-4 border-t border-slate-100">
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
                onRequestDemo(title);
              }}
              className="inline-flex items-center justify-center gap-1.5 px-5 py-2 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-500 rounded-lg transition-colors whitespace-nowrap"
            >
              <span>Request {title} Demo</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
