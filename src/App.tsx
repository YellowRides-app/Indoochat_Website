import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HeroSection from './sections/HeroSection';
import StatsSection from './sections/StatsSection';
// import StatsSection from './sections/StatsSection';
import TranslationSection from './sections/TranslationSection';
import LanguagesSection from './sections/LanguagesSection';
import MessagingSection from './sections/MessagingSection';
import VideoCallsAnimatedSection from './sections/VideoCallsAnimatedSection';
import DownloadSection from './sections/DownloadSection';
import DesktopAppSection from './sections/DesktopAppSection';
import GroupsSection from './sections/GroupsSection';
import BusinessSection from './sections/BusinessSection';

// Page Imports
const FeaturesPage = lazy(() => import('./pages/FeaturesPage'));
const FeatureDetailPage = lazy(() => import('./pages/FeatureDetailPage'));
const SecurityPage = lazy(() => import('./pages/SecurityPage'));
const FAQPage = lazy(() => import('./pages/FAQPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage'));
const PrivacyFeaturesPage = lazy(() => import('./pages/PrivacyFeaturesPage'));
const DeleteAccountPage = lazy(() => import('./pages/DeleteAccountPage'));
const TermsPage = lazy(() => import('./pages/TermsPage'));
const RefundPolicyPage = lazy(() => import('./pages/RefundPolicyPage'));
const PricingPage = lazy(() => import('./pages/PricingPage'));
const CareersPage = lazy(() => import('./pages/CareersPage'));
const BlogPage = lazy(() => import('./pages/BlogPage'));
const RoadmapPage = lazy(() => import('./pages/RoadmapPage'));
const WhatsNewPage = lazy(() => import('./pages/WhatsNewPage'));
const PartnersPage = lazy(() => import('./pages/PartnersPage'));
const PressPage = lazy(() => import('./pages/PressPage'));
const CookiePolicyPage = lazy(() => import('./pages/CookiePolicyPage'));
const JoinCallPage = lazy(() => import('./pages/JoinCallPage'));

// Scroll Helper
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    } else {
      const id = hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [pathname, hash]);

  return null;
}

// Home Component wrapping landing page sections
const HomePage = () => {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <TranslationSection />
      <VideoCallsAnimatedSection />
      <LanguagesSection />
      <MessagingSection />
      {/* <TestimonialsSection /> */}
      <GroupsSection />
      <BusinessSection />
      <DesktopAppSection />
      <DownloadSection />
    </>
  );
};

function App() {
  return (
    <MotionConfig reducedMotion="user">
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen bg-white font-body selection:bg-brand-blue selection:text-white flex flex-col justify-between">
        <div>
          <Navbar />
          <main>
            <Suspense fallback={<div className="min-h-[60vh]" />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/features" element={<FeaturesPage />} />
              <Route path="/features/:featureId" element={<FeatureDetailPage />} />
              <Route path="/security" element={<SecurityPage />} />
              <Route path="/faq" element={<FAQPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/privacy" element={<PrivacyPolicyPage />} />
              <Route path="/privacy-features" element={<PrivacyFeaturesPage />} />
              <Route path="/delete-account" element={<DeleteAccountPage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="/refund-policy" element={<RefundPolicyPage />} />
              <Route path="/pricing" element={<PricingPage />} />
              <Route path="/careers" element={<CareersPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/roadmap" element={<RoadmapPage />} />
              <Route path="/whats-new" element={<WhatsNewPage />} />
              <Route path="/partners" element={<PartnersPage />} />
              <Route path="/press" element={<PressPage />} />
              <Route path="/cookie-policy" element={<CookiePolicyPage />} />
              <Route path="/call/:code" element={<JoinCallPage />} />
            </Routes>
            </Suspense>
          </main>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
