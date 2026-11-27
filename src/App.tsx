/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { DemoModal } from './components/DemoModal';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ChatbotWidget } from './components/ChatbotWidget';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { ServicesPage } from './pages/ServicesPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { AdditionalSolution, PageId, ProductItem } from './types';

const VALID_PAGES: PageId[] = ['home', 'products', 'services', 'contact', 'privacy'];

function getPageFromHash(): PageId {
  const raw = window.location.hash.replace('#', '').toLowerCase();
  if (raw === 'about' || raw === 'about-zenzeta') return 'home';
  return VALID_PAGES.includes(raw as PageId) ? (raw as PageId) : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(getPageFromHash);
  const [demoOpen, setDemoOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [selectedAdditional, setSelectedAdditional] = useState<AdditionalSolution | null>(null);
  const [contactTopic, setContactTopic] = useState<string | undefined>(undefined);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatExternalPrompt, setChatExternalPrompt] = useState<string | undefined>(undefined);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getPageFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (page: PageId, prefillTopic?: string) => {
    if (prefillTopic) {
      setContactTopic(prefillTopic);
    } else if (page !== 'contact') {
      setContactTopic(undefined);
    }
    setActivePage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRequestDemo = (topic?: string) => {
    navigate('contact', topic || 'ZenZeta Platform Demo');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FC] text-slate-900">
      <Navbar activePage={activePage} onNavigate={(page) => navigate(page)} />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            onNavigate={(page) => navigate(page)}
            onOpenDemo={() => setDemoOpen(true)}
            onSelectProduct={(product) => setSelectedProduct(product)}
          />
        )}

        {activePage === 'products' && (
          <ProductsPage
            onSelectProduct={(product) => setSelectedProduct(product)}
            onSelectAdditional={(sol) => setSelectedAdditional(sol)}
            onNavigate={navigate}
          />
        )}

        {activePage === 'services' && (
          <ServicesPage onNavigate={navigate} />
        )}

        {activePage === 'contact' && (
          <ContactPage
            initialTopic={contactTopic}
            onNavigate={navigate}
          />
        )}

        {activePage === 'privacy' && (
          <PrivacyPolicyPage onNavigate={(page) => navigate(page)} />
        )}
      </main>

      <Footer onNavigate={(page) => navigate(page)} />

      <DemoModal
        open={demoOpen}
        onClose={() => setDemoOpen(false)}
        onRequestLiveDemo={(productName) => handleRequestDemo(productName)}
      />

      <ProductDetailModal
        product={selectedProduct}
        additionalSolution={selectedAdditional}
        onClose={() => {
          setSelectedProduct(null);
          setSelectedAdditional(null);
        }}
        onRequestDemo={(productName) => handleRequestDemo(productName)}
      />

      <ChatbotWidget
        isOpen={chatOpen}
        onToggle={setChatOpen}
        externalPrompt={chatExternalPrompt}
        onClearExternalPrompt={() => setChatExternalPrompt(undefined)}
        onNavigate={navigate}
      />
    </div>
  );
}
