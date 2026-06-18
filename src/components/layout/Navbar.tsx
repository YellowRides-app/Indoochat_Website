import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const effectiveIsScrolled = isScrolled || location.pathname !== '/';

  const navLinks = [
    { name: 'Features', to: '/features' },
    { name: 'Languages', to: '/#languages' },
    { name: 'Security', to: '/security' },
    { name: 'About Us', to: '/about' },
    { name: 'Contact Us', to: '/contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${effectiveIsScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm py-3'
          : 'bg-transparent py-5'
        }`}
    >
      <div className="container mx-auto px-6 max-w-7xl flex items-center justify-between">

        <Link to="/" className={`flex items-center gap-1 transition-transform duration-300 ${effectiveIsScrolled ? 'scale-95' : 'scale-100'}`}>
          <img src="/indoochatlogo.png" alt="Indoochat Logo" className="h-18 w-auto object-contain" />
          <span className="flex notranslate items-baseline font-bold tracking-tight">
            <span className="text-3xl flex">
              <span className="text-blue-600">I</span>
              <span className={`transition-colors duration-300 text-red-500`}>n</span>
              <span className="text-yellow-500">d</span>
              <span className="text-blue-600">o</span>
              <span className="text-blue-600">o</span>
            </span>
            <span className="text-lg flex ml-0.5">
              <span className="text-green-500">C</span>
              <span className="text-green-500">h</span>
              <span className="text-blue-600">a</span>
              <span className="text-blue-600">t</span>
            </span>
          </span>
        </Link>
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-6">
            {navLinks.map((link) => {
              const isActive = link.to.startsWith('/#')
                ? (location.pathname === '/' && location.hash === link.to.substring(1))
                : (location.pathname === link.to);

              return (
                <li key={link.name}>
                  <Link
                    to={link.to}
                    className={`text-[15px] transition-colors duration-300 border-b-2 py-1 ${isActive
                        ? 'text-blue-600 font-bold border-blue-600'
                        : effectiveIsScrolled
                          ? 'text-black hover:text-blue-600 font-medium border-transparent'
                          : 'text-white hover:text-blue-300 font-medium border-transparent'
                      }`}
                  >
                    {link.name}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link
            to="/#download"
            className={`px-6 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 transform hover:-translate-y-0.5 ${effectiveIsScrolled
                ? 'bg-black text-white hover:shadow-lg hover:opacity-95'
                : 'bg-white text-black hover:bg-slate-100'
              }`}
          >
            Download
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className={`md:hidden p-2 transition-colors duration-300 ${effectiveIsScrolled ? 'text-blue-600' : 'text-white'
            }`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-brand-blue/10 overflow-hidden shadow-xl"
          >
            <ul className="flex flex-col py-4 px-6 gap-4">
              {navLinks.map((link) => {
                const isActive = link.to.startsWith('/#')
                  ? (location.pathname === '/' && location.hash === link.to.substring(1))
                  : (location.pathname === link.to);

                return (
                  <li key={link.name}>
                    <Link
                      to={link.to}
                      className={`block text-lg py-2 border-b transition-colors duration-300 ${isActive
                          ? 'text-blue-600 font-bold border-blue-600'
                          : 'font-medium text-brand-blue border-brand-blue/5'
                        }`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {link.name}
                    </Link>
                  </li>
                );
              })}
              <li className="pt-2">
                <Link
                  to="/#download"
                  className="block text-center w-full bg-gradient-to-r from-brand-blue to-brand-green text-white px-6 py-3 rounded-full font-semibold text-lg"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Download App
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
