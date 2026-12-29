import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { StickyMobileCTA } from './components/layout/StickyMobileCTA';

const Home = lazy(() => import('./pages/Home'));
const Stories = lazy(() => import('./pages/Stories'));
const Films = lazy(() => import('./pages/Films'));
const Services = lazy(() => import('./pages/Services'));
const Collections = lazy(() => import('./pages/Collections'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const PrintShop = lazy(() => import('./pages/PrintShop'));
const ClientLogin = lazy(() => import('./pages/ClientLogin'));
const OnlineAlbum = lazy(() => import('./pages/OnlineAlbum'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function PageFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-ivory">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-ink/20 border-t-vermilion" />
    </div>
  );
}

function AppShell() {
  const { pathname } = useLocation();
  const isPortalPage = pathname === '/client-login' || pathname === '/online-album';

  return (
    <div className={`flex min-h-screen flex-col ${isPortalPage ? '' : 'pb-16 md:pb-0'}`}>
      {!isPortalPage && <Navbar />}
      <div className="flex-1">
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/stories" element={<Stories />} />
            <Route path="/films" element={<Films />} />
            <Route path="/services" element={<Services />} />
            <Route path="/collections" element={<Collections />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/print-shop" element={<PrintShop />} />
            <Route path="/client-login" element={<ClientLogin />} />
            <Route path="/online-album" element={<OnlineAlbum />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </Suspense>
      </div>
      {!isPortalPage && <Footer />}
      {!isPortalPage && <StickyMobileCTA />}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppShell />
    </BrowserRouter>
  );
}
