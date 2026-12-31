import React from 'react';
import { Link } from 'react-router-dom';
import { Twitter, Instagram, Linkedin, Youtube } from 'lucide-react';
import LanguageSelector from '../ui/LanguageSelector';

const Footer = () => {
  return (
    <footer className="bg-dark-bg text-white pt-16 pb-8 border-t border-gray-800">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">

          {/* Column 1 - Brand */}
          <div>
            <div className="inline-block mb-4">
              <img loading="lazy" decoding="async" src="/logo.webp" alt="Indoochat Logo" className="h-14 w-auto object-contain" />
            </div>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              The world's most multilingual chat app. Experience borderless conversations with powerful, real-time chat translation across 400+ languages.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-300 hover:bg-brand-blue hover:text-white transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-300 hover:bg-brand-red hover:text-white transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-300 hover:bg-brand-blue hover:text-white transition-colors">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-300 hover:bg-brand-red hover:text-white transition-colors">
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {/* Column 2 - Product */}
          <div>
            <h4 className="font-bold text-lg mb-4 text-white">Product</h4>
            <ul className="space-y-3">
              <li><Link to="/#features" className="text-gray-400 hover:text-white transition-colors text-sm">Features</Link></li>
              <li><Link to="/#download" className="text-gray-400 hover:text-white transition-colors text-sm">Download Android</Link></li>
              <li><Link to="/#download" className="text-gray-400 hover:text-white transition-colors text-sm">Download iOS</Link></li>
              <li><Link to="/#download" className="text-gray-400 hover:text-white transition-colors text-sm">Web App</Link></li>
              <li><Link to="/pricing" className="inline-block pointer-coarse:py-3 text-gray-400 hover:text-white transition-colors text-sm">Pricing</Link></li>
              <li><Link to="/whats-new" className="text-gray-400 hover:text-white transition-colors text-sm">What's New</Link></li>
              <li><Link to="/roadmap" className="text-gray-400 hover:text-white transition-colors text-sm">Roadmap</Link></li>
            </ul>
          </div>

          {/* Column 3 - Company */}
          <div>
            <h4 className="font-bold text-lg mb-4 text-white">Company</h4>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-gray-400 hover:text-white transition-colors text-sm">About Us</Link></li>
              <li><Link to="/blog" className="text-gray-400 hover:text-white transition-colors text-sm">Blog</Link></li>
              <li><Link to="/faq" className="text-gray-400 hover:text-white transition-colors text-sm">FAQ</Link></li>
              <li><Link to="/careers" className="text-gray-400 hover:text-white transition-colors text-sm">Careers</Link></li>
              <li><Link to="/press" className="text-gray-400 hover:text-white transition-colors text-sm">Press Kit</Link></li>
              <li><Link to="/partners" className="text-gray-400 hover:text-white transition-colors text-sm">Partners</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white transition-colors text-sm">Contact Us</Link></li>
            </ul>
          </div>

          {/* Column 4 - Legal */}
          <div>
            <h4 className="font-bold text-lg mb-4 text-white">Legal & Privacy</h4>
            <ul className="space-y-3">
              <li><Link to="/privacy" className="text-gray-400 hover:text-white transition-colors text-sm">Privacy Policy</Link></li>
              <li><Link to="/terms" className="text-gray-400 hover:text-white transition-colors text-sm">Terms of Service</Link></li>
              <li><Link to="/refund-policy" className="inline-block pointer-coarse:py-3 text-gray-400 hover:text-white transition-colors text-sm">Refund &amp; Cancellation</Link></li>
              <li><Link to="/cookie-policy" className="text-gray-400 hover:text-white transition-colors text-sm">Cookie Policy</Link></li>
              <li><Link to="/#security" className="text-gray-400 hover:text-white transition-colors text-sm">Security</Link></li>
              <li><Link to="/privacy" className="text-gray-400 hover:text-white transition-colors text-sm">GDPR</Link></li>
              <li><Link to="/delete-account" className="text-gray-400 hover:text-white transition-colors text-sm">Data Deletion</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-gray-400 text-sm">
            © {new Date().getFullYear()} <span className="notranslate">IndooChat</span>. Made with ❤️ in India.
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <span className="text-sm text-gray-400">IN Proudly made in India · 🌍 Serving the world</span>
            <LanguageSelector variant="dark" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
