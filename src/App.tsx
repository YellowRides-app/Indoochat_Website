import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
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
import FeaturesPage from './pages/FeaturesPage';
import FeatureDetailPage from './pages/FeatureDetailPage';
import SecurityPage from './pages/SecurityPage';
import FAQPage from './pages/FAQPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import PrivacyFeaturesPage from './pages/PrivacyFeaturesPage';
import DeleteAccountPage from './pages/DeleteAccountPage';
import TermsPage from './pages/TermsPage';
import CareersPage from './pages/CareersPage';
import BlogPage from './pages/BlogPage';
import RoadmapPage from './pages/RoadmapPage';
import WhatsNewPage from './pages/WhatsNewPage';
import PartnersPage from './pages/PartnersPage';
import PressPage from './pages/PressPage';
import CookiePolicyPage from './pages/CookiePolicyPage';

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
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen bg-white font-body selection:bg-brand-blue selection:text-white flex flex-col justify-between">
        <div>
          <Navbar />
          <main>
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
              <Route path="/careers" element={<CareersPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/roadmap" element={<RoadmapPage />} />
              <Route path="/whats-new" element={<WhatsNewPage />} />
              <Route path="/partners" element={<PartnersPage />} />
              <Route path="/press" element={<PressPage />} />
              <Route path="/cookie-policy" element={<CookiePolicyPage />} />
            </Routes>
          </main>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
