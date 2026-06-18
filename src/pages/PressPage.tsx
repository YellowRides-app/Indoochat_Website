import React from 'react';
import ScrollReveal from '../components/ui/ScrollReveal';

const PressPage = () => {
  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <div className="container mx-auto px-6 max-w-4xl">
        <ScrollReveal direction="up">
          <span className="inline-block px-4 py-1.5 rounded-full border border-red-200 text-brand-red bg-red-50 font-semibold text-sm mb-6">
            Media Relations
          </span>
          <h1 className="font-heading font-extrabold text-[48px] text-text-primary leading-tight mb-8">
            Press <span className="text-gradient-brand">Kit</span>
          </h1>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.1}>
          <div className="prose prose-lg text-text-body leading-relaxed space-y-6">
            <p>
              Welcome to the Indoochat Pressroom. Below you can find resources, official branding materials, logos,
              and contact lines for media inquiries.
            </p>

            <h2 className="font-heading font-bold text-2xl text-text-primary mt-10 mb-4">
              Branding Assets
            </h2>
            <p>
              Download high-resolution official logos, icons, application interface mockups, and typography guidelines.
              Please do not alter brand color coordinates during publication.
            </p>

            <button className="bg-brand-blue text-white font-bold py-3 px-6 rounded-xl hover:bg-blue-700 transition-colors inline-block mt-2">
              Download Media Kit (.ZIP)
            </button>

            <h2 className="font-heading font-bold text-2xl text-text-primary mt-10 mb-4">
              Contact Media Support
            </h2>
            <p>
              If you are a journalist and have queries regarding our localization studies, metrics, or announcements,
              write directly to <strong className="text-text-primary">press@Indoochat.com</strong>.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
};

export default PressPage;
