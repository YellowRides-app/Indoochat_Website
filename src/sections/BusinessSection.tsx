import React from 'react';
import { Link } from 'react-router-dom';
import ScrollReveal from '../components/ui/ScrollReveal';
import { ArrowUpRight, Search, ShoppingCart, MoreVertical, MapPin, Plus } from 'lucide-react';

const BusinessSection = () => {
  return (
    <section className="py-32 bg-slate-50 relative overflow-hidden">
      {/* Decorative background blurs */}
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-brand-yellow/10 rounded-full blur-[100px] -translate-x-1/3 translate-y-1/3 pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-32">

          {/* Left: Content */}
          <div className="flex-1 text-center lg:text-left">
            <ScrollReveal direction="right">
              <h2 className="font-heading font-extrabold text-4xl md:text-5xl lg:text-5xl text-slate-900 leading-tight mb-6 lg:whitespace-nowrap">
                Scale your business, advertise <br className="hidden lg:block" />
                your product with <span className="inline-block">
                  <span className="text-[#4285F4]">I</span>
                  <span className="text-[#EA4335]">n</span>
                  <span className="text-[#FBBC04]">d</span>
                  <span className="text-[#4285F4]">o</span>
                  <span className="text-[#4285F4]">o</span>
                  <span className="text-[#34A853]">C</span>
                  <span className="text-[#34A853]">h</span>
                  <span className="text-[#4285F4]">a</span>
                  <span className="text-[#4285F4]">t</span>
                </span>
              </h2>
              <p className="text-xl text-slate-600 mb-8 leading-relaxed font-medium max-w-lg mx-auto lg:mx-0">
                Indoochat Business empowers you to reach customers locally and globally. Showcase your product catalog, process orders instantly, and build lasting customer relationships—all within their favorite chat app.
              </p>

              <Link to="/features" className="inline-flex items-center gap-2 font-bold text-slate-900 border-b-2 border-slate-900 pb-1 hover:text-brand-green hover:border-brand-green transition-colors">
                Learn more <ArrowUpRight size={18} />
              </Link>
            </ScrollReveal>
          </div>

          {/* Right: CSS Mobile Mockup */}
          <div className="flex-1 w-full relative perspective-1000 flex justify-center lg:justify-end mt-20 lg:mt-0">
            <ScrollReveal direction="left" className="relative z-10 w-full max-w-[320px]">

              {/* Phone Frame */}
              <div className="bg-white rounded-[3rem] shadow-[0_30px_60px_rgba(0,0,0,0.1)] border-[8px] border-slate-100 h-[650px] flex flex-col overflow-hidden relative">

                {/* Status Bar */}
                <div className="h-12 bg-[#0F9D58] flex items-center justify-between px-6 text-[10px] font-bold text-white z-20 relative">
                  <span>12:00</span>
                  <div className="flex gap-1.5 items-center">
                    <div className="w-4 h-3 bg-white rounded-sm"></div>
                    <div className="w-3 h-3 rounded-full bg-white"></div>
                  </div>
                </div>

                {/* Header */}
                <div className="bg-[#0F9D58] px-4 pb-4 flex items-center justify-between text-white z-20 relative">
                  <div className="flex items-center gap-4">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                    <span className="font-bold text-lg">Catalog</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <Search size={18} />
                    <ShoppingCart size={18} />
                    <MoreVertical size={18} />
                  </div>
                </div>

                {/* Main Content Scroll Area */}
                <div className="flex-1 bg-white flex flex-col overflow-y-auto relative z-10 pb-6">

                  {/* Store Banner */}
                  <div className="relative h-40 bg-slate-800 flex items-center justify-center overflow-hidden">
                    <img loading="lazy" decoding="async" src="https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Grocery" className="absolute inset-0 w-full h-full object-cover opacity-40" />
                    <div className="relative z-10 text-center text-white px-4">
                      <h3 className="font-bold text-xl mb-1 flex items-center justify-center gap-1">
                        Blinkit Grocery Shop <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" /></svg>
                      </h3>
                      <p className="text-[10px] opacity-90 max-w-[200px] mx-auto">10 minute delivery for a world of grocery shopping. Shop from over 10,000 products.</p>
                    </div>
                  </div>

                  {/* Delivery Location */}
                  <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-100">
                    <MapPin size={18} className="text-brand-green" />
                    <div>
                      <p className="text-sm font-bold text-slate-800">Deliver to 122002</p>
                      <p className="text-[10px] text-slate-500">Tap to change pincode</p>
                    </div>
                  </div>

                  {/* Categories */}
                  <div className="px-4 py-4 border-b border-slate-100">
                    <div className="flex justify-between items-center mb-3">
                      <h4 className="font-bold text-sm text-slate-900">Categories</h4>
                      <span className="text-xs text-brand-green font-bold cursor-pointer">See all</span>
                    </div>
                    <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                      {['Vegetables', 'Dairy & Bakery', 'Snacks', 'Beverages'].map((cat, i) => (
                        <div key={i} className="flex flex-col items-center gap-1 flex-shrink-0">
                          <div className={`w-16 h-16 rounded-xl flex items-center justify-center overflow-hidden shadow-sm border border-slate-100 ${i === 0 ? 'bg-green-50' : i === 1 ? 'bg-yellow-50' : i === 2 ? 'bg-orange-50' : 'bg-blue-50'}`}>
                            <span className="text-2xl">{i === 0 ? '🥦' : i === 1 ? '🥛' : i === 2 ? '🍿' : '🧃'}</span>
                          </div>
                          <span className="text-[10px] font-semibold text-slate-700">{cat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Top Deals */}
                  <div className="px-4 py-4">
                    <div className="flex justify-between items-center mb-4">
                      <h4 className="font-bold text-sm text-slate-900">Top Deals</h4>
                      <span className="text-xs text-brand-green font-bold cursor-pointer">See all</span>
                    </div>

                    <div className="space-y-4">
                      {/* Product 1 */}
                      <div className="flex items-center gap-3 bg-white">
                        <div className="w-16 h-16 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center overflow-hidden p-2">
                          <img loading="lazy" decoding="async" src="https://images.unsplash.com/photo-1590004953392-5aba2e72269a?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80" alt="Almonds" className="w-full h-full object-contain mix-blend-multiply" />
                        </div>
                        <div className="flex-1">
                          <h5 className="font-bold text-sm text-slate-800">Premium Almonds</h5>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="font-bold text-slate-900 text-sm">₹369.00</span>
                            <span className="text-xs text-slate-400 line-through">₹390.00</span>
                          </div>
                        </div>
                        <button className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-brand-green hover:bg-green-50 transition-colors">
                          <Plus size={16} />
                        </button>
                      </div>

                      {/* Product 2 */}
                      <div className="flex items-center gap-3 bg-white">
                        <div className="w-16 h-16 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center overflow-hidden p-2">
                          <img loading="lazy" decoding="async" src="https://images.unsplash.com/photo-1626808642875-0aa545481fd5?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80" alt="Maggi" className="w-full h-full object-contain mix-blend-multiply" />
                        </div>
                        <div className="flex-1">
                          <h5 className="font-bold text-sm text-slate-800">Maggi 2-Min Noodles</h5>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="font-bold text-slate-900 text-sm">₹135.00</span>
                            <span className="text-xs text-slate-400 line-through">₹150.00</span>
                          </div>
                        </div>
                        <button className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-brand-green hover:bg-green-50 transition-colors">
                          <Plus size={16} />
                        </button>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </ScrollReveal>
          </div>

        </div>
      </div>
    </section>
  );
};

export default BusinessSection;
