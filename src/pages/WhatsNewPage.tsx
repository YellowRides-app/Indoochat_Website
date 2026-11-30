import React from 'react';
import ScrollReveal from '../components/ui/ScrollReveal';
import { Rocket, Zap, HardDrive, Sparkles } from 'lucide-react';

const WhatsNewPage = () => {
  const updates = [
    {
      version: 'v1.4.0',
      date: 'May 2026',
      title: 'Group Chat Auto-Translation',
      desc: 'Group members can now receive automatic translation for messages sent in multiple different regional dialects without toggling options. Powered by our latest neural engine.',
      icon: <Sparkles size={20} />,
      color: 'text-brand-blue bg-blue-50 border-blue-200'
    },
    {
      version: 'v1.3.5',
      date: 'April 2026',
      title: 'WebRTC Calls Optimization',
      desc: 'Latency optimized by 25% under weak network configurations (2G/3G connectivity in rural zones). Improved adaptive bitrate for video calls.',
      icon: <Zap size={20} />,
      color: 'text-brand-yellow bg-yellow-50 border-yellow-200'
    },
    {
      version: 'v1.3.0',
      date: 'March 2026',
      title: 'Offline Translation Model Integration',
      desc: 'Introduced direct support for major Indian dialects offline. Download packs directly in setting settings for seamless translation without internet.',
      icon: <HardDrive size={20} />,
      color: 'text-brand-green bg-green-50 border-green-200'
    }
  ];

  return (
    <div className="pt-32 pb-32 bg-slate-50 min-h-screen font-body overflow-hidden">

      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-blue/5 rounded-full blur-[120px] -z-10 pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-4xl relative z-10">

        {/* Header */}
        <ScrollReveal direction="up" className="text-center md:text-left mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-100 text-brand-blue bg-blue-50 font-semibold text-sm mb-6 shadow-sm">
            <Rocket size={16} />
            Release Notes
          </div>
          <h1 className="font-heading font-extrabold text-5xl md:text-6xl text-slate-900 leading-tight mb-6">
            What's <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-brand-green">New</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl font-medium">
            Stay up to date with the latest features, improvements, and fixes we've brought to Indoochat.
          </p>
        </ScrollReveal>

        {/* Timeline */}
        <div className="relative border-l-[3px] border-slate-200 ml-4 md:ml-8 space-y-16">
          {updates.map((update, idx) => (
            <div key={idx} className="relative pl-8 md:pl-16">

              {/* Timeline Dot/Icon */}
              <ScrollReveal direction="up" delay={idx * 0.1}>
                <div className={`absolute -left-[22px] top-0 w-10 h-10 rounded-full flex items-center justify-center border-4 border-slate-50 shadow-sm ${update.color}`}>
                  {update.icon}
                </div>
              </ScrollReveal>

              {/* Update Card */}
              <ScrollReveal direction="left" delay={idx * 0.1 + 0.1}>
                <div className="bg-white p-8 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] border border-slate-100 transition-all group hover:-translate-y-1">

                  <div className="flex flex-wrap gap-4 items-center mb-6">
                    <span className={`font-heading font-extrabold text-sm px-4 py-1.5 rounded-full border ${update.color}`}>
                      {update.version}
                    </span>
                    <span className="text-sm text-slate-400 font-bold uppercase tracking-wider">
                      {update.date}
                    </span>
                  </div>

                  <h3 className="font-heading font-extrabold text-2xl md:text-3xl text-slate-900 mb-4 group-hover:text-brand-blue transition-colors">
                    {update.title}
                  </h3>

                  <p className="text-lg text-slate-600 leading-relaxed font-medium">
                    {update.desc}
                  </p>

                </div>
              </ScrollReveal>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default WhatsNewPage;
