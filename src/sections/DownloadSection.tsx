import React from 'react';
import ScrollReveal from '../components/ui/ScrollReveal';
import { PLAY_STORE_URL } from '../data/storeLinks';

const DownloadSection = () => {
  return (
    <section id="download" className="min-h-[100dvh] flex flex-col justify-center relative py-24 bg-brand-green overflow-hidden">
      {/* Floating background bubbles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-white opacity-[0.05] rounded-full"
            style={{
              width: Math.random() * 200 + 50 + 'px',
              height: Math.random() * 200 + 50 + 'px',
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              transform: `translate(-50%, -50%)`,
              animation: `float ${Math.random() * 4 + 4}s ease-in-out infinite ${Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 max-w-4xl relative z-10 text-center">
        <ScrollReveal direction="up" className="flex flex-col items-center">

          <div className="inline-block mb-8">
            <img loading="lazy" decoding="async" src="/logo.webp" alt="Indoochat Logo" className="h-20 w-auto object-contain" />
          </div>

          <h2 className="font-heading font-bold text-4xl md:text-5xl text-white mb-6">
            Start Chatting in Your Language
          </h2>

          <p className="text-xl text-white/80 mb-12 max-w-2xl">
            Free chats and calls. No ads. No data selling. Just chat.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center w-full max-w-md mx-auto mb-8">
            {/* <a 
              href="https://play.google.com/store/apps/details?id=com.jaishreeraminternationalpvtltd.indoochat.indoochat"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-white text-brand-blue px-6 py-4 rounded-xl shadow-lg hover:scale-105 active:scale-95 transition-transform w-full"
            >
              <svg viewBox="0 0 512 512" className="w-8 h-8 text-black"  fill="currentColor">
                <path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z"/>
              </svg>
              <div className="text-left">
                <div className="text-[10px] text-black font-medium leading-none mb-1">GET IT ON</div>
                <div className="text-lg text-black font-bold leading-none">Google Play</div>
              </div>
            </a> */}

            <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 bg-[#13141a] text-white border border-transparent rounded-xl px-6 py-3 hover:bg-black active:scale-[0.98] transition-all duration-300 shadow-xl min-w-[200px]">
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

            <button className="flex items-center justify-center gap-3 bg-[#13141a] text-white border border-transparent rounded-xl px-6 py-3 hover:bg-black active:scale-[0.98] transition-all duration-300 shadow-xl min-w-[200px]">
              <svg className="w-6 h-6 flex-shrink-0 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M16.364 8.58399C16.331 10.963 18.423 11.764 18.456 11.778C18.431 11.859 18.136 12.871 17.433 13.897C16.824 14.785 16.185 15.666 15.19 15.688C14.218 15.711 13.893 15.12 12.81 15.12C11.727 15.12 11.355 15.666 10.429 15.711C9.45802 15.756 8.71802 14.764 8.10002 13.875C6.83002 12.046 5.86702 8.65399 7.16302 6.40299C7.80602 5.28599 8.94802 4.56099 10.183 4.53899C11.134 4.51599 12.032 5.16999 12.636 5.16999C13.238 5.16999 14.321 4.39899 15.463 4.44499C15.939 4.46799 17.279 4.63699 18.137 5.88599C18.065 5.92999 16.386 6.90799 16.364 8.58399ZM14.931 3.01199C15.467 2.36699 15.827 1.45599 15.728 0.544983C14.945 0.575983 13.987 1.06698 13.428 1.71198C12.929 2.27698 12.505 3.20898 12.627 4.10098C13.499 4.16798 14.394 3.65599 14.931 3.01199Z" />
              </svg>
              <div className="text-left select-none">
                <p className="text-[9px] font-bold text-gray-300 leading-none">Download on the</p>
                <p className="text-base font-bold text-white leading-none mt-1 tracking-tight">App Store</p>
              </div>
            </button>
          </div>

          <a
            href="https://web.indoochat.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-white/80 font-medium transition-colors"
          >
            Also available as a Web App →
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default DownloadSection;
