import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import ScrollReveal from '../components/ui/ScrollReveal';
import { ShieldCheck, Lock, Timer, PhoneOff, Cloud, EyeOff, Plus, Minus, ArrowRight, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const PrivacyFeaturesPage = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      question: "Can Indoochat read my personal messages?",
      answer: "Not your chats. Personal messages are end-to-end encrypted by default, so only you and the person you're talking to can read them. If you turn on Smart Mode, message text is sent to our servers and Google Translate to be translated. Calls are encrypted between your phone and our call servers, but not end-to-end."
    },
    {
      question: "Are my chat backups secure?",
      answer: "Yes, you can enable end-to-end encrypted backups. This ensures your chat history stored on Google Drive or iCloud is completely unreadable without your personal password or 64-digit encryption key."
    },
    {
      question: "What happens when I lock a chat?",
      answer: "When you lock a chat, it's removed from your main chat list and moved to a hidden folder that can only be opened with your device password or biometrics (like fingerprint or Face ID). Notifications for locked chats won't show the sender or message content."
    },
    {
      question: "How do disappearing messages work?",
      answer: "You can set messages to automatically disappear 24 hours, 7 days, or 90 days after they are sent. Once the timer expires, the messages vanish from both devices, leaving no trace behind."
    },
    {
      question: "How does Silence Unknown Callers protect me?",
      answer: "When enabled, incoming calls from numbers not in your contacts will be automatically silenced. They will still appear in your Call tab and notifications so you can check them later, but your phone won't ring, protecting you from spam and unwanted interruptions."
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen pt-24 pb-12 font-body overflow-hidden">

      {/* 1. HERO SECTION */}
      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 px-6 overflow-hidden bg-white">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[600px] bg-brand-blue/10 rounded-full blur-[120px] -z-10 pointer-events-none"></div>

        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1 text-center lg:text-left">
              <ScrollReveal direction="up">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-brand-blue font-bold text-sm mb-6 shadow-sm border border-blue-100">
                  <ShieldCheck size={18} />
                  Privacy & Security
                </div>
                <h1 className="font-heading font-extrabold text-5xl md:text-6xl lg:text-7xl text-slate-900 leading-tight mb-6">
                  Message <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-cyan-500">privately</span>
                </h1>
                <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
                  Your privacy is our priority. Personal messages are end-to-end encrypted by default, so no one outside your chats can read them. Calls are encrypted on the way to our call servers.
                </p>
                <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                  <button className="bg-brand-blue text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/30">
                    Learn more
                  </button>
                </div>
              </ScrollReveal>
            </div>

            <div className="flex-1 w-full max-w-md lg:max-w-none perspective-1000">
              <ScrollReveal direction="up" delay={0.2} className="relative flex justify-center">
                {/* Abstract Security Visual */}
                <div className="relative w-72 h-[500px] bg-slate-900 rounded-[2.5rem] shadow-2xl border-4 border-slate-800 overflow-hidden flex flex-col items-center justify-center p-8">
                  <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-brand-green/20 to-transparent"></div>
                  <Lock size={64} className="text-brand-green mb-6" />
                  <h3 className="text-white text-2xl font-bold text-center mb-4">End-to-end Encrypted Messages</h3>
                  <div className="w-full space-y-3 opacity-50">
                    <div className="h-2 bg-slate-700 rounded-full w-3/4 mx-auto"></div>
                    <div className="h-2 bg-slate-700 rounded-full w-full"></div>
                    <div className="h-2 bg-slate-700 rounded-full w-5/6 mx-auto"></div>
                    <div className="h-2 bg-slate-700 rounded-full w-4/5 mx-auto"></div>
                  </div>
                  <div className="absolute bottom-10 px-4 py-2 bg-brand-green/10 text-brand-green rounded-full font-bold text-sm flex items-center gap-2">
                    <ShieldCheck size={16} /> Fully Secured
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SUB-HERO / PHILOSOPHY */}
      <section className="py-24 px-6 bg-slate-900 text-center">
        <div className="container mx-auto max-w-4xl">
          <ScrollReveal direction="up">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-16">
              Whenever it's your confessions, your difficult debates, or silly inside jokes, Indoochat privacy helps your conversations stay protected.
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-slate-800">
              <div className="pt-8 md:pt-0 md:px-6">
                <h4 className="text-white font-bold text-lg mb-2">Default encryption</h4>
                <p className="text-slate-400 text-sm leading-relaxed">Personal messages are always end-to-end encrypted. Calls are encrypted in transit.</p>
              </div>
              <div className="pt-8 md:pt-0 md:px-6">
                <h4 className="text-white font-bold text-lg mb-2">Total control</h4>
                <p className="text-slate-400 text-sm leading-relaxed">You decide who can see your information and how long your messages stay around.</p>
              </div>
              <div className="pt-8 md:pt-0 md:px-6">
                <h4 className="text-white font-bold text-lg mb-2">Added layers of security</h4>
                <p className="text-slate-400 text-sm leading-relaxed">Protect your account with multiple layers of privacy and security features.</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. LONG SCROLLING FEATURES */}
      <div className="bg-slate-50 py-32 space-y-40">

        {/* Feature 1: Chat Lock */}
        <section className="px-6">
          <div className="container mx-auto max-w-6xl">
            <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
              <div className="flex-1 text-center lg:text-left">
                <ScrollReveal direction="left">
                  <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">
                    Chat <span className="text-brand-blue">lock</span>
                  </h2>
                  <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                    Protect your most intimate conversations behind an extra layer of security. Locked chats are hidden from your main chat list and require your device password or biometric authentication to open.
                  </p>
                  <a href="#" className="text-brand-blue font-bold flex items-center gap-2 justify-center lg:justify-start hover:underline">
                    Learn more <ArrowRight size={16} />
                  </a>
                </ScrollReveal>
              </div>
              <div className="flex-1 flex justify-center perspective-1000">
                <ScrollReveal direction="right">
                  <div className="w-72 h-[500px] bg-white rounded-[2.5rem] shadow-xl border border-slate-200 overflow-hidden relative transform rotate-y-[-10deg]">
                    <div className="h-20 bg-slate-100 border-b border-slate-200 flex items-end px-6 pb-4">
                      <span className="font-bold text-lg text-slate-800">Locked Chats</span>
                    </div>
                    <div className="p-6 flex flex-col items-center justify-center h-[400px] text-center">
                      <div className="w-20 h-20 bg-blue-50 text-brand-blue rounded-full flex items-center justify-center mb-6">
                        <Lock size={32} />
                      </div>
                      <p className="text-slate-500 font-medium px-4">Use Face ID or Fingerprint to unlock your hidden conversations.</p>
                      <button className="mt-8 bg-brand-blue text-white px-6 py-3 rounded-full font-bold shadow-md w-full">Unlock</button>
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>

        {/* Feature 2: Disappearing Messages */}
        <section className="px-6">
          <div className="container mx-auto max-w-6xl">
            <div className="flex flex-col lg:flex-row-reverse items-center gap-16 lg:gap-24">
              <div className="flex-1 text-center lg:text-left">
                <ScrollReveal direction="right">
                  <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">
                    Disappearing <br /><span className="text-brand-green">messages</span>
                  </h2>
                  <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                    Not all messages need to stick around forever. Set your chats to automatically disappear after 24 hours, 7 days, or 90 days. It gives you peace of mind and keeps your digital footprint clean.
                  </p>
                  <a href="#" className="text-brand-green font-bold flex items-center gap-2 justify-center lg:justify-start hover:underline">
                    Learn more <ArrowRight size={16} />
                  </a>
                </ScrollReveal>
              </div>
              <div className="flex-1 flex justify-center perspective-1000">
                <ScrollReveal direction="left">
                  <div className="w-72 h-[500px] bg-white rounded-[2.5rem] shadow-xl border border-slate-200 overflow-hidden relative transform rotate-y-[10deg]">
                    <div className="h-20 bg-slate-100 border-b border-slate-200 flex items-center justify-between px-6 pt-6">
                      <span className="font-bold text-lg text-slate-800">Message Timer</span>
                      <Timer className="text-brand-green" />
                    </div>
                    <div className="p-6 space-y-4 mt-4">
                      <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                        <span className="font-bold text-slate-700">24 Hours</span>
                        <div className="w-5 h-5 rounded-full border-2 border-slate-300"></div>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-green-50 rounded-xl border border-green-200">
                        <span className="font-bold text-brand-green">7 Days</span>
                        <CheckCircle2 className="text-brand-green" size={20} />
                      </div>
                      <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                        <span className="font-bold text-slate-700">90 Days</span>
                        <div className="w-5 h-5 rounded-full border-2 border-slate-300"></div>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                        <span className="font-bold text-slate-700">Off</span>
                        <div className="w-5 h-5 rounded-full border-2 border-slate-300"></div>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>

        {/* Feature 3: Silence Unknown Callers */}
        <section className="px-6">
          <div className="container mx-auto max-w-6xl">
            <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
              <div className="flex-1 text-center lg:text-left">
                <ScrollReveal direction="left">
                  <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">
                    Silence <span className="text-brand-blue">unknown callers</span>
                  </h2>
                  <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                    Protect yourself from spam, scams, and unwanted interruptions. With one toggle, unknown numbers are automatically silenced. They will still appear in your calls list, but your phone won't ring.
                  </p>
                  <a href="#" className="text-brand-blue font-bold flex items-center gap-2 justify-center lg:justify-start hover:underline">
                    Learn more <ArrowRight size={16} />
                  </a>
                </ScrollReveal>
              </div>
              <div className="flex-1 flex justify-center perspective-1000">
                <ScrollReveal direction="right">
                  <div className="w-72 h-[500px] bg-white rounded-[2.5rem] shadow-xl border border-slate-200 overflow-hidden relative transform rotate-y-[-10deg]">
                    <div className="h-20 bg-slate-100 border-b border-slate-200 flex items-end px-6 pb-4">
                      <span className="font-bold text-lg text-slate-800">Privacy Settings</span>
                    </div>
                    <div className="p-6 mt-4">
                      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex items-center justify-between">
                        <div>
                          <h4 className="font-bold text-slate-800">Silence Unknown</h4>
                          <p className="text-xs text-slate-500 mt-1">Calls from unknown numbers will be silenced.</p>
                        </div>
                        <div className="w-12 h-6 bg-brand-blue rounded-full relative">
                          <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                        </div>
                      </div>

                      <div className="mt-8 flex justify-center">
                        <div className="w-32 h-32 bg-red-50 text-red-500 rounded-full flex items-center justify-center animate-pulse">
                          <PhoneOff size={48} />
                        </div>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>

        {/* Feature 4: Encrypted Backups */}
        <section className="px-6">
          <div className="container mx-auto max-w-6xl">
            <div className="flex flex-col lg:flex-row-reverse items-center gap-16 lg:gap-24">
              <div className="flex-1 text-center lg:text-left">
                <ScrollReveal direction="right">
                  <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">
                    End-to-End Encrypted <span className="text-brand-green">backups</span>
                  </h2>
                  <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                    Keep your chat history securely backed up on iCloud or Google Drive. With encrypted backups, your data is locked behind a password or a 64-digit encryption key that only you know.
                  </p>
                  <a href="#" className="text-brand-green font-bold flex items-center gap-2 justify-center lg:justify-start hover:underline">
                    Learn more <ArrowRight size={16} />
                  </a>
                </ScrollReveal>
              </div>
              <div className="flex-1 flex justify-center perspective-1000">
                <ScrollReveal direction="left">
                  <div className="w-72 h-[500px] bg-white rounded-[2.5rem] shadow-xl border border-slate-200 overflow-hidden relative transform rotate-y-[10deg] flex flex-col items-center justify-center p-8 text-center">
                    <Cloud className="text-brand-green mb-6" size={64} />
                    <h3 className="font-bold text-xl text-slate-800 mb-4">Encrypted Backup</h3>
                    <p className="text-sm text-slate-500 mb-8">Your backup is end-to-end encrypted. No one, not even Google or Apple, can read it.</p>
                    <button className="bg-slate-100 text-slate-800 font-bold px-6 py-3 rounded-xl w-full border border-slate-200">
                      Turn Off
                    </button>
                    <button className="bg-brand-green text-white font-bold px-6 py-3 rounded-xl w-full mt-3 shadow-md shadow-green-500/20">
                      Change Password
                    </button>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>

        {/* Feature 5: Last seen and online */}
        <section className="px-6">
          <div className="container mx-auto max-w-6xl">
            <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
              <div className="flex-1 text-center lg:text-left">
                <ScrollReveal direction="left">
                  <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">
                    Last seen <br /><span className="text-brand-blue">and online</span>
                  </h2>
                  <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                    You have total control over your online presence. Choose exactly who can see when you are online and when you last checked the app. Complete stealth mode is always an option.
                  </p>
                  <a href="#" className="text-brand-blue font-bold flex items-center gap-2 justify-center lg:justify-start hover:underline">
                    Learn more <ArrowRight size={16} />
                  </a>
                </ScrollReveal>
              </div>
              <div className="flex-1 flex justify-center perspective-1000">
                <ScrollReveal direction="right">
                  <div className="w-72 h-[500px] bg-white rounded-[2.5rem] shadow-xl border border-slate-200 overflow-hidden relative transform rotate-y-[-10deg]">
                    <div className="h-20 bg-slate-100 border-b border-slate-200 flex items-center px-6 pt-6 font-bold text-lg text-slate-800">
                      Last Seen
                    </div>
                    <div className="p-6 mt-2 space-y-4">
                      <p className="text-sm font-bold text-brand-blue uppercase tracking-wider mb-2">Who can see my last seen</p>
                      <div className="flex items-center gap-3">
                        <div className="w-5 h-5 rounded-full border-2 border-slate-300"></div>
                        <span className="font-medium text-slate-700">Everyone</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-5 h-5 rounded-full border-2 border-slate-300"></div>
                        <span className="font-medium text-slate-700">My Contacts</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-5 h-5 rounded-full border-[6px] border-brand-blue bg-white"></div>
                        <span className="font-bold text-brand-blue">Nobody</span>
                      </div>

                      <div className="h-px bg-slate-200 my-6"></div>

                      <p className="text-sm font-bold text-brand-blue uppercase tracking-wider mb-2">Who can see when I'm online</p>
                      <div className="flex items-center gap-3">
                        <div className="w-5 h-5 rounded-full border-[6px] border-brand-blue bg-white"></div>
                        <span className="font-bold text-brand-blue">Same as Last Seen</span>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>

        {/* Feature 6: Security and safety */}
        <section className="px-6">
          <div className="container mx-auto max-w-6xl">
            <div className="flex flex-col lg:flex-row-reverse items-center gap-16 lg:gap-24">
              <div className="flex-1 text-center lg:text-left">
                <ScrollReveal direction="right">
                  <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">
                    Security <br /><span className="text-brand-green">and safety</span>
                  </h2>
                  <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                    Protecting your account is as important as protecting your messages. Block unwanted contacts, report spam, and set up two-step verification to keep your Indoochat account safe from hackers.
                  </p>
                  <a href="#" className="text-brand-green font-bold flex items-center gap-2 justify-center lg:justify-start hover:underline">
                    Learn more <ArrowRight size={16} />
                  </a>
                </ScrollReveal>
              </div>
              <div className="flex-1 flex justify-center perspective-1000 relative">
                <ScrollReveal direction="left" className="relative z-10 transform translate-x-12 translate-y-8">
                  <div className="w-64 h-[400px] bg-slate-900 rounded-[2rem] shadow-2xl border-4 border-slate-800 overflow-hidden relative flex flex-col items-center justify-center p-6 text-center">
                    <ShieldAlert size={48} className="text-red-500 mb-6" />
                    <h3 className="text-white font-bold text-xl mb-4">Block Contact</h3>
                    <p className="text-slate-400 text-sm mb-6">Are you sure you want to block this user? They will not be able to send you messages or call you.</p>
                    <div className="w-full space-y-3">
                      <button className="w-full bg-red-600 text-white font-bold py-3 rounded-xl">Block</button>
                      <button className="w-full bg-slate-800 text-white font-bold py-3 rounded-xl">Cancel</button>
                    </div>
                  </div>
                </ScrollReveal>
                <ScrollReveal direction="left" delay={0.2} className="absolute inset-0 flex justify-center transform -translate-x-12 -translate-y-8">
                  <div className="w-64 h-[400px] bg-white rounded-[2rem] shadow-2xl border border-slate-200 overflow-hidden relative opacity-60 flex flex-col p-6 pt-16">
                    <div className="w-full h-12 bg-slate-100 rounded-xl mb-4"></div>
                    <div className="w-full h-12 bg-slate-100 rounded-xl mb-4"></div>
                    <div className="w-3/4 h-12 bg-slate-100 rounded-xl mb-4"></div>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>

      </div>

      {/* FAQ SECTION */}
      <section className="py-32 px-6 bg-white border-t border-slate-100">
        <div className="container mx-auto max-w-4xl">
          <ScrollReveal direction="up">
            <h2 className="font-heading font-extrabold text-3xl md:text-5xl text-slate-900 mb-16 text-center lg:text-left">
              Need more <span className="text-brand-green">help?</span>
            </h2>
          </ScrollReveal>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <ScrollReveal key={index} direction="up" delay={0.1 * index}>
                <div className="border-b border-slate-200 bg-white">
                  <button
                    className="w-full flex items-center justify-between py-6 text-left"
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  >
                    <span className="font-bold text-xl text-slate-800 pr-8 hover:text-brand-blue transition-colors">{faq.question}</span>
                    <span className={`flex-shrink-0 transition-transform duration-300 ${openFaq === index ? 'rotate-180 text-brand-blue' : 'text-slate-400'}`}>
                      {openFaq === index ? <Minus size={24} /> : <Plus size={24} />}
                    </span>
                  </button>
                  <AnimatePresence>
                    {openFaq === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      >
                        <div className="pb-8 text-slate-600 font-medium text-lg leading-relaxed">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* DISCOVER MORE FEATURES */}
      <section className="py-24 px-6 bg-slate-50">
        <div className="container mx-auto max-w-6xl">
          <ScrollReveal direction="up">
            <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-slate-900 mb-12 text-center lg:text-left">
              Discover <span className="text-brand-blue">more features</span>
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Video Calls', color: 'bg-brand-blue/10 text-brand-blue' },
              { title: 'Voice Messages', color: 'bg-brand-green/10 text-brand-green' },
              { title: 'Group Chats', color: 'bg-brand-yellow/20 text-yellow-700' }
            ].map((feat, i) => (
              <ScrollReveal key={i} direction="up" delay={0.1 * i}>
                <Link to="/#features" className="group block bg-white rounded-3xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all border border-slate-100 overflow-hidden">
                  <div className="w-full h-48 bg-slate-100 rounded-2xl mb-6 relative overflow-hidden">
                    <div className="absolute inset-0 bg-slate-200 animate-pulse"></div>
                    {/* Placeholder for feature image */}
                  </div>
                  <h3 className="font-bold text-2xl text-slate-900 mb-2 group-hover:text-brand-blue transition-colors">{feat.title}</h3>
                  <p className="text-slate-500 font-medium flex items-center gap-2 group-hover:text-brand-blue transition-colors">
                    Learn more <ArrowRight size={16} />
                  </p>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default PrivacyFeaturesPage;
