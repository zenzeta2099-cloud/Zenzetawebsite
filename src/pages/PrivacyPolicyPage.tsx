import React, { useState } from 'react';
import { ArrowLeft, Mail, Phone, Globe, MapPin, ShieldCheck, ChevronDown } from 'lucide-react';
import { PageId } from '../types';

interface PrivacyPolicyPageProps {
  onNavigate: (page: PageId) => void;
}

const SECTIONS = [
  { id: 'section-1', label: '1. Introduction' },
  { id: 'section-2', label: '2. Information We Collect' },
  { id: 'section-3', label: '3. How We Use Your Information' },
  { id: 'section-4', label: '4. Legal Basis for Processing' },
  { id: 'section-5', label: '5. Cookies and Tracking' },
  { id: 'section-6', label: '6. Sharing & Disclosure' },
  { id: 'section-7', label: '7. Data Storage & Retention' },
  { id: 'section-8', label: '8. Data Security' },
  { id: 'section-9', label: '9. International Transfers' },
  { id: 'section-10', label: '10. Your Privacy Rights' },
  { id: 'section-11', label: "11. Children's Privacy" },
  { id: 'section-12', label: '12. Third-Party Websites' },
  { id: 'section-13', label: '13. Email & Marketing' },
  { id: 'section-14', label: '14. Data Breach Incidents' },
  { id: 'section-15', label: '15. Changes to Policy' },
  { id: 'section-16', label: '16. Contact & Grievance' },
  { id: 'section-17', label: '17. Governing Law' },
];

export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({ onNavigate }) => {
  const [tocOpen, setTocOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setTocOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      {/* Header Banner */}
      <section className="bg-gradient-to-br from-[#03091E] via-[#071D49] to-[#0A2E6E] text-white py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300 hover:text-white transition-colors mb-5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </button>

          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold tracking-wide text-sky-300">
              PRIVACY POLICY
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-balance">
              ZenZeta – Technology Solutions
            </h1>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-slate-300 pt-1 tabular-nums">
              <span>Effective Date: 26 Nov 2020</span>
              <span aria-hidden="true">·</span>
              <span>Last Updated: 27 Nov 2026</span>
              <span aria-hidden="true">·</span>
              <span>Website: www.zenzeta.in</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Policy Document */}
      <section className="py-12 lg:py-16 bg-[#F4F7FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Sticky Table of Contents (Collapsible on Mobile/Tablet) */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-sm">
              <button
                type="button"
                onClick={() => setTocOpen((prev) => !prev)}
                aria-expanded={tocOpen}
                className="w-full flex items-center justify-between gap-2 lg:cursor-default lg:pb-3 lg:mb-3 lg:border-b lg:border-slate-100"
              >
                <span className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-sky-600" />
                  <span className="font-display text-sm font-bold text-slate-900">
                    Policy Sections (17)
                  </span>
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-500 lg:hidden transition-transform duration-150 ${
                    tocOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <nav
                className={`${
                  tocOpen ? 'grid mt-3 pt-3 border-t border-slate-100' : 'hidden'
                } lg:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1`}
                aria-label="Privacy policy sections"
              >
                {SECTIONS.map((sec) => (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => scrollToSection(sec.id)}
                    className="text-left px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 hover:text-sky-700 hover:bg-sky-50 transition-colors truncate"
                  >
                    {sec.label}
                  </button>
                ))}
              </nav>
            </aside>

            {/* Full Privacy Policy Prose */}
            <article className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-10 shadow-sm space-y-10 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
              {/* 1. Introduction */}
              <section id="section-1" className="scroll-mt-24 space-y-3">
                <h2 className="font-display text-xl font-bold text-slate-900">
                  1. Introduction
                </h2>
                <p>Welcome to ZenZeta.</p>
                <p>
                  ZenZeta is committed to respecting your privacy and protecting the personal
                  information you share with us through our website, digital platforms, products
                  and services.
                </p>
                <p>
                  This Privacy Policy explains how we collect, use, store, process, disclose and
                  protect personal information when you visit our website, contact our team, request
                  product demonstrations, submit enquiries or use our technology services.
                </p>
                <p>Our services may include:</p>
                <ul className="list-disc pl-5 space-y-1.5 text-slate-700">
                  <li>Enterprise Resource Planning (ERP).</li>
                  <li>Customer Relationship Management (CRM).</li>
                  <li>Human Resource Management (HRM).</li>
                  <li>Business Intelligence and Analytics.</li>
                  <li>Artificial Intelligence and Automation.</li>
                  <li>Cloud Computing Solutions.</li>
                  <li>Project Management Software.</li>
                  <li>Custom Software Development.</li>
                  <li>Mobile and Web Applications.</li>
                  <li>Other enterprise technology solutions.</li>
                </ul>
                <p>
                  By using our website or submitting information through our forms, you acknowledge
                  that you have read this Privacy Policy.
                </p>
              </section>

              {/* 2. Information We Collect */}
              <section id="section-2" className="scroll-mt-24 space-y-4 pt-6 border-t border-slate-100">
                <h2 className="font-display text-xl font-bold text-slate-900">
                  2. Information We Collect
                </h2>
                <p>
                  We may collect the following categories of information, depending on how you
                  interact with our website and services.
                </p>

                <div className="space-y-2">
                  <h3 className="font-display text-base font-semibold text-slate-900">
                    A. Personal Identification Information
                  </h3>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Full name.</li>
                    <li>Business email address.</li>
                    <li>Contact number.</li>
                    <li>Company name.</li>
                    <li>Job title or designation.</li>
                    <li>Business address, where provided.</li>
                  </ul>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display text-base font-semibold text-slate-900">
                    B. Business Enquiry Information
                  </h3>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Product or service requirements.</li>
                    <li>ERP or CRM implementation requirements.</li>
                    <li>Estimated project budget.</li>
                    <li>Business size and industry.</li>
                    <li>Product demonstration requests.</li>
                    <li>Project descriptions and other information submitted through enquiry forms.</li>
                  </ul>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display text-base font-semibold text-slate-900">
                    C. Technical Information
                  </h3>
                  <p>
                    When you visit our website, certain technical information may be collected,
                    including:
                  </p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>IP address.</li>
                    <li>Browser type and version.</li>
                    <li>Device information.</li>
                    <li>Operating system.</li>
                    <li>Website pages visited.</li>
                    <li>Date and time of visits.</li>
                    <li>Referral sources.</li>
                    <li>Website interaction information.</li>
                  </ul>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display text-base font-semibold text-slate-900">
                    D. Communication Information
                  </h3>
                  <p>We may retain communications that you send to us through:</p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Contact forms.</li>
                    <li>Business emails.</li>
                    <li>Telephone calls.</li>
                    <li>WhatsApp or other business communication channels.</li>
                    <li>Customer support requests.</li>
                  </ul>
                </div>

                <p className="rounded-xl bg-slate-50 border border-slate-200/80 p-4 text-sm text-slate-700">
                  Please do not submit passwords, financial account credentials or other highly
                  sensitive information through general website enquiry forms.
                </p>
              </section>

              {/* 3. How We Use Your Information */}
              <section id="section-3" className="scroll-mt-24 space-y-3 pt-6 border-t border-slate-100">
                <h2 className="font-display text-xl font-bold text-slate-900">
                  3. How We Use Your Information
                </h2>
                <p>We may use collected information for the following purposes:</p>
                <ol className="list-decimal pl-5 space-y-1.5">
                  <li>Responding to enquiries and customer requests.</li>
                  <li>Providing product demonstrations.</li>
                  <li>Preparing quotations and business proposals.</li>
                  <li>Understanding customer business requirements.</li>
                  <li>Providing ERP, CRM and other technology solutions.</li>
                  <li>Communicating product updates and service information.</li>
                  <li>Providing technical assistance and customer support.</li>
                  <li>Improving website performance and user experience.</li>
                  <li>Maintaining website security and preventing fraudulent activity.</li>
                  <li>Meeting applicable legal and regulatory obligations.</li>
                  <li>Sending promotional communications where permitted and appropriately consented to.</li>
                </ol>
                <p>
                  We will use personal information only for specified, lawful and relevant purposes.
                </p>
              </section>

              {/* 4. Legal Basis for Processing */}
              <section id="section-4" className="scroll-mt-24 space-y-3 pt-6 border-t border-slate-100">
                <h2 className="font-display text-xl font-bold text-slate-900">
                  4. Legal Basis for Processing
                </h2>
                <p>
                  Depending on the circumstances and applicable law, we may process personal
                  information based on:
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>Your consent.</li>
                  <li>Your request for information, products or services.</li>
                  <li>Certain legitimate uses recognised by applicable law.</li>
                  <li>Compliance with legal obligations.</li>
                </ul>
                <p>
                  Where consent is required, we will request it through an appropriate affirmative
                  action. You may withdraw consent through the methods we provide, subject to
                  applicable law.
                </p>
                <p>
                  Withdrawal of consent does not affect processing lawfully carried out before
                  withdrawal.
                </p>
              </section>

              {/* 5. Cookies and Tracking Technologies */}
              <section id="section-5" className="scroll-mt-24 space-y-3 pt-6 border-t border-slate-100">
                <h2 className="font-display text-xl font-bold text-slate-900">
                  5. Cookies and Tracking Technologies
                </h2>
                <p>
                  Our website may use cookies and similar technologies to improve functionality and
                  understand website usage.
                </p>
                <p>These technologies may be used for:</p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>Essential website functionality.</li>
                  <li>Website performance monitoring.</li>
                  <li>Visitor analytics.</li>
                  <li>User preferences.</li>
                  <li>Security and fraud prevention.</li>
                  <li>Marketing measurement, if enabled.</li>
                </ul>
                <p>
                  You can manage cookies through your browser settings and, where provided, our
                  website cookie preference controls.
                </p>
                <p>Disabling certain cookies may affect website functionality.</p>
                <p>
                  We will implement appropriate consent and preference controls where required by
                  applicable law.
                </p>
              </section>

              {/* 6. Sharing and Disclosure of Information */}
              <section id="section-6" className="scroll-mt-24 space-y-4 pt-6 border-t border-slate-100">
                <h2 className="font-display text-xl font-bold text-slate-900">
                  6. Sharing and Disclosure of Information
                </h2>
                <p>ZenZeta does not sell personal information as a commercial product.</p>
                <p>
                  We may share information with trusted third parties when necessary for legitimate
                  business operations, including:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-4 space-y-2">
                    <h3 className="font-display text-sm font-bold text-slate-900">
                      A. Technology and Hosting Providers
                    </h3>
                    <ul className="list-disc pl-4 space-y-1 text-xs sm:text-sm">
                      <li>Website hosting providers.</li>
                      <li>Cloud infrastructure providers.</li>
                      <li>Database service providers.</li>
                      <li>Website maintenance providers.</li>
                    </ul>
                  </div>

                  <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-4 space-y-2">
                    <h3 className="font-display text-sm font-bold text-slate-900">
                      B. Communication Providers
                    </h3>
                    <ul className="list-disc pl-4 space-y-1 text-xs sm:text-sm">
                      <li>Business email service providers.</li>
                      <li>Customer support platforms.</li>
                      <li>Communication and messaging services.</li>
                    </ul>
                  </div>

                  <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-4 space-y-2">
                    <h3 className="font-display text-sm font-bold text-slate-900">
                      C. Analytics and Security Providers
                    </h3>
                    <ul className="list-disc pl-4 space-y-1 text-xs sm:text-sm">
                      <li>Website analytics platforms.</li>
                      <li>Security monitoring providers.</li>
                      <li>Fraud prevention services.</li>
                    </ul>
                  </div>

                  <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-4 space-y-2">
                    <h3 className="font-display text-sm font-bold text-slate-900">
                      D. Professional and Legal Services
                    </h3>
                    <ul className="list-disc pl-4 space-y-1 text-xs sm:text-sm">
                      <li>Legal advisors.</li>
                      <li>Auditors.</li>
                      <li>Regulatory authorities where legally required.</li>
                    </ul>
                  </div>
                </div>

                <p>
                  Third-party service providers will be engaged subject to appropriate contractual
                  and security requirements.
                </p>
              </section>

              {/* 7. Data Storage and Retention */}
              <section id="section-7" className="scroll-mt-24 space-y-3 pt-6 border-t border-slate-100">
                <h2 className="font-display text-xl font-bold text-slate-900">
                  7. Data Storage and Retention
                </h2>
                <p>
                  We retain personal information only for as long as reasonably necessary to fulfil
                  the purposes for which it was collected, meet applicable legal requirements,
                  resolve disputes and protect legitimate business interests.
                </p>
                <p>Retention periods may vary depending on:</p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>Nature of the information.</li>
                  <li>Purpose of collection.</li>
                  <li>Customer relationship.</li>
                  <li>Contractual requirements.</li>
                  <li>Applicable statutory obligations.</li>
                </ul>
                <p>
                  When personal information is no longer required, we will take appropriate steps to
                  delete or securely dispose of it, subject to applicable legal retention
                  requirements.
                </p>
              </section>

              {/* 8. Data Security */}
              <section id="section-8" className="scroll-mt-24 space-y-3 pt-6 border-t border-slate-100">
                <h2 className="font-display text-xl font-bold text-slate-900">
                  8. Data Security
                </h2>
                <p>
                  We take reasonable technical and organisational measures to protect personal
                  information against unauthorised access, misuse, alteration, disclosure, loss or
                  destruction.
                </p>
                <p>
                  Depending on the systems and services implemented, security measures may include:
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>HTTPS encryption.</li>
                  <li>Secure server infrastructure.</li>
                  <li>Access controls.</li>
                  <li>Authentication mechanisms.</li>
                  <li>Database security.</li>
                  <li>Regular software updates.</li>
                  <li>Security monitoring.</li>
                  <li>Backup and recovery procedures.</li>
                  <li>Employee access restrictions.</li>
                </ul>
                <p>
                  No internet transmission or electronic storage system can be guaranteed to be
                  completely secure.
                </p>
              </section>

              {/* 9. Data Sharing and International Transfers */}
              <section id="section-9" className="scroll-mt-24 space-y-3 pt-6 border-t border-slate-100">
                <h2 className="font-display text-xl font-bold text-slate-900">
                  9. Data Sharing and International Transfers
                </h2>
                <p>
                  Some of our technology providers or infrastructure services may operate outside
                  India.
                </p>
                <p>
                  Where personal information is transferred or processed internationally, we will take
                  appropriate steps to comply with applicable Indian data protection requirements and
                  any relevant restrictions imposed by law.
                </p>
                <p>
                  We will use appropriate contractual and organisational safeguards where required.
                </p>
              </section>

              {/* 10. Your Privacy Rights */}
              <section id="section-10" className="scroll-mt-24 space-y-3 pt-6 border-t border-slate-100">
                <h2 className="font-display text-xl font-bold text-slate-900">
                  10. Your Privacy Rights
                </h2>
                <p>
                  Subject to applicable laws, individuals may have rights concerning their personal
                  information, including:
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>The right to request information about personal data processing.</li>
                  <li>The right to request correction of inaccurate information.</li>
                  <li>The right to request completion of incomplete information.</li>
                  <li>The right to request erasure of personal information, where applicable.</li>
                  <li>The right to withdraw consent.</li>
                  <li>The right to raise a privacy-related grievance.</li>
                  <li>The right to nominate another individual where provided under applicable law.</li>
                </ul>
                <p>
                  To exercise these rights, contact us using the details provided in the Contact
                  Information section.
                </p>
                <p>
                  We may request reasonable information to verify your identity before processing a
                  request.
                </p>
              </section>

              {/* 11. Children's Privacy */}
              <section id="section-11" className="scroll-mt-24 space-y-3 pt-6 border-t border-slate-100">
                <h2 className="font-display text-xl font-bold text-slate-900">
                  11. Children&apos;s Privacy
                </h2>
                <p>
                  Our website and enterprise software services are primarily intended for businesses
                  and adults.
                </p>
                <p>
                  We do not knowingly seek to collect personal information directly from children
                  through general business enquiry forms.
                </p>
                <p>
                  If we become aware that personal information of a child has been collected in
                  circumstances requiring parental or guardian consent under applicable law, we will
                  take appropriate steps to address the matter.
                </p>
              </section>

              {/* 12. Third-Party Websites and Services */}
              <section id="section-12" className="scroll-mt-24 space-y-3 pt-6 border-t border-slate-100">
                <h2 className="font-display text-xl font-bold text-slate-900">
                  12. Third-Party Websites and Services
                </h2>
                <p>
                  Our website may contain links to third-party websites, platforms or services.
                </p>
                <p>
                  These external websites operate independently and may have their own privacy
                  policies and data handling practices.
                </p>
                <p>
                  ZenZeta is not responsible for the privacy practices of third-party websites. We
                  encourage visitors to review their privacy policies before sharing personal
                  information.
                </p>
              </section>

              {/* 13. Email and Marketing Communications */}
              <section id="section-13" className="scroll-mt-24 space-y-3 pt-6 border-t border-slate-100">
                <h2 className="font-display text-xl font-bold text-slate-900">
                  13. Email and Marketing Communications
                </h2>
                <p>
                  We may send service-related communications concerning enquiries, demonstrations,
                  quotations, customer support and business relationships.
                </p>
                <p>
                  Promotional or marketing communications will be sent in accordance with applicable
                  consent and legal requirements.
                </p>
                <p>
                  You may opt out of promotional communications by using the unsubscribe option,
                  where available, or by contacting us.
                </p>
                <p>
                  Opting out of promotional messages will not necessarily stop essential
                  service-related communications.
                </p>
              </section>

              {/* 14. Data Breach and Security Incidents */}
              <section id="section-14" className="scroll-mt-24 space-y-3 pt-6 border-t border-slate-100">
                <h2 className="font-display text-xl font-bold text-slate-900">
                  14. Data Breach and Security Incidents
                </h2>
                <p>
                  If a personal data breach occurs, we will assess and respond to the incident in
                  accordance with applicable legal requirements.
                </p>
                <p>
                  Where notification is required, we will notify affected individuals and relevant
                  authorities through the prescribed channels and within applicable timelines.
                </p>
              </section>

              {/* 15. Changes to This Privacy Policy */}
              <section id="section-15" className="scroll-mt-24 space-y-3 pt-6 border-t border-slate-100">
                <h2 className="font-display text-xl font-bold text-slate-900">
                  15. Changes to This Privacy Policy
                </h2>
                <p>
                  We may update this Privacy Policy from time to time to reflect changes in our
                  services, technology, business practices or legal requirements.
                </p>
                <p>
                  Any updated version will be published on this website with a revised Last Updated
                  date.
                </p>
                <p>We encourage visitors to review this page periodically.</p>
              </section>

              {/* 16. Contact Information and Grievance Redressal */}
              <section id="section-16" className="scroll-mt-24 space-y-4 pt-6 border-t border-slate-100">
                <h2 className="font-display text-xl font-bold text-slate-900">
                  16. Contact Information and Grievance Redressal
                </h2>
                <p>
                  For privacy-related questions, personal data requests, consent withdrawal or
                  complaints, please contact:
                </p>

                <div className="rounded-xl bg-[#040C22] text-white p-6 space-y-4">
                  <p className="font-display text-base font-bold text-sky-400">
                    Privacy Contact – ZenZeta
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-xs text-slate-400">Company / Legal Entity Name</p>
                      <p className="font-medium text-white mt-0.5">Zen Zeta Technology Limited</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">Grievance Contact Person</p>
                      <p className="font-medium text-white mt-0.5">Zenzor</p>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Globe className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs text-slate-400">Website</p>
                        <p className="font-medium text-white">www.zenzeta.in</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Mail className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs text-slate-400">Email</p>
                        <a
                          href="mailto:contact@zenzeta.in"
                          className="font-medium text-white hover:text-sky-300 transition-colors"
                        >
                          contact@zenzeta.in
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Phone className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs text-slate-400">Telephone</p>
                        <a
                          href="tel:+919281866991"
                          className="font-medium text-white hover:text-sky-300 transition-colors tabular-nums"
                        >
                          +91 9281866991
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs text-slate-400">Registered Office Address</p>
                        <p className="font-medium text-white">Hyderabad, Telangana</p>
                      </div>
                    </div>
                  </div>
                </div>

                <p>
                  We will acknowledge and address privacy-related complaints within the timelines
                  prescribed by applicable law.
                </p>
              </section>

              {/* 17. Governing Law */}
              <section id="section-17" className="scroll-mt-24 space-y-3 pt-6 border-t border-slate-100">
                <h2 className="font-display text-xl font-bold text-slate-900">
                  17. Governing Law
                </h2>
                <p>
                  This Privacy Policy shall be governed by the laws of India, including applicable
                  data protection and information technology laws.
                </p>
                <p>
                  Any disputes relating to this Privacy Policy shall be subject to the jurisdiction of
                  the competent courts in India, as applicable.
                </p>
              </section>

              {/* Policy Footer Sign-off */}
              <div className="pt-6 border-t border-slate-200 text-center space-y-1">
                <p className="font-semibold text-slate-900">© ZenZeta. All Rights Reserved.</p>
                <p className="text-xs italic text-slate-500">
                  Technology that empowers businesses. Innovation that drives growth.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
};
