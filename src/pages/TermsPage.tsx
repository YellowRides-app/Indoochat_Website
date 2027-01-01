import React from 'react';
import { Link } from 'react-router-dom';
import ScrollReveal from '../components/ui/ScrollReveal';
import { FileText, UserCheck, ShieldAlert, Activity, XCircle, ArrowLeft, Mail, CreditCard } from 'lucide-react';

const TermsPage = () => {
  return (
    <div className="bg-slate-50 min-h-screen pt-24 pb-12 font-body">

      {/* HERO SECTION */}
      <section className="relative pt-20 pb-32 px-6 overflow-hidden bg-brand-blue">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/10 rounded-full blur-[100px] -z-10 pointer-events-none translate-x-1/3 -translate-y-1/3"></div>

        <div className="container mx-auto max-w-5xl relative z-10">
          <Link to="/" className="inline-flex items-center gap-2 text-white/80 hover:text-white font-medium mb-8 transition-colors">
            <ArrowLeft size={20} /> Back to Home
          </Link>
          <ScrollReveal direction="up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 text-white font-bold text-sm mb-6 backdrop-blur-md border border-white/30">
              <FileText size={18} />
              Legal Document
            </div>
            <h1 className="font-heading font-extrabold text-5xl md:text-6xl text-white leading-tight mb-6">
              Terms of Service
            </h1>
            <p className="text-xl text-blue-100 max-w-2xl leading-relaxed font-medium">
              These terms outline the rules and regulations for using Indoochat. By using our platform, you agree to these terms. Last updated: 1 January 2027.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* CONTENT SECTION */}
      <section className="px-6 -mt-16 relative z-20">
        <div className="container mx-auto max-w-5xl">
          <div className="bg-white rounded-[2rem] shadow-xl border border-slate-200 overflow-hidden flex flex-col md:flex-row">

            {/* Sidebar Navigation */}
            <div className="w-full md:w-1/3 bg-slate-50 border-r border-slate-200 p-8 hidden md:block">
              <div className="sticky top-32">
                <h3 className="font-bold text-slate-900 uppercase tracking-wider text-sm mb-6">Table of Contents</h3>
                <ul className="space-y-4 text-slate-600 font-medium">
                  <li><a href="#account" className="hover:text-brand-blue transition-colors flex items-center gap-2"><UserCheck size={16} /> Account Creation</a></li>
                  <li><a href="#acceptable-use" className="hover:text-brand-blue transition-colors flex items-center gap-2"><ShieldAlert size={16} /> Acceptable Use</a></li>
                  <li><a href="#service-quality" className="hover:text-brand-blue transition-colors flex items-center gap-2"><Activity size={16} /> Service Quality</a></li>
                  <li><a href="#termination" className="hover:text-brand-blue transition-colors flex items-center gap-2"><XCircle size={16} /> Termination</a></li>
                  <li><a href="#plans" className="hover:text-brand-blue transition-colors flex items-center gap-2"><CreditCard size={16} /> Recharges & Refunds</a></li>
                </ul>
              </div>
            </div>

            {/* Main Content */}
            <div className="w-full md:w-2/3 p-8 md:p-12 lg:p-16">
              <ScrollReveal direction="up">
                <div className="prose prose-lg prose-slate max-w-none text-slate-600">

                  <p className="lead text-xl text-slate-700 font-medium mb-12">
                    Please read these Terms of Service carefully before utilizing the Indoochat application or website.
                    By installing the app or using our website, you agree to comply with these regulations.
                  </p>

                  {/* Section 1 */}
                  <div id="account" className="mb-16 scroll-mt-32">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 bg-blue-50 text-brand-blue rounded-xl flex items-center justify-center flex-shrink-0">
                        <UserCheck size={24} />
                      </div>
                      <h2 className="text-2xl font-bold text-slate-900 m-0">1. Account Creation & Verification</h2>
                    </div>
                    <p>
                      You must register using a valid telephone number. You are responsible for ensuring that you do not share your SMS
                      one-time passwords (OTP) or device linking codes with unauthorized individuals. Indoochat will never ask for your passwords.
                    </p>
                    <div className="bg-blue-50 border-l-4 border-brand-blue p-4 rounded-r-lg mt-4 text-sm text-brand-blue font-medium">
                      Note: You must be at least 13 years old to use Indoochat (or greater as required by your country).
                    </div>
                  </div>

                  {/* Section 2 */}
                  <div id="acceptable-use" className="mb-16 scroll-mt-32">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 bg-red-50 text-red-500 rounded-xl flex items-center justify-center flex-shrink-0">
                        <ShieldAlert size={24} />
                      </div>
                      <h2 className="text-2xl font-bold text-slate-900 m-0">2. Acceptable Use Policy</h2>
                    </div>
                    <p>
                      You must not use Indoochat to:
                    </p>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 list-none pl-0 mt-6">
                      <li className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-start gap-3 m-0">
                        <div className="mt-1 w-2 h-2 rounded-full bg-red-500 flex-shrink-0"></div>
                        <span className="text-sm">Engage in illegal activities or promote harm.</span>
                      </li>
                      <li className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-start gap-3 m-0">
                        <div className="mt-1 w-2 h-2 rounded-full bg-red-500 flex-shrink-0"></div>
                        <span className="text-sm">Distribute spam, unsolicited broadcasts, or bot messages.</span>
                      </li>
                      <li className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-start gap-3 m-0">
                        <div className="mt-1 w-2 h-2 rounded-full bg-red-500 flex-shrink-0"></div>
                        <span className="text-sm">Impersonate public figures or other users.</span>
                      </li>
                      <li className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-start gap-3 m-0">
                        <div className="mt-1 w-2 h-2 rounded-full bg-red-500 flex-shrink-0"></div>
                        <span className="text-sm">Transmit malware or harmful software codes.</span>
                      </li>
                    </ul>
                  </div>

                  {/* Section 3 */}
                  <div id="service-quality" className="mb-16 scroll-mt-32">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 bg-green-50 text-brand-green rounded-xl flex items-center justify-center flex-shrink-0">
                        <Activity size={24} />
                      </div>
                      <h2 className="text-2xl font-bold text-slate-900 m-0">3. Service Quality & Uptime</h2>
                    </div>
                    <p>
                      While we guarantee a 99.9% uptime SLA through our server distributions, the real-time translation features rely on
                      active network capabilities and machine translation logic. Translations should be verified for official business communications.
                    </p>
                  </div>

                  {/* Section 4 */}
                  <div id="termination" className="mb-16 scroll-mt-32">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 bg-orange-50 text-orange-500 rounded-xl flex items-center justify-center flex-shrink-0">
                        <XCircle size={24} />
                      </div>
                      <h2 className="text-2xl font-bold text-slate-900 m-0">4. Termination</h2>
                    </div>
                    <p>
                      We reserve the right to suspend or block access to accounts that violate these terms or trigger automated spam detection.
                      Users have the right to appeal suspension and request full account data deletion.
                    </p>
                  </div>

                  {/* Section 5 */}
                  <div id="plans" className="mb-16 scroll-mt-32">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 bg-blue-50 text-brand-blue rounded-xl flex items-center justify-center flex-shrink-0">
                        <CreditCard size={24} />
                      </div>
                      <h2 className="text-2xl font-bold text-slate-900 m-0">5. Recharges & Refunds</h2>
                    </div>
                    <p>
                      Chats and calls are free. Translation is free for a short trial and then needs a recharge: one payment for a fixed number of characters. On Android and the web in India, paying also turns on Auto Recharge: a new recharge is taken when your characters run low, until you turn it off. See
                      our <Link to="/pricing" className="text-brand-blue font-bold underline">pricing</Link>. You can get a full refund
                      within 7 days of paying: read the <Link to="/refund-policy" className="text-brand-blue font-bold underline">Refund & Cancellation Policy</Link>.
                    </p>
                  </div>

                </div>
              </ScrollReveal>
            </div>

          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="py-20 px-6 text-center">
        <ScrollReveal direction="up">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-100 rounded-full text-slate-600 mb-6">
            <Mail size={32} />
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Questions about our Terms?</h2>
          <p className="text-slate-600 mb-8 max-w-md mx-auto">
            If you have any questions or concerns regarding these terms, please write to us at Indoochat@gmail.com.
          </p>
          <a href="mailto:Indoochat@gmail.com" className="inline-flex items-center gap-2 bg-slate-900 text-white px-8 py-3 rounded-full font-bold hover:bg-brand-blue transition-colors">
            Email us
          </a>
        </ScrollReveal>
      </section>

    </div>
  );
};

export default TermsPage;
