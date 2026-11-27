import { useEffect, useState } from 'react';
import { getPackageBySlug } from './data/packages';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { PackagesPage } from './pages/PackagesPage';
import { PackageDetailPage } from './pages/PackageDetailPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsConditionsPage } from './pages/TermsConditionsPage';
import { GalleryPage } from './pages/GalleryPage';
import { AdminPage } from './pages/AdminPage';

function navigate(path: string) {
  window.history.pushState({}, '', path);
  window.dispatchEvent(new PopStateEvent('popstate'));
  window.scrollTo(0, 0);
}

export function App() {
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    const onPop = () => {
      setPath(window.location.pathname);
      window.scrollTo(0, 0);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const handleNavigate = (to: string) => {
    navigate(to);
  };

  const renderCurrentPage = () => {
    if (path.startsWith('/packages/')) {
      const slug = path.split('/')[2];
      const packageData = getPackageBySlug(slug);
      if (packageData) {
        return <PackageDetailPage data={packageData} onNavigate={handleNavigate} />;
      }
      return <PackagesPage onNavigate={handleNavigate} />;
    }

    switch (path) {
      case '/about':
        return <AboutPage onNavigate={handleNavigate} />;
      case '/services':
        return <ServicesPage onNavigate={handleNavigate} />;
      case '/packages':
        return <PackagesPage onNavigate={handleNavigate} />;
      case '/gallery':
        return <GalleryPage onNavigate={handleNavigate} />;
      case '/contact':
        return <ContactPage onNavigate={handleNavigate} />;
      case '/privacy-policy':
      case '/privacypolicy':
        return <PrivacyPolicyPage onNavigate={handleNavigate} />;
      case '/terms-conditions':
      case '/terms-and-conditions':
      case '/terms':
      case '/termsconditions':
        return <TermsConditionsPage onNavigate={handleNavigate} />;
      case '/':
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  if (path === '/admin' || path.startsWith('/admin/')) {
    return <AdminPage />;
  }

  return (
    <div className="app-shell">
      <Header currentPath={path} onNavigate={handleNavigate} />
      <main key={path}>
        {renderCurrentPage()}
      </main>
      <Footer onNavigate={handleNavigate} />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
