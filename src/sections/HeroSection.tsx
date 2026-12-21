import React from 'react';
import ScrollReveal from '../components/ui/ScrollReveal';
import LanguageSelector from '../components/ui/LanguageSelector';
import { motion } from 'framer-motion';
import { Star, Globe, Video, Lock, Send, Paperclip, Smile, Check, CheckCheck, Menu, MoreVertical, Phone, ArrowLeft } from 'lucide-react';
import { PLAY_STORE_URL } from '../data/storeLinks';

const HeroSection = () => {
  return (
    <>
      {/* ================= FIRST HERO SECTION - SPLIT LAYOUT ================= */}
      <section className="relative w-full min-h-screen bg-slate-900 pt-32 pb-16 px-6 overflow-hidden flex items-center">
        {/* Background Decorative Glows */}
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-blue-600/20 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-green-500/10 blur-[120px] pointer-events-none" />

        <div className="container mx-auto max-w-7xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">

            {/* LEFT COLUMN: TEXT CONTENT */}
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1">
              <ScrollReveal direction="up" delay={0.1}>
                <h1 className="font-extrabold text-white text-3xl sm:text-4xl md:text-5xl leading-[1.15] tracking-tight max-w-2xl drop-shadow-sm">
                  Make your friend break all the language barrier with Indoochat Globally
                  {/* <div className="flex flex-wrap justify-center lg:justify-start items-center gap-3 mt-3">
                    <span className="flex notranslate items-baseline font-bold bg-white/5 px-4 py-1.5 rounded-2xl border border-white/10 backdrop-blur-sm">
                      <span className="text-3xl sm:text-4xl flex">
                        <span className="text-blue-500">I</span>
                        <span className="text-red-500">n</span>
                        <span className="text-yellow-500">d</span>
                        <span className="text-blue-500">o</span>
                        <span className="text-blue-500">o</span>
                      </span>
                      <span className="text-base sm:text-lg flex ml-0.5">
                        <span className="text-green-500">C</span>
                        <span className="text-green-500">h</span>
                        <span className="text-blue-500">a</span>
                        <span className="text-blue-500">t</span>
                      </span>
                    </span>
                    <img
                      src="/indoochatlogo.webp"
                      alt="Indoochat Logo"
                      className="h-8 sm:h-10 w-auto object-contain mx-1 drop-shadow-md"
                    />
                    <span className="text-slate-300 font-bold text-xl sm:text-2xl ml-1">
                      globally 🌍
                    </span>
                  </div> */}
                </h1>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.2} className="mt-8">
                <p className="max-w-xl text-slate-300 text-sm sm:text-base md:text-lg font-medium leading-relaxed mb-8">
                  Get Auto Translated Messages In 400+ Languages, Including All 22 Indian Languages, Get It On.
                </p>

                <div className="inline-flex flex-col items-center lg:items-start max-w-full">
                  {/* Download Buttons */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
                    <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 bg-[#13141a] text-white border border-transparent rounded-xl px-6 py-3 hover:bg-black active:scale-[0.98] transition-all duration-300 shadow-xl w-full">
                      <svg className="w-6 h-6 flex-shrink-0" viewBox="0 0 466 512" fill="none">
                        <path fill="#EA4335" d="M199.9 237.8 1.4 470.17c7.22 24.57 30.16 41.81 55.8 41.81 11.16 0 20.93-2.79 29.3-8.37l244.16-139.46L199.9 237.8z" />
                        <path fill="#FBBC04" d="m433.91 205.1-104.65-60-111.61 110.22 113.01 108.83 104.64-58.6c18.14-9.77 30.7-29.3 30.7-50.23-1.4-20.93-13.95-40.46-32.09-50.22z" />
                        <path fill="#34A853" d="M199.42 273.45 329.27 145.1 87.9 8.37C79.53 2.79 68.36 0 57.2 0 30.7 0 6.98 18.14 1.4 41.86l198.02 231.59z" />
                        <path fill="#4285F4" d="M1.39 41.86C0 46.04 0 51.63 0 57.2v397.64c0 5.57 0 9.76 1.4 15.34l216.27-214.86L1.39 41.86z" />
                      </svg>
                      <div className="text-left select-none">
                        <p className="text-[9px] font-bold text-gray-300 uppercase tracking-wider leading-none">GET IT ON</p>
                        <p className="text-base font-bold text-white leading-none mt-1 tracking-tight">Google Play</p>
                      </div>
                    </a>
                    <button className="flex items-center justify-center gap-3 bg-[#13141a] text-white border border-transparent rounded-xl px-6 py-3 hover:bg-black active:scale-[0.98] transition-all duration-300 shadow-xl w-full">
                      <svg className="w-6 h-6 flex-shrink-0 text-white" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M16.364 8.58399C16.331 10.963 18.423 11.764 18.456 11.778C18.431 11.859 18.136 12.871 17.433 13.897C16.824 14.785 16.185 15.666 15.19 15.688C14.218 15.711 13.893 15.12 12.81 15.12C11.727 15.12 11.355 15.666 10.429 15.711C9.45802 15.756 8.71802 14.764 8.10002 13.875C6.83002 12.046 5.86702 8.65399 7.16302 6.40299C7.80602 5.28599 8.94802 4.56099 10.183 4.53899C11.134 4.51599 12.032 5.16999 12.636 5.16999C13.238 5.16999 14.321 4.39899 15.463 4.44499C15.939 4.46799 17.279 4.63699 18.137 5.88599C18.065 5.92999 16.386 6.90799 16.364 8.58399ZM14.931 3.01199C15.467 2.36699 15.827 1.45599 15.728 0.544983C14.945 0.575983 13.987 1.06698 13.428 1.71198C12.929 2.27698 12.505 3.20898 12.627 4.10098C13.499 4.16798 14.394 3.65599 14.931 3.01199Z" />
                      </svg>
                      <div className="text-left select-none">
                        <p className="text-[9px] font-bold text-gray-300 leading-none">Download on the</p>
                        <p className="text-base font-bold text-white leading-none mt-1 tracking-tight">App Store</p>
                      </div>
                    </button>
                  </div>

                  {/* Pills */}
                  <div className="mt-8 flex flex-wrap justify-center lg:justify-start gap-2.5">
                    {[
                      'Real-Time Translation',
                      '400+ Languages',
                      'Secure Messaging',
                      'Global Chat',
                    ].map((item, index) => (
                      <div
                        key={index}
                        className="px-4 py-1.5 rounded-full bg-slate-800/50 backdrop-blur-sm border border-slate-700 shadow-inner text-xs font-semibold text-slate-300"
                      >
                        {item}
                      </div>
                    ))}
                  </div>

                  {/* Make in India Logo */}
                  <div className="mt-6 flex justify-center w-full">
                    <img
                      src="/make-in-india.webp"
                      alt="Make in India"
                      className="h-20 sm:h-24 w-auto object-contain brightness-110 drop-shadow-[0_0_10px_rgba(255,255,255,0.25)]"
                    />
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* RIGHT COLUMN: IMAGE CARD */}
            <div className="w-full relative order-1 lg:order-2">
              <ScrollReveal direction="left" delay={0.15}>
                <div className="relative w-full aspect-[4/3] sm:aspect-[3/2] lg:aspect-[4/3] rounded-[2rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-[8px] border-slate-800/80 bg-slate-800 transform rotate-[-1deg] hover:rotate-0 transition-transform duration-500">
                  <img
                    src="/bg.webp"
                    width={1200}
                    height={800}
                    alt="Multilingual Friends Chatting"
                    className="w-full h-full object-cover"
                  />
                  {/* Subtle inner shadow for depth */}
                  <div className="absolute inset-0 shadow-[inset_0_0_20px_rgba(0,0,0,0.4)] pointer-events-none rounded-[1.5rem]" />
                </div>
              </ScrollReveal>
            </div>

          </div>
        </div>
      </section>

      {/* ================= SECOND HERO SECTION ================= */}
      <section className="relative bg-white pt-20 pb-16 lg:pt-28 lg:pb-24 overflow-hidden min-h-screen flex items-center">

        {/* Background glows */}
        <div
          className="absolute top-0 right-0 w-[700px] h-[700px] rounded-full opacity-30 -z-10"
          style={{
            background: 'radial-gradient(circle, rgba(26,115,232,0.15) 0%, transparent 70%)',
            transform: 'translate(30%, -20%)',
          }}
        />
        <div
          className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full opacity-20 -z-10"
          style={{
            background: 'radial-gradient(circle, rgba(52,168,83,0.15) 0%, transparent 70%)',
            transform: 'translate(-30%, 20%)',
          }}
        />

        <div className="container mx-auto px-6 max-w-7xl w-full">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

            {/* LEFT CONTENT */}
            <div className="flex-1 text-center lg:text-left">

              <ScrollReveal direction="up" delay={0}>
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-6">
                  <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 rounded-full px-4 py-2">
                    <motion.div
                      className="w-2 h-2 rounded-full bg-blue-600"
                      animate={{ opacity: [1, 0.3, 1], scale: [1, 1.4, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    <span className="text-xs font-semibold text-blue-600 tracking-wide">
                      World's most multilingual chat app
                    </span>
                  </div>
                  <LanguageSelector variant="light" />
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.1}>
                <h1
                  className="font-extrabold leading-[1.12] tracking-tight mb-5"
                  style={{ fontSize: 'clamp(36px, 5vw, 64px)' }}
                >
                  <span style={{ color: '#1A73E8' }}>Chat in
                    <br />

                    Any Language,

                    <br />
                    Anywhere

                  </span>
                </h1>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.2}>
                <p className="text-base lg:text-xl leading-relaxed mb-10 max-w-xl mx-auto lg:mx-0 text-slate-600">
                  Considering GenZ Specially Made This AI Integrated Mobile Application Operates In All 36 States Of India And 192 Countries WorldWide TO Make Friends and Chat Freely
                </p>

                {/* Download Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 mb-10 justify-center lg:justify-start">
                  <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 bg-[#13141a] text-white border border-transparent rounded-xl px-5 py-2.5 hover:bg-black active:scale-[0.98] transition-all duration-200 shadow-md min-w-[185px]">
                    <svg className="w-6 h-6 flex-shrink-0" viewBox="0 0 466 512" fill="none">
                      {/* Red */}
                      <path fill="#EA4335" d="M199.9 237.8 1.4 470.17c7.22 24.57 30.16 41.81 55.8 41.81 11.16 0 20.93-2.79 29.3-8.37l244.16-139.46L199.9 237.8z" />
                      {/* Yellow */}
                      <path fill="#FBBC04" d="m433.91 205.1-104.65-60-111.61 110.22 113.01 108.83 104.64-58.6c18.14-9.77 30.7-29.3 30.7-50.23-1.4-20.93-13.95-40.46-32.09-50.22z" />
                      {/* Green */}
                      <path fill="#34A853" d="M199.42 273.45 329.27 145.1 87.9 8.37C79.53 2.79 68.36 0 57.2 0 30.7 0 6.98 18.14 1.4 41.86l198.02 231.59z" />
                      {/* Blue */}
                      <path fill="#4285F4" d="M1.39 41.86C0 46.04 0 51.63 0 57.2v397.64c0 5.57 0 9.76 1.4 15.34l216.27-214.86L1.39 41.86z" />
                    </svg>
                    <div className="text-left select-none">
                      <p className="text-[10px] font-medium text-gray-300 uppercase tracking-wider leading-none">GET IT ON</p>
                      <p className="text-lg font-semibold text-white leading-none mt-1 tracking-normal">Google Play</p>
                    </div>
                  </a>
                  <button className="flex items-center justify-center gap-3 bg-[#13141a] text-white border border-transparent rounded-xl px-5 py-2.5 hover:bg-black active:scale-[0.98] transition-all duration-200 shadow-md min-w-[185px]">
                    <svg className="w-6 h-6 flex-shrink-0 text-white" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M16.364 8.58399C16.331 10.963 18.423 11.764 18.456 11.778C18.431 11.859 18.136 12.871 17.433 13.897C16.824 14.785 16.185 15.666 15.19 15.688C14.218 15.711 13.893 15.12 12.81 15.12C11.727 15.12 11.355 15.666 10.429 15.711C9.45802 15.756 8.71802 14.764 8.10002 13.875C6.83002 12.046 5.86702 8.65399 7.16302 6.40299C7.80602 5.28599 8.94802 4.56099 10.183 4.53899C11.134 4.51599 12.032 5.16999 12.636 5.16999C13.238 5.16999 14.321 4.39899 15.463 4.44499C15.939 4.46799 17.279 4.63699 18.137 5.88599C18.065 5.92999 16.386 6.90799 16.364 8.58399ZM14.931 3.01199C15.467 2.36699 15.827 1.45599 15.728 0.544983C14.945 0.575983 13.987 1.06698 13.428 1.71198C12.929 2.27698 12.505 3.20898 12.627 4.10098C13.499 4.16798 14.394 3.65599 14.931 3.01199Z" />
                    </svg>
                    <div className="text-left select-none">
                      <p className="text-[10px] font-medium text-gray-300 leading-none">Download on the</p>
                      <p className="text-lg font-semibold text-white leading-none mt-1 tracking-normal">App Store</p>
                    </div>
                  </button>
                </div>

                {/* Avatars and Rating */}
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 mb-10 justify-center lg:justify-start">
                  <div className="flex -space-x-3">
                    <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold border-2 border-white text-sm relative z-50">R</div>
                    <div className="w-10 h-10 rounded-full bg-green-500 text-white flex items-center justify-center font-bold border-2 border-white text-sm relative z-40">P</div>
                    <div className="w-10 h-10 rounded-full bg-yellow-500 text-white flex items-center justify-center font-bold border-2 border-white text-sm relative z-30">A</div>
                    <div className="w-10 h-10 rounded-full bg-red-500 text-white flex items-center justify-center font-bold border-2 border-white text-sm relative z-20">S</div>
                    <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold border-2 border-white text-sm relative z-10">M</div>
                  </div>
                  <div className="text-center sm:text-left">
                    <p className="text-base text-slate-500">
                      <span className="text-green-600 font-bold">10M+ users</span> already chatting across languages
                    </p>
                    <div className="flex items-center justify-center sm:justify-start gap-1 text-yellow-400 mt-1">
                      <Star size={16} fill="currentColor" />
                      <span className="text-slate-600 font-medium text-sm ml-1">4.9/5</span>
                    </div>
                  </div>
                </div>

                {/* Feature Pills */}
                <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                  <div className="bg-white border border-slate-200 rounded-full px-4 py-2.5 text-sm font-medium text-slate-600 flex items-center gap-2 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)]">
                    <div className="w-2 h-2 rounded-full bg-blue-500"></div> 22 Indian languages
                  </div>
                  <div className="bg-white border border-slate-200 rounded-full px-4 py-2.5 text-sm font-medium text-slate-600 flex items-center gap-2 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)]">
                    <div className="w-2 h-2 rounded-full bg-green-500"></div> 400+ languages in all
                  </div>
                  <div className="bg-white border border-slate-200 rounded-full px-4 py-2.5 text-sm font-medium text-slate-600 flex items-center gap-2 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)]">
                    <div className="w-2 h-2 rounded-full bg-yellow-500"></div> Instant translation
                  </div>
                  <div className="bg-white border border-slate-200 rounded-full px-4 py-2.5 text-sm font-medium text-slate-600 flex items-center gap-2 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)]">
                    <div className="w-2 h-2 rounded-full bg-red-500"></div> E2E encrypted
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* RIGHT COLUMN: PHONE & BADGES */}
            <div className="relative w-full max-w-[340px] mx-auto lg:mx-0 lg:ml-auto mt-12 lg:mt-0">

              {/* Floating Badges */}
              <div className="absolute -left-12 sm:-left-32 lg:-left-48 top-20 z-20 flex flex-col gap-8 hidden sm:flex">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] p-3 pr-6 flex items-center gap-3 border border-slate-100"
                >
                  <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-500">
                    <Globe size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-blue-600">Live Translation</p>
                    <p className="text-xs text-slate-500 font-medium">Instant in chat</p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                  className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] p-3 pr-6 flex items-center gap-3 border border-slate-100"
                >
                  <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-500">
                    <Video size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-green-600">HD Video Calls</p>
                    <p className="text-xs text-slate-500 font-medium">Free forever</p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                  className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] p-3 pr-6 flex items-center gap-3 border border-slate-100"
                >
                  <div className="w-10 h-10 rounded-full bg-yellow-50 flex items-center justify-center text-yellow-500">
                    <Lock size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-yellow-500">E2E Encrypted</p>
                    <p className="text-xs text-slate-500 font-medium">Signal Protocol</p>
                  </div>
                </motion.div>
              </div>

              {/* PHONE MOCKUP */}
              <ScrollReveal direction="left" delay={0.2}>
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="rounded-[40px] overflow-hidden shadow-2xl relative z-10 bg-white"
                  style={{
                    width: '100%',
                    border: '8px solid #1a2535',
                  }}
                >
                  {/* Top Notch */}
                  <div className="flex items-center justify-center pt-2 pb-1 bg-[#1a2535]">
                    <div className="w-16 h-1.5 rounded-full bg-[#0d1625]" />
                  </div>

                  {/* App Header */}
                  <div className="bg-[#1A73E8] px-4 py-3 text-white flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <ArrowLeft size={20} className="opacity-80 cursor-pointer" />
                      <div className="relative ml-1">
                        <div className="w-9 h-9 rounded-full bg-blue-400 flex items-center justify-center font-bold text-white border border-blue-300">
                          K
                        </div>
                        <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-400 border-2 border-[#1A73E8] rounded-full"></div>
                      </div>
                      <div className="ml-1">
                        <h3 className="font-bold text-sm leading-tight">Kavayansh Gautam</h3>
                        <p className="text-[10px] text-blue-100 font-medium">online now</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 opacity-90">
                      <Phone size={16} fill="currentColor" className="cursor-pointer" />
                      <Video size={18} fill="currentColor" className="cursor-pointer" />
                      <MoreVertical size={18} className="cursor-pointer" />
                    </div>
                  </div>

                  {/* Chat Area */}
                  <div className="bg-[#E5DDD5] px-3 py-4 flex flex-col gap-3 relative min-h-[420px] text-sm">
                    {/* Background Pattern */}
                    <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '16px 16px' }}></div>

                    {/* Incoming Msg */}
                    <div className="flex flex-col items-start max-w-[85%] relative z-10">
                      <div className="bg-white rounded-2xl rounded-tl-sm px-3 py-2 shadow-sm text-slate-800">
                        Hello! How are you?
                      </div>
                      <span className="text-[9px] text-slate-500 mt-0.5 ml-1 font-medium">9:41 AM</span>
                    </div>

                    {/* Outgoing Msg */}
                    <div className="flex flex-col items-end self-end max-w-[85%] relative z-10">
                      <div className="bg-[#DCF8C6] rounded-2xl rounded-tr-sm px-3 py-2 shadow-sm text-slate-800">
                        I'm great! Kya haal hai? 🙏
                      </div>
                      <div className="flex items-center gap-1 mt-0.5 mr-1">
                        <span className="text-[9px] text-slate-500 font-medium">9:42 AM</span>
                        <CheckCheck size={12} className="text-blue-500" />
                      </div>
                    </div>

                    {/* Incoming Msg with Translation */}
                    <div className="flex flex-col items-start max-w-[85%] relative z-10 mt-1">
                      <div className="bg-white rounded-2xl rounded-tl-sm px-3 py-2 shadow-sm text-slate-800">
                        मैं वी वधिया हाँ! कल्ल मिलांगे?
                      </div>
                      {/* Translation Box */}
                      <div className="bg-blue-50 border border-blue-100 rounded-xl rounded-tl-sm px-3 py-2 mt-1 shadow-sm w-full">
                        <p className="text-[12px] text-blue-600 font-medium leading-tight">
                          Translated • I'm great too! Meet tomorrow?
                        </p>
                      </div>
                      <span className="text-[9px] text-slate-500 mt-0.5 ml-1 font-medium">9:42 AM</span>
                    </div>

                    {/* Outgoing Msg */}
                    <div className="flex flex-col items-end self-end max-w-[85%] relative z-10 mt-1">
                      <div className="bg-[#DCF8C6] rounded-2xl rounded-tr-sm px-3 py-2 shadow-sm text-slate-800">
                        Bilkul! 👍 Kaafi amazing hai yeh app
                      </div>
                      <div className="flex items-center gap-1 mt-0.5 mr-1">
                        <span className="text-[9px] text-slate-500 font-medium">9:43 AM</span>
                        <CheckCheck size={12} className="text-blue-500" />
                      </div>
                    </div>

                    {/* Incoming Msg with Translation */}
                    <div className="flex flex-col items-start max-w-[85%] relative z-10 mt-1">
                      <div className="bg-white rounded-2xl rounded-tl-sm px-3 py-2 shadow-sm text-slate-800 leading-snug">
                        ஆமாம்! இது மிகவும்<br />அருமை! 🌟
                      </div>
                      <div className="bg-blue-50 border border-blue-100 rounded-xl rounded-tl-sm px-3 py-2 mt-1 shadow-sm w-full">
                        <p className="text-[12px] text-blue-600 font-medium leading-tight">
                          Translated • Yes! This is amazing!
                        </p>
                      </div>
                      <span className="text-[9px] text-slate-500 mt-0.5 ml-1 font-medium">9:43 AM</span>
                    </div>

                  </div>

                  {/* Bottom Input Bar */}
                  <div className="bg-[#F0F2F5] px-2 py-2 flex items-center gap-2">
                    <Smile size={24} className="text-slate-500 cursor-pointer hover:text-slate-600" />
                    <div className="flex-1 bg-white rounded-full px-4 py-2 flex items-center justify-between shadow-sm border border-slate-200">
                      <span className="text-slate-400 text-sm">Type a message...</span>
                      <Paperclip size={18} className="text-slate-400 cursor-pointer hover:text-slate-600" />
                    </div>
                    <div className="w-10 h-10 rounded-full bg-[#1A73E8] flex items-center justify-center text-white cursor-pointer shadow-md hover:bg-blue-700 transition flex-shrink-0">
                      <Send size={16} className="ml-0.5" />
                    </div>
                  </div>

                </motion.div>
              </ScrollReveal>
            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default HeroSection;