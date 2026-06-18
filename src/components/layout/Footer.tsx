import React from 'react';
import { Link } from 'react-router-dom';
import { Twitter, Instagram, Linkedin, Youtube } from 'lucide-react';

const Footer = () => {
  const [currentLang, setCurrentLang] = React.useState('en');

  React.useEffect(() => {
    const getLangFromCookie = () => {
      const match = document.cookie.match(/googtrans=\/[^/]+\/([^;]+)/);
      if (match) return match[1];
      const simpleMatch = document.cookie.match(/googtrans=\/([^;]+)/);
      if (simpleMatch) {
        const val = simpleMatch[1];
        return val.includes('/') ? val.split('/').pop() || 'en' : val;
      }
      return 'en';
    };

    // Initialize with cookie value
    setCurrentLang(getLangFromCookie());

    const interval = setInterval(() => {
      const googleSelect = document.querySelector('.goog-te-combo') as HTMLSelectElement;
      if (googleSelect && googleSelect.value) {
        if (currentLang !== googleSelect.value) {
          setCurrentLang(googleSelect.value);
        }
      } else {
        const cookieLang = getLangFromCookie();
        if (currentLang !== cookieLang) {
          setCurrentLang(cookieLang);
        }
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [currentLang]);

  return (
    <footer className="bg-dark-bg text-white pt-16 pb-8 border-t border-gray-800">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">

          {/* Column 1 - Brand */}
          <div>
            <div className="bg-white p-3 rounded-2xl inline-block shadow-sm mb-4">
              <img src="/logo.png" alt="Indoochat Logo" className="h-16 w-16 object-contain" />
            </div>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              The world's most multilingual chat app. Experience borderless conversations with powerful, real-time chat translation across 600+ languages.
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
              <li><Link to="/cookie-policy" className="text-gray-400 hover:text-white transition-colors text-sm">Cookie Policy</Link></li>
              <li><Link to="/#security" className="text-gray-400 hover:text-white transition-colors text-sm">Security</Link></li>
              <li><Link to="/privacy" className="text-gray-400 hover:text-white transition-colors text-sm">GDPR</Link></li>
              <li><Link to="/privacy" className="text-gray-400 hover:text-white transition-colors text-sm">Data Deletion</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-gray-400 text-sm">
            © {new Date().getFullYear()} <span className="notranslate">IndooChat</span>. Made with ❤️ in India.
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-400">IN Proudly made in India · 🌍 Serving the world</span>
            <select
              className="bg-gray-800 text-white text-sm border-none rounded-md px-3 py-1.5 outline-none cursor-pointer notranslate"
              value={currentLang}
              onChange={(e) => {
                const newLang = e.target.value;
                setCurrentLang(newLang);
                const selectField = document.querySelector('.goog-te-combo') as HTMLSelectElement;
                if (selectField) {
                  selectField.value = newLang;
                  selectField.dispatchEvent(new Event('change'));
                }
                document.cookie = `googtrans=/en/${newLang}; path=/`;
              }}
            >
              <option value="ar">Arabic (العربية)</option>
              <option value="bn">Bengali (বাংলা)</option>
              <option value="zh-CN">Chinese (中文)</option>
              <option value="en">English (English)</option>
              <option value="fr">French (Français)</option>
              <option value="de">German (Deutsch)</option>
              <option value="gu">Gujarati (ગુજરાતી)</option>
              <option value="hi">Hindi (हिन्दी)</option>
              <option value="ja">Japanese (日本語)</option>
              <option value="kn">Kannada (ಕನ್ನಡ)</option>
              <option value="ko">Korean (한국어)</option>
              <option value="ml">Malayalam (മലയാളം)</option>
              <option value="mr">Marathi (मराठी)</option>
              <option value="pa">Punjabi (ਪੰਜਾਬੀ)</option>
              <option value="ru">Russian (Русский)</option>
              <option value="es">Spanish (Español)</option>
              <option value="ta">Tamil (தமிழ்)</option>
              <option value="te">Telugu (తెలుగు)</option>
              <option value="ur">Urdu (اردو)</option>
            </select>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
