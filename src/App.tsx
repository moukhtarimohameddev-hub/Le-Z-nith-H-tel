import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { I18nProvider, useTranslations } from './i18n/I18nContext';
import { Navigation } from './components/layout/Navigation';
import { Footer } from './components/layout/Footer';
import { SmoothScroll } from './components/ui/SmoothScroll';
import { HomePage } from './pages/HomePage';
import { RoomsPage } from './pages/RoomsPage';
import { DiningPage } from './pages/DiningPage';
import { WellnessPage } from './pages/WellnessPage';
import { MeetingsPage } from './pages/MeetingsPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';
import { ReservationPage } from './pages/ReservationPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AppShell() {
  const tCommon = useTranslations('common');

  return (
    <BrowserRouter>
      <ScrollToTop />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:top-4 focus:start-4 focus:px-4 focus:py-2 focus:bg-white focus:text-navy focus:border focus:border-navy"
      >
        {tCommon('skipToContent')}
      </a>
      <SmoothScroll>
        <div className="min-h-screen flex flex-col bg-ivory text-charcoal">
          <Navigation />
          <main id="main-content" className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/rooms" element={<RoomsPage />} />
              <Route path="/dining" element={<DiningPage />} />
              <Route path="/wellness" element={<WellnessPage />} />
              <Route path="/meetings" element={<MeetingsPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/reservation" element={<ReservationPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </SmoothScroll>
    </BrowserRouter>
  );
}

export default function App() {
  return (
    <I18nProvider>
      <AppShell />
    </I18nProvider>
  );
}
