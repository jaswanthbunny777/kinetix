import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { Layout } from './components/Layout';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { SmoothScrollProvider } from './components/motion/SmoothScrollProvider';
import { ImageModalProvider } from './components/ImageModalProvider';
import { HomePage } from './pages/HomePage';

const VehicleDetailPage = lazy(() =>
  import('./pages/VehicleDetailPage').then((m) => ({
    default: m.VehicleDetailPage,
  }))
);
const ComparePage = lazy(() =>
  import('./pages/ComparePage').then((m) => ({ default: m.ComparePage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);

const RouteFallback: React.FC = () => (
  <div className="flex min-h-[75vh] items-center justify-center bg-[#08090B]">
    <div className="flex flex-col items-center gap-3">
      <div className="h-px w-24 bg-[#3B82F6] animate-pulse" />
      <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#9CA3AF]">
        Loading
      </span>
    </div>
  </div>
);

const AnimatedRoutes: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [location.pathname, location.hash]);

  return (
    <div className="flex min-h-screen flex-col bg-[#08090B] text-[#E8EAED]">
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <Layout>
                <HomePage />
              </Layout>
            }
          />
          <Route
            path="/vehicles/:slug"
            element={
              <Layout>
                <Suspense fallback={<RouteFallback />}>
                  <VehicleDetailPage />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/compare"
            element={
              <Layout>
                <Suspense fallback={<RouteFallback />}>
                  <ComparePage />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/contact"
            element={
              <Layout>
                <Suspense fallback={<RouteFallback />}>
                  <ContactPage />
                </Suspense>
              </Layout>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
      <Footer />
    </div>
  );
};

export const App: React.FC = () => {
  const [showLoader, setShowLoader] = useState(true);

  const handleLoaderComplete = useCallback(() => {
    setShowLoader(false);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        <ImageModalProvider>
          <BrowserRouter>
            <LoadingScreen isVisible={showLoader} onComplete={handleLoaderComplete} />
            <AnimatedRoutes />
          </BrowserRouter>
        </ImageModalProvider>
      </SmoothScrollProvider>
    </MotionConfig>
  );
};

export default App;
