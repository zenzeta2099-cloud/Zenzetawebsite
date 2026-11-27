import React from 'react';
import { Linkedin, Globe, Mail, Phone } from 'lucide-react';
import { PageId } from '../types';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNav = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#03091B] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 pb-8 border-b border-white/10">
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => handleNav('home')}
              className="flex items-center gap-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
            >
              <BrandMark className="h-8 w-auto" />
              <span className="font-display text-lg font-bold tracking-wider text-white">
                ZEN ZETA
              </span>
            </button>
            <p className="text-xs text-slate-400 tracking-wide">
              Innovate · Automate · Accelerate
            </p>
          </div>

          <nav className="flex flex-wrap items-center gap-x-8 gap-y-3 text-sm" aria-label="Footer Navigation">
            <button
              type="button"
              onClick={() => handleNav('home')}
              className="text-slate-300 hover:text-sky-400 transition-colors whitespace-nowrap"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigate('home');
                setTimeout(() => {
                  document.getElementById('about-zenzeta')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              className="text-slate-300 hover:text-sky-400 transition-colors whitespace-nowrap"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => handleNav('products')}
              className="text-slate-300 hover:text-sky-400 transition-colors whitespace-nowrap"
            >
              Products
            </button>
            <button
              type="button"
              onClick={() => handleNav('services')}
              className="text-slate-300 hover:text-sky-400 transition-colors whitespace-nowrap"
            >
              Services
            </button>
            <button
              type="button"
              onClick={() => handleNav('contact')}
              className="text-slate-300 hover:text-sky-400 transition-colors whitespace-nowrap"
            >
              Contact Us
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigate('contact');
                setTimeout(() => {
                  document.getElementById('faq-center')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              className="text-slate-300 hover:text-sky-400 transition-colors whitespace-nowrap"
            >
              FAQs
            </button>
            <button
              type="button"
              onClick={() => handleNav('privacy')}
              className="text-slate-300 hover:text-sky-400 transition-colors whitespace-nowrap"
            >
              Privacy Policy
            </button>
          </nav>

          <div className="flex flex-wrap items-center gap-5 text-xs text-slate-400">
            <a
              href="mailto:contact@zenzeta.in"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-sky-400" />
              <span>contact@zenzeta.in</span>
            </a>
            <a
              href="tel:+919281866991"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-sky-400" />
              <span>+91 9281866991</span>
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Zen Zeta Technology Limited. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => handleNav('privacy')}
              className="text-slate-400 hover:text-sky-400 transition-colors whitespace-nowrap"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => handleNav('contact')}
              aria-label="Global Website Enquiry"
              className="text-slate-400 hover:text-sky-400 transition-colors inline-flex items-center gap-1.5"
            >
              <Globe className="w-4 h-4" />
              <span>www.zenzeta.in</span>
            </button>
            <button
              type="button"
              onClick={() => handleNav('contact')}
              aria-label="Connect with ZenZeta Leadership"
              className="text-slate-400 hover:text-sky-400 transition-colors inline-flex items-center gap-1.5"
            >
              <Linkedin className="w-4 h-4" />
              <span>Enterprise Network</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
