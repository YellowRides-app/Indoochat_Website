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

  // An open mobile menu is a white panel, so the bar above it turns solid white too.
  const effectiveIsScrolled = isScrolled || mobileMenuOpen || location.pathname !== '/';

  const navLinks = [
    { name: 'Features', to: '/features' },
    { name: 'Languages', to: '/#languages' },
    { name: 'Security', to: '/security' },
    { name: 'About Us', to: '/about' },
    { name: 'Contact Us', to: '/contact' },
  ];

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${effectiveIsScrolled
          ? `${mobileMenuOpen ? 'bg-white' : 'bg-white/95 backdrop-blur-md'} shadow-sm`
          : 'bg-transparent'
        }`}
    >
      <div className={`container mx-auto px-6 max-w-7xl flex items-center justify-between transition-all duration-300 ${effectiveIsScrolled ? 'py-3' : 'py-5'}`}>

        <Link to="/" className={`flex items-center transition-transform duration-300 ${effectiveIsScrolled ? 'scale-95' : 'scale-100'}`}>
          <img src="/logo.webp" alt="Indoochat Logo" className="h-12 md:h-14 w-auto object-contain" />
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
