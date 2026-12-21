import React from 'react';
import { Link } from 'react-router-dom';
import ScrollReveal from '../components/ui/ScrollReveal';
import { Globe2, ShieldCheck, Heart, Sparkles, Users, MessageSquareText, TrendingUp, MapPin } from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="bg-slate-50 min-h-screen pt-24 pb-12 font-body overflow-hidden">

      {/* HERO SECTION */}
      <section className="relative pt-20 pb-32 px-6 overflow-hidden bg-white">
        {/* Glow Effects */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-blue/10 rounded-full blur-[100px] -z-10 pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-brand-green/10 rounded-full blur-[80px] -z-10 pointer-events-none -translate-x-1/3 translate-y-1/3"></div>

        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1 text-center lg:text-left">
              <ScrollReveal direction="up">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-brand-blue font-bold text-sm mb-6 shadow-sm border border-blue-100">
                  <Sparkles size={16} />
                  Our Story & Mission
                </div>
                <h1 className="font-heading font-extrabold text-4xl md:text-5xl text-slate-900 leading-tight mb-6">
                  Breaking Language Barriers, <br />
                  <span className="text-brand-blue">Connecting Hearts</span>
                </h1>
                <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
                  We believe communication is a fundamental human right. Indoochat was built to ensure that language is a bridge, not a barrier, bringing the world closer together one message at a time.
                </p>
                <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                  <Link to="/#download" className="bg-slate-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-brand-blue transition-colors shadow-lg">
                    Join the Movement
                  </Link>
                </div>
              </ScrollReveal>
            </div>

            <div className="flex-1 w-full flex justify-center lg:justify-end">
              <ScrollReveal direction="up" delay={0.2} className="relative w-full max-w-md">
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-blue/20 to-brand-green/20 rounded-full blur-3xl transform scale-110"></div>
                <div className="bg-white p-8 rounded-full shadow-2xl border border-slate-100 aspect-square flex flex-col items-center justify-center relative z-10 text-center animate-[spin_60s_linear_infinite]">
                  <div className="animate-[spin_60s_linear_infinite_reverse] flex flex-col items-center">
                    <Globe2 size={120} className="text-brand-blue mb-6 stroke-1" />
                    <h3 className="font-bold text-2xl text-slate-800">A Borderless World</h3>
                  </div>
                </div>

                {/* Floating elements */}
                <div className="absolute top-10 -left-10 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 z-20 animate-bounce" style={{ animationDuration: '3s' }}>
                  <span className="text-2xl">नमस्ते</span>
                </div>
                <div className="absolute bottom-10 -right-5 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 z-20 animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }}>
                  <span className="text-2xl">Hello</span>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="py-16 px-6 bg-slate-900 relative z-20">
        <div className="container mx-auto max-w-5xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-slate-800">
            <ScrollReveal direction="up" delay={0.1} className="text-center px-4">
              <div className="text-4xl md:text-5xl font-black text-brand-green mb-2">400+</div>
              <div className="text-slate-400 font-bold text-sm uppercase tracking-wider">Languages</div>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={0.2} className="text-center px-4">
              <div className="text-4xl md:text-5xl font-black text-brand-blue mb-2">50M+</div>
              <div className="text-slate-400 font-bold text-sm uppercase tracking-wider">Messages Daily</div>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={0.3} className="text-center px-4">
              <div className="text-4xl md:text-5xl font-black text-emerald-400 mb-2">100%</div>
              <div className="text-slate-400 font-bold text-sm uppercase tracking-wider">Encrypted</div>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={0.4} className="text-center px-4">
              <div className="text-4xl md:text-5xl font-black text-brand-yellow mb-2">0</div>
              <div className="text-slate-400 font-bold text-sm uppercase tracking-wider">Ads Displayed</div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="py-24 px-6 bg-slate-50 relative">
        <div className="container mx-auto max-w-4xl">
          <ScrollReveal direction="up">
            <div className="bg-white rounded-[2.5rem] p-8 md:p-16 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 text-center">
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-8">
                How It Started
              </h2>
              <div className="prose prose-lg text-slate-600 mx-auto text-left font-medium leading-relaxed space-y-6">
                <p>
                  Indoochat was born out of a simple observation: language should be a bridge, not a barrier.
                  In a diverse nation like India with 22 official languages and hundreds of dialects, and in a
                  highly globalized world, communication is often restricted to shared languages. We wanted
                  to change that.
                </p>
                <p>
                  Inspired by the simplicity of messaging platforms, we built Indoochat to integrate
                  instant translation right into the chat interface. A Hindi speaker can message a Tamil speaker, a Punjabi
                  speaker can talk to an Italian speaker, and everyone reads the conversation in their own native tongue.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CORE PILLARS BENTO */}
      <section className="py-24 px-6 bg-white relative">
        <div className="container mx-auto max-w-6xl">
          <ScrollReveal direction="up">
            <h2 className="text-3xl md:text-5xl font-extrabold text-center text-slate-900 mb-16">
              Our Core Pillars
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">

            {/* Pillar 1 */}
            <ScrollReveal direction="up" delay={0.1} className="h-full">
              <div className="bg-blue-50 rounded-[2rem] p-8 h-full border border-blue-100 flex flex-col group hover:-translate-y-1 transition-transform">
                <div className="w-14 h-14 bg-white text-brand-blue rounded-xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                  <ShieldCheck size={28} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Privacy First</h3>
                <p className="text-slate-600 font-medium leading-relaxed">
                  Every chat is end-to-end encrypted with the industry-standard Signal Protocol, and calls are encrypted in transit. Translation stays on your phone unless you choose Smart Mode, and we will never sell your data.
                </p>
              </div>
            </ScrollReveal>

            {/* Pillar 2 */}
            <ScrollReveal direction="up" delay={0.2} className="h-full">
              <div className="bg-green-50 rounded-[2rem] p-8 h-full border border-green-100 flex flex-col group hover:-translate-y-1 transition-transform">
                <div className="w-14 h-14 bg-white text-brand-green rounded-xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                  <MessageSquareText size={28} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Linguistic Inclusion</h3>
                <p className="text-slate-600 font-medium leading-relaxed">
                  We support 400+ languages, including all 22 scheduled Indian languages, to ensure no voice is left unheard. We prioritize translation accuracy and cultural nuance.
                </p>
              </div>
            </ScrollReveal>

            {/* Pillar 3 */}
            <ScrollReveal direction="up" delay={0.3} className="h-full">
              <div className="bg-yellow-50 rounded-[2rem] p-8 h-full border border-yellow-100 flex flex-col group hover:-translate-y-1 transition-transform">
                <div className="w-14 h-14 bg-white text-yellow-600 rounded-xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                  <Heart size={28} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">User Funded</h3>
                <p className="text-slate-600 font-medium leading-relaxed">
                  We are funded by optional premium features for businesses, meaning no advertising tracking, no data selling, ever. Our users are our customers, not our product.
                </p>
              </div>
            </ScrollReveal>

          </div>
        </div>
      </section>

      {/* MAKE IN INDIA INITIATIVE */}
      <section className="py-24 px-6 bg-slate-50 relative border-t border-slate-100">
        <div className="container mx-auto max-w-4xl text-center">
          <ScrollReveal direction="up">

            <div className="text-xl text-slate-600 mx-auto font-medium leading-relaxed mb-12 max-w-3xl">
              <p>
                Indoochat is a make in India Mobile Application with a unique idea of translation in 400+ languages domestic and international to encourage make in india app better than other international chat application Following in the footsteps of Prime Minister Narendra Modi’s Make in India initiative…
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-100 inline-flex flex-col text-left shadow-sm max-w-4xl w-full">
              <h3 className="text-xl font-bold text-slate-900 mb-6 border-b border-slate-100 pb-4">Company Details</h3>

              <div className="flex flex-col gap-6">
                <div>
                  <p className="text-sm text-slate-400 font-bold uppercase tracking-wider mb-1">Company Name</p>
                  <p className="text-slate-800 font-semibold text-lg md:text-xl whitespace-nowrap">Jai Shree Ram International Private Limited</p>
                </div>

                <div className="h-px bg-slate-100 w-full"></div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="md:col-span-1">
                    <p className="text-sm text-slate-400 font-bold uppercase tracking-wider mb-1">Address</p>
                    <p className="text-slate-800 font-medium">Tower B, 3rd Floor, Unitech CyberPark,<br />Sector 39, Gurugram, Haryana - 122003</p>
                  </div>

                  <div>
                    <p className="text-sm text-slate-400 font-bold uppercase tracking-wider mb-1">Email</p>
                    <a href="mailto:Indoochat@gmail.com" className="text-brand-green font-medium hover:underline block truncate">Indoochat@gmail.com</a>
                  </div>

                  <div>
                    <p className="text-sm text-slate-400 font-bold uppercase tracking-wider mb-1">Website</p>
                    <a href="https://Indoochat.com" target="_blank" rel="noopener noreferrer" className="text-brand-green font-medium hover:underline block truncate">Indoochat.com</a>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* TEAM / MADE IN INDIA */}
      <section className="py-24 px-6 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">

            <div className="flex-1">
              <ScrollReveal direction="right">
                <div className="relative w-full aspect-[4/3] rounded-[2rem] overflow-hidden border-4 border-slate-700 shadow-2xl">
                  {/* Placeholder for Team Image */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-brand-blue/40 to-brand-green/40 mix-blend-overlay"></div>
                  <img loading="lazy" decoding="async"
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                    alt="Indoochat Team"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-6 left-6 right-6 bg-slate-900/80 backdrop-blur-md p-4 rounded-xl border border-white/10 flex items-center gap-4">
                    <MapPin className="text-brand-green flex-shrink-0" />
                    <div>
                      <p className="font-bold text-white text-sm">Headquarters</p>
                      <p className="text-slate-400 text-xs">Unitech CyberPark, Gurugram, India</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            <div className="flex-1 text-center lg:text-left">
              <ScrollReveal direction="left">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800 text-brand-green font-bold text-sm mb-6 border border-slate-700">
                  <TrendingUp size={16} />
                  Building the Future
                </div>
                <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
                  Proudly Made in <span className="text-brand-green">India</span>
                </h2>
                <p className="text-lg text-slate-400 mb-8 leading-relaxed">
                  Developed by a passionate team of engineers, linguists, and security researchers based in Gurugram.
                  We believe in building world-class technology from India, designed to serve the entire global community.
                </p>
                <div className="flex flex-wrap justify-center lg:justify-start gap-6">
                  <div className="flex flex-col">
                    <span className="text-3xl font-bold text-white mb-1">10M+</span>
                    <span className="text-sm text-slate-400 font-semibold uppercase tracking-wider">Global Users</span>
                  </div>
                  <div className="w-px h-12 bg-slate-700"></div>
                  <div className="flex flex-col">
                    <span className="text-3xl font-bold text-white mb-1">24/7</span>
                    <span className="text-sm text-slate-400 font-semibold uppercase tracking-wider">Global Support</span>
                  </div>
                </div>
              </ScrollReveal>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};

export default AboutPage;
