import React from 'react';
import SectionHeading from '../components/ui/SectionHeading';
import LanguagePill from '../components/ui/LanguagePill';
import ScrollReveal from '../components/ui/ScrollReveal';

const LanguagesSection = () => {
  const col1 = [
    { flag: '🇮🇳', name: 'Hindi', speakers: '600M', colorClass: 'bg-blue-50' },
    { flag: '🇬🇧', name: 'English', speakers: '1.5B', colorClass: 'bg-green-50' },
    { flag: '🌐', name: 'Spanish', speakers: '480M', colorClass: 'bg-yellow-50' },
    { flag: '🇮🇳', name: 'Bengali', speakers: '270M', colorClass: 'bg-red-50' },
    { flag: '🇦🇪', name: 'Arabic', speakers: '420M', colorClass: 'bg-blue-50' },
    { flag: '🇫🇷', name: 'French', speakers: '300M', colorClass: 'bg-green-50' },
    { flag: '🇮🇳', name: 'Telugu', speakers: '95M', colorClass: 'bg-yellow-50' },
    { flag: '🇧🇷', name: 'Portuguese', speakers: '250M', colorClass: 'bg-red-50' },
    { flag: '🇩🇪', name: 'German', speakers: '130M', colorClass: 'bg-blue-50' },
    { flag: '🇮🇳', name: 'Tamil', speakers: '85M', colorClass: 'bg-green-50' },
  ];

  const col2 = [
    { flag: '🇮🇳', name: 'Marathi', speakers: '83M', colorClass: 'bg-green-50' },
    { flag: '🇯🇵', name: 'Japanese', speakers: '125M', colorClass: 'bg-yellow-50' },
    { flag: '🇮🇳', name: 'Gujarati', speakers: '60M', colorClass: 'bg-red-50' },
    { flag: '🇷🇺', name: 'Russian', speakers: '258M', colorClass: 'bg-blue-50' },
    { flag: '🇮🇳', name: 'Urdu', speakers: '230M', colorClass: 'bg-green-50' },
    { flag: '🇰🇷', name: 'Korean', speakers: '81M', colorClass: 'bg-yellow-50' },
    { flag: '🇮🇳', name: 'Kannada', speakers: '56M', colorClass: 'bg-red-50' },
    { flag: '🇮🇹', name: 'Italian', speakers: '67M', colorClass: 'bg-blue-50' },
    { flag: '🇮🇳', name: 'Odia', speakers: '38M', colorClass: 'bg-green-50' },
    { flag: '🇹🇷', name: 'Turkish', speakers: '88M', colorClass: 'bg-yellow-50' },
  ];

  // Duplicate for seamless loop
  const loopCol1 = [...col1, ...col1];
  const loopCol2 = [...col2, ...col2];

  return (
    <section id="languages" className="min-h-[100dvh] flex flex-col justify-center py-24 bg-[#F8F9FA] overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col lg:flex-row items-center gap-16">

          {/* Left Text */}
          <div className="flex-1 lg:pr-10">
            <ScrollReveal direction="left">
              <span className="inline-block mb-4 px-3 py-1 bg-gray-200 text-gray-800 text-sm font-semibold rounded-full">
                🗣️ 400+ Languages
              </span>
              <h2 className="font-heading font-bold text-[40px] md:text-[48px] leading-tight text-black mb-6">
                Break Every <br /> Language Barrier
              </h2>
              <p className="text-lg text-text-body mb-10 leading-relaxed">
                <span className="notranslate">Indoochat</span>'s AI-powered translation engine supports the widest language coverage of any messaging app. From Hindi to Hakka, from Tamil to Turkish — everyone can understand everyone.
              </p>

              <div className="space-y-8">
                <div>
                  <h4 className="font-bold text-lg text-black flex items-center gap-2 mb-3">
                    <span className="text-2xl"></span> Indian Languages (all 22 scheduled)
                  </h4>
                  <p className="text-sm text-text-body leading-relaxed">
                    Hindi, Bengali, Telugu, Marathi, Tamil, Urdu, Gujarati, Kannada, Odia, Malayalam, Punjabi, Assamese, Maithili, Santali, Kashmiri, Konkani, Sindhi, Dogri, Manipuri, Bodo + 70 more dialects can check on our app.
                  </p>
                </div>
                <div>
                  <h4 className="font-bold text-lg text-black flex items-center gap-2 mb-3">
                    <span className="text-2xl">🌍</span> International Languages (400+ in all)
                  </h4>
                  <p className="text-sm text-text-body leading-relaxed">
                    English, Spanish, French, Arabic, Portuguese, Russian, German, Japanese, Korean, Chinese, Italian, Dutch, Turkish, Vietnamese, Thai, Polish, Ukrainian, Indonesian, Swahili + 480 more can check on our app.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Scrolling Pills */}
          <div className="flex-1 w-full h-[600px] relative overflow-hidden flex gap-4 justify-center mask-image-y">
            {/* Top and Bottom Fades using CSS instead of mask-image for better compatibility if needed, but Tailwind doesn't have mask-image utility by default. We'll use absolute gradients */}
            <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-[#F8F9FA] to-transparent z-10 pointer-events-none"></div>
            <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-[#F8F9FA] to-transparent z-10 pointer-events-none"></div>

            <div className="flex flex-col gap-4 animate-scroll-up hover:[animation-play-state:paused] py-4">
              {loopCol1.map((pill, i) => (
                <LanguagePill key={`col1-${i}`} {...pill} />
              ))}
            </div>

            <div className="flex flex-col gap-4 animate-scroll-down hover:[animation-play-state:paused] py-4" style={{ transform: 'translateY(-50%)' }}>
              {loopCol2.map((pill, i) => (
                <LanguagePill key={`col2-${i}`} {...pill} />
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default LanguagesSection;
