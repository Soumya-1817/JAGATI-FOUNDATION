import React, { useEffect } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ScrollProgressBar } from './components/MotionPrimitives';
import { EXPO_OUT } from './components/motionConfig';
import { HomePage } from './pages/HomePage';
import { WhoWeArePage } from './pages/WhoWeArePage';
import { ProgrammesPage } from './pages/ProgrammesPage';
import { ProgrammeDetailPage } from './pages/ProgrammeDetailPage';
import { NewsRoomPage } from './pages/NewsRoomPage';
import { GalleryPage } from './pages/GalleryPage';
import { WorkWithUsPage } from './pages/WorkWithUsPage';
import { ContactPage } from './pages/ContactPage';
import { DonatePage } from './pages/DonatePage';
import { LegalPage } from './pages/LegalPage';

const ScrollManager: React.FC = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [pathname, hash]);
  return null;
};

const AnimatedRoutes: React.FC = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={location.pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.25, ease: EXPO_OUT }}
        className="relative z-0 isolate flex-1"
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/who-we-are" element={<WhoWeArePage />} />
          <Route path="/programmes" element={<ProgrammesPage />} />
          <Route path="/programmes/:slug" element={<ProgrammeDetailPage />} />
          <Route path="/news-room" element={<NewsRoomPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/work-with-us" element={<WorkWithUsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/donate" element={<DonatePage />} />
          <Route path="/privacy-policy" element={<LegalPage mode="privacy" />} />
          <Route
            path="/terms-and-conditions"
            element={<LegalPage mode="terms" />}
          />
          <Route path="/cookies-policy" element={<LegalPage mode="cookies" />} />

          {/* Legacy route redirects so every original URL continues working */}
          <Route path="/our-vision" element={<Navigate to="/who-we-are#vision-mission" replace />} />
          <Route path="/our-mission" element={<Navigate to="/who-we-are#vision-mission" replace />} />
          <Route path="/our-core-values" element={<Navigate to="/who-we-are#values-approach" replace />} />
          <Route path="/our-approach" element={<Navigate to="/who-we-are#values-approach" replace />} />
          <Route path="/our-board-of-trustees" element={<Navigate to="/who-we-are#trustees" replace />} />
          <Route path="/our-team" element={<Navigate to="/who-we-are#team" replace />} />
          <Route path="/our-news-room" element={<Navigate to="/news-room" replace />} />
          <Route path="/ready-to-drive-inclusive-development-across-india" element={<Navigate to="/news-room?article=ready-to-drive-inclusive-development" replace />} />
          <Route path="/promoting-mushroom-cultivation-for-sustainable-livelihoods" element={<Navigate to="/news-room?article=mushroom-cultivation-gajapati" replace />} />
          <Route path="/partnership" element={<Navigate to="/work-with-us?track=partnership" replace />} />
          <Route path="/volunteer" element={<Navigate to="/work-with-us?track=volunteer" replace />} />
          <Route path="/internship" element={<Navigate to="/work-with-us?track=internship" replace />} />
          <Route path="/contact-us" element={<Navigate to="/contact" replace />} />
          <Route path="/donate-us" element={<Navigate to="/donate" replace />} />
          <Route path="/jagati-livelihoods-and-economic-development-initiatives-j-ledi" element={<Navigate to="/programmes/j-ledi" replace />} />
          <Route path="/jagati-climate-resilience-initiatives-j-cri" element={<Navigate to="/programmes/j-cri" replace />} />
          <Route path="/jagati-food-nutrition-and-health-initiatives-j-fnhi" element={<Navigate to="/programmes/j-fnhi" replace />} />
          <Route path="/jagati-women-empowerment-initiatives-j-wei" element={<Navigate to="/programmes/j-wei" replace />} />
          <Route path="/jagati-rights-institutions-and-governance-initiatives-j-rigi" element={<Navigate to="/programmes/j-rigi" replace />} />
          <Route path="/jagati-environment-and-disaster-resilience-initiatives-j-edri" element={<Navigate to="/programmes/j-edri" replace />} />
          <Route path="/jagati-research-knowledge-and-policy-engagement-initiatives-j-rkpei" element={<Navigate to="/programmes/j-rkpei" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  );
};

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <ScrollManager />
        <ScrollProgressBar />
        <div className="min-h-screen flex flex-col bg-surface text-ink">
          <Navbar />
          <AnimatedRoutes />
          <Footer />
          <FloatingWhatsApp />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
