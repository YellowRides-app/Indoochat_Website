import React from 'react';
import { Link } from 'react-router-dom';
import ScrollReveal from '../components/ui/ScrollReveal';
import { Shield, Key, Database, ServerCrash, Fingerprint, Lock, ArrowRight, ShieldCheck, AlertTriangle, UserX } from 'lucide-react';

const SecurityPage = () => {
  return (
    <div className="bg-slate-900 min-h-screen pt-24 pb-12 font-body overflow-hidden text-slate-300">

      {/* HERO SECTION */}
      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 px-6 overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[600px] bg-brand-green/20 rounded-full blur-[120px] -z-10 pointer-events-none"></div>

        <div className="container mx-auto max-w-6xl">
          <ScrollReveal direction="up">
            <h1 className="text-3xl md:text-5xl font-extrabold text-white text-center mb-16 leading-tight">
              Your chats are private and end-to-end encrypted
            </h1>
          </ScrollReveal>
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1 text-center lg:text-left">
              <ScrollReveal direction="up">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-green/10 text-brand-green font-bold text-sm mb-6 border border-brand-green/20">
                  <ShieldCheck size={18} />
                  Enterprise-Grade Security
                </div>
                <h1 className="font-heading font-extrabold text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-6">
                  Secured by <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-green to-emerald-400">Default</span>
                </h1>
                <p className="text-xl text-slate-400 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
                  We built Indoochat with a security-first architecture. From the Signal Protocol to translation on your phone, your chats stay yours.
                </p>
                <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                  <button className="bg-brand-green text-slate-900 px-8 py-4 rounded-xl font-bold hover:bg-emerald-400 transition-colors shadow-lg shadow-brand-green/20">
                    Read Whitepaper
                  </button>
                </div>
              </ScrollReveal>
            </div>

            <div className="flex-1 w-full max-w-md lg:max-w-none perspective-1000">
              <ScrollReveal direction="up" delay={0.2} className="relative flex justify-center">
                <div className="relative w-80 h-[500px] bg-slate-800 rounded-[2.5rem] shadow-2xl border-4 border-slate-700 overflow-hidden flex flex-col p-8">
                  <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-brand-green/20 to-transparent"></div>
                  <div className="flex-1 flex flex-col items-center justify-center relative z-10 text-center">
                    <div className="w-24 h-24 bg-slate-900 rounded-full flex items-center justify-center border-4 border-brand-green mb-6 shadow-[0_0_30px_rgba(0,230,118,0.3)]">
                      <Shield size={40} className="text-brand-green" />
                    </div>
                    <h3 className="text-white text-2xl font-bold mb-4">Signal Protocol Active</h3>
                    <p className="text-slate-400 text-sm mb-8">All outgoing and incoming traffic is symmetrically encrypted.</p>

                    <div className="w-full bg-slate-900 rounded-xl p-4 border border-slate-700 flex items-center justify-between">
                      <span className="text-slate-300 font-bold">Status</span>
                      <span className="text-brand-green font-bold flex items-center gap-2"><Lock size={16} /> Secure</span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* LONG SCROLLING FEATURES */}
      <div className="py-32 space-y-40 relative z-10">

        {/* Feature 1: Signal Protocol */}
        <section className="px-6">
          <div className="container mx-auto max-w-6xl">
            <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
              <div className="flex-1 text-center lg:text-left">
                <ScrollReveal direction="left">
                  <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-6">
                    Open-Source <span className="text-brand-green">Encryption</span>
                  </h2>
                  <p className="text-lg text-slate-400 mb-6 leading-relaxed">
                    Indoochat uses the industry-leading Signal Protocol for end-to-end encryption. Because it's open-source, independent security experts constantly audit our cryptographic foundation to ensure there are no backdoors.
                  </p>
                </ScrollReveal>
              </div>
              <div className="flex-1 flex justify-center perspective-1000">
                <ScrollReveal direction="right">
                  <div className="w-72 h-[450px] bg-slate-800 rounded-[2.5rem] shadow-xl border border-slate-700 overflow-hidden relative transform rotate-y-[-10deg] p-6 flex flex-col justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-brand-green/20 flex items-center justify-center text-brand-green">
                        <Key size={20} />
                      </div>
                      <span className="text-white font-bold">Keys Generated</span>
                    </div>

                    <div className="space-y-4 mt-8 flex-1">
                      <div className="bg-slate-900 p-4 rounded-xl border border-slate-700 font-mono text-xs text-brand-green break-all">
                        0x4A78F...<br />[Public Key Established]
                      </div>
                      <div className="bg-slate-900 p-4 rounded-xl border border-slate-700 font-mono text-xs text-brand-green break-all">
                        0x9B21C...<br />[Session Key Active]
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>

        {/* Feature 2: Private translation (matches the Privacy Policy) */}
        <section className="px-6">
          <div className="container mx-auto max-w-6xl">
            <div className="flex flex-col lg:flex-row-reverse items-center gap-16 lg:gap-24">
              <div className="flex-1 text-center lg:text-left">
                <ScrollReveal direction="right">
                  <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-6">
                    Private <br /><span className="text-brand-blue">Translation</span>
                  </h2>
                  <p className="text-lg text-slate-400 mb-6 leading-relaxed">
                    How do we translate encrypted messages? By default, on your phone, so the message never leaves it. If you turn on Smart Mode, or approve one message, its text is sent to our translation servers, and for some languages to Google Translate or Bhashini. Translations may be kept, encrypted, in a cache for up to 7 days.
                  </p>
                </ScrollReveal>
              </div>
              <div className="flex-1 flex justify-center perspective-1000">
                <ScrollReveal direction="left">
                  <div className="w-72 h-[450px] bg-slate-800 rounded-[2.5rem] shadow-xl border border-slate-700 overflow-hidden relative transform rotate-y-[10deg] p-6 flex flex-col items-center justify-center text-center">
                    <div className="w-24 h-24 bg-brand-blue/20 text-brand-blue rounded-full flex items-center justify-center mb-6">
                      <ServerCrash size={40} />
                    </div>
                    <h3 className="text-white font-bold text-xl mb-4">Your Choice</h3>
                    <p className="text-slate-400 text-sm">Private Mode is the default. Nothing goes online for translation unless you choose it.</p>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>

        {/* Feature 3: Local Storage */}
        <section className="px-6">
          <div className="container mx-auto max-w-6xl">
            <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
              <div className="flex-1 text-center lg:text-left">
                <ScrollReveal direction="left">
                  <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-6">
                    Your device is <span className="text-brand-green">the vault</span>
                  </h2>
                  <p className="text-lg text-slate-400 mb-6 leading-relaxed">
                    We don't store your messages on our servers. Once a message is delivered to the recipient, it is deleted from Indoochat's relay servers. Your chat history lives only on your device.
                  </p>
                </ScrollReveal>
              </div>
              <div className="flex-1 flex justify-center perspective-1000">
                <ScrollReveal direction="right">
                  <div className="w-72 h-[450px] bg-slate-800 rounded-[2.5rem] shadow-xl border border-slate-700 overflow-hidden relative transform rotate-y-[-10deg] p-6 flex flex-col items-center justify-center">
                    <Database size={64} className="text-slate-600 mb-6" />
                    <div className="w-full bg-slate-900 rounded-xl p-4 border border-slate-700 mb-4 flex items-center justify-between">
                      <span className="text-white font-bold">Cloud Servers</span>
                      <span className="text-slate-500 font-bold">0 MB</span>
                    </div>
                    <div className="w-full bg-brand-green/20 rounded-xl p-4 border border-brand-green/30 flex items-center justify-between">
                      <span className="text-brand-green font-bold">Local Device</span>
                      <span className="text-brand-green font-bold">1.2 GB</span>
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>

        {/* Feature 4: 2FA */}
        <section className="px-6">
          <div className="container mx-auto max-w-6xl">
            <div className="flex flex-col lg:flex-row-reverse items-center gap-16 lg:gap-24">
              <div className="flex-1 text-center lg:text-left">
                <ScrollReveal direction="right">
                  <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-6">
                    Two-Step <span className="text-emerald-400">Verification</span>
                  </h2>
                  <p className="text-lg text-slate-400 mb-6 leading-relaxed">
                    Add an extra layer of security to your account. When enabled, any attempt to verify your phone number on Indoochat must be accompanied by a custom 6-digit PIN that you create.
                  </p>
                </ScrollReveal>
              </div>
              <div className="flex-1 flex justify-center perspective-1000">
                <ScrollReveal direction="left">
                  <div className="w-72 h-[450px] bg-slate-800 rounded-[2.5rem] shadow-xl border border-slate-700 overflow-hidden relative transform rotate-y-[10deg] flex flex-col items-center justify-center p-8 text-center">
                    <Fingerprint className="text-emerald-400 mb-6" size={64} />
                    <h3 className="font-bold text-xl text-white mb-4">Enter PIN</h3>
                    <div className="flex gap-2 justify-center mb-8">
                      {[1, 2, 3, 4, 5, 6].map(i => (
                        <div key={i} className="w-4 h-4 rounded-full bg-emerald-400"></div>
                      ))}
                    </div>
                    <button className="bg-slate-700 text-white font-bold px-6 py-3 rounded-xl w-full border border-slate-600">
                      Verify Identity
                    </button>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>

        {/* Section Header */}
        <section className="px-6 pt-16">
          <div className="container mx-auto max-w-4xl text-center">
            <ScrollReveal direction="up">
              <h2 className="text-2xl md:text-4xl font-extrabold text-white leading-tight">
                We anticipate and adapt to new risks and provide you with <span className="text-brand-green">tools to support you</span> when you need it.
              </h2>
            </ScrollReveal>
          </div>
        </section>

        {/* Feature 5: Report problematic behavior */}
        <section className="px-6">
          <div className="container mx-auto max-w-6xl">
            <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
              <div className="flex-1 text-center lg:text-left">
                <ScrollReveal direction="left">
                  <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-6">
                    <span className="text-brand-green">Report</span> problematic behavior
                  </h2>
                  <p className="text-lg text-slate-400 mb-6 leading-relaxed">
                    Reporting messages, people or businesses helps us keep Indoochat safe for everyone. Don't worry, we won't tell the sender.
                  </p>
                  <a href="#" className="text-brand-green font-bold flex items-center gap-2 justify-center lg:justify-start hover:underline">
                    Learn more <ArrowRight size={16} />
                  </a>
                </ScrollReveal>
              </div>
              <div className="flex-1 flex justify-center perspective-1000">
                <ScrollReveal direction="right">
                  <div className="w-72 h-[450px] bg-slate-800 rounded-[2.5rem] shadow-xl border border-slate-700 overflow-hidden relative transform rotate-y-[-10deg] flex flex-col">
                    <div className="p-6 bg-slate-900 border-b border-slate-700">
                      <h3 className="text-white font-bold text-center">Spruce Business</h3>
                    </div>
                    <div className="flex-1 p-6 flex flex-col justify-end">
                      <div className="bg-white text-slate-900 p-6 rounded-3xl shadow-lg border border-slate-200">
                        <div className="flex justify-center mb-4 text-slate-400">
                          <AlertTriangle size={24} />
                        </div>
                        <h4 className="font-bold text-center mb-2">Report to Indoochat</h4>
                        <p className="text-xs text-center text-slate-500 mb-4">The last 5 messages will be forwarded to Indoochat. The user will not be notified.</p>
                        <button className="w-full text-red-500 font-bold border border-red-200 bg-red-50 rounded-xl py-2 mb-2 text-sm">Report & Block</button>
                        <button className="w-full text-slate-600 font-bold border border-slate-200 rounded-xl py-2 text-sm">Cancel</button>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>

        {/* Feature 6: Block unwanted contact */}
        <section className="px-6">
          <div className="container mx-auto max-w-6xl">
            <div className="flex flex-col lg:flex-row-reverse items-center gap-16 lg:gap-24">
              <div className="flex-1 text-center lg:text-left">
                <ScrollReveal direction="right">
                  <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-6">
                    <span className="text-emerald-400">Block</span> unwanted contact
                  </h2>
                  <p className="text-lg text-slate-400 mb-6 leading-relaxed">
                    If someone you don't want to chat with is messaging you, simply block them and we'll make sure you no longer receive their messages or calls.
                  </p>
                  <a href="#" className="text-emerald-400 font-bold flex items-center gap-2 justify-center lg:justify-start hover:underline">
                    Learn more <ArrowRight size={16} />
                  </a>
                </ScrollReveal>
              </div>
              <div className="flex-1 flex justify-center perspective-1000">
                <ScrollReveal direction="left">
                  <div className="w-72 h-[450px] bg-slate-800 rounded-[2.5rem] shadow-xl border border-slate-700 overflow-hidden relative transform rotate-y-[10deg] flex flex-col items-center justify-center p-6">
                    <div className="bg-white w-full rounded-3xl p-6 text-center">
                      <div className="w-16 h-16 rounded-full bg-slate-200 mx-auto mb-4 overflow-hidden">
                        <img loading="lazy" decoding="async" src="https://i.pravatar.cc/150?img=47" alt="User" />
                      </div>
                      <h4 className="font-bold text-slate-900">+1 (889) 555 0094</h4>
                      <p className="text-xs text-slate-500 mb-6 mt-1">Not a contact • No common groups</p>

                      <div className="flex gap-2">
                        <button className="flex-1 flex items-center justify-center gap-2 border border-red-200 text-red-500 font-bold py-2 rounded-xl text-sm">
                          <UserX size={14} /> Block
                        </button>
                        <button className="flex-1 border border-slate-200 text-slate-700 font-bold py-2 rounded-xl text-sm">
                          Add
                        </button>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>

        {/* Feature 7: Recover your account */}
        <section className="px-6">
          <div className="container mx-auto max-w-6xl">
            <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
              <div className="flex-1 text-center lg:text-left">
                <ScrollReveal direction="left">
                  <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-6">
                    <span className="text-brand-green">Recover</span> your account
                  </h2>
                  <p className="text-lg text-slate-400 mb-6 leading-relaxed">
                    If you've lost access to your account, re-register your phone number. Past conversations are safe on your phone and cannot be read by any one trying to access your account.
                  </p>
                  <a href="#" className="text-brand-green font-bold flex items-center gap-2 justify-center lg:justify-start hover:underline">
                    Learn more <ArrowRight size={16} />
                  </a>
                </ScrollReveal>
              </div>
              <div className="flex-1 flex justify-center perspective-1000">
                <ScrollReveal direction="right">
                  <div className="w-72 h-[450px] bg-slate-800 rounded-[2.5rem] shadow-xl border border-slate-700 overflow-hidden relative transform rotate-y-[-10deg] flex flex-col items-center justify-center p-6">
                    <div className="bg-white w-full rounded-3xl p-6 text-center h-full flex flex-col justify-center">
                      <h4 className="font-bold text-slate-900 mb-4">Verify your number</h4>
                      <p className="text-[10px] text-slate-500 mb-6 leading-relaxed">Waiting to automatically detect an SMS sent to +1 (889) 555-0094. <span className="text-brand-green font-bold">Wrong number?</span></p>

                      <div className="flex justify-center gap-2 mb-6">
                        {[1, 2, 3].map(i => <div key={i} className={`w-8 h-10 border ${i === 1 ? 'border-brand-green' : 'border-slate-300'} rounded-md`}></div>)}
                        <div className="flex items-center text-slate-300">-</div>
                        {[4, 5, 6].map(i => <div key={i} className="w-8 h-10 border border-slate-300 rounded-md"></div>)}
                      </div>

                      <button className="text-xs text-slate-400 font-bold">Didn't receive code?</button>
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>
      </div>

    </div>
  );
};

export default SecurityPage;
