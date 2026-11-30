import React from 'react';
import { ChevronDown } from 'lucide-react';

const LANGUAGES = [
  { value: 'ar', label: 'Arabic (العربية)' },
  { value: 'bn', label: 'Bengali (বাংলা)' },
  { value: 'zh-CN', label: 'Chinese (中文)' },
  { value: 'en', label: 'English (English)' },
  { value: 'fr', label: 'French (Français)' },
  { value: 'de', label: 'German (Deutsch)' },
  { value: 'gu', label: 'Gujarati (ગુજરાતી)' },
  { value: 'hi', label: 'Hindi (हिन्दी)' },
  { value: 'ja', label: 'Japanese (日本語)' },
  { value: 'kn', label: 'Kannada (ಕನ್ನಡ)' },
  { value: 'ko', label: 'Korean (한국어)' },
  { value: 'ml', label: 'Malayalam (മലയാളം)' },
  { value: 'mr', label: 'Marathi (मराठी)' },
  { value: 'pa', label: 'Punjabi (ਪੰਜਾਬੀ)' },
  { value: 'ru', label: 'Russian (Русский)' },
  { value: 'es', label: 'Spanish (Español)' },
  { value: 'ta', label: 'Tamil (தமிழ்)' },
  { value: 'te', label: 'Telugu (తెలుగు)' },
  { value: 'ur', label: 'Urdu (اردو)' },
];

function getLangFromCookie(): string {
  const match = document.cookie.match(/googtrans=\/[^/]+\/([^;]+)/);
  if (match) return match[1];
  const simpleMatch = document.cookie.match(/googtrans=\/([^;]+)/);
  if (simpleMatch) {
    const val = simpleMatch[1];
    return val.includes('/') ? val.split('/').pop() || 'en' : val;
  }
  return 'en';
}

interface LanguageSelectorProps {
  variant?: 'dark' | 'light';
}

/**
 * Shared language selector synced with Google Translate and the googtrans cookie.
 */
const LanguageSelector: React.FC<LanguageSelectorProps> = ({ variant = 'dark' }) => {
  const [currentLang, setCurrentLang] = React.useState('en');

  React.useEffect(() => {
    setCurrentLang(getLangFromCookie());

    const interval = setInterval(() => {
      const googleSelect = document.querySelector('.goog-te-combo') as HTMLSelectElement;
      const nextLang = googleSelect?.value || getLangFromCookie();
      setCurrentLang((prev) => (prev !== nextLang ? nextLang : prev));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newLang = e.target.value;
    setCurrentLang(newLang);
    const selectField = document.querySelector('.goog-te-combo') as HTMLSelectElement;
    if (selectField) {
      selectField.value = newLang;
      selectField.dispatchEvent(new Event('change'));
    }
    document.cookie = `googtrans=/en/${newLang}; path=/`;
  };

  const containerClass =
    variant === 'light'
      ? 'inline-flex items-center gap-1.5 bg-blue-50 border border-blue-200 rounded-full px-3.5 py-1.5'
      : 'inline-flex items-center gap-1.5 bg-gray-800 border border-gray-700 rounded-md px-3 py-1.5';

  const labelClass =
    variant === 'light'
      ? 'text-xs font-bold text-red-600 whitespace-nowrap'
      : 'text-sm font-bold text-red-400 whitespace-nowrap';

  const selectClass =
    variant === 'light'
      ? 'appearance-none bg-transparent text-green-600 text-xs font-bold pr-5 outline-none cursor-pointer notranslate'
      : 'appearance-none bg-transparent text-green-400 text-sm font-semibold pr-6 outline-none cursor-pointer notranslate';

  const iconClass =
    variant === 'light'
      ? 'w-3.5 h-3.5 text-green-600 pointer-events-none absolute right-0 top-1/2 -translate-y-1/2'
      : 'w-4 h-4 text-green-400 pointer-events-none absolute right-0 top-1/2 -translate-y-1/2';

  return (
    <div className={containerClass}>
      <span className={labelClass}>Select your language:</span>
      <div className="relative inline-flex items-center">
        <select className={selectClass} value={currentLang} onChange={handleChange}>
          {LANGUAGES.map((lang) => (
            <option key={lang.value} value={lang.value} className="bg-white text-slate-900">
              {lang.label}
            </option>
          ))}
        </select>
        <ChevronDown className={iconClass} />
      </div>
    </div>
  );
};

export default LanguageSelector;

