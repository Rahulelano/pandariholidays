import { useState } from 'react';
import { Clock3, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { contactInfo, logoUrl, whatsappUrl } from '../data/siteData';
import { NavigateFunction } from '../types';

interface HeaderProps {
  currentPath: string;
  onNavigate: NavigateFunction;
}

export function Header({ currentPath, onNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const handleNav = (to: string) => {
    closeMenu();
    onNavigate(to);
  };

  const isPackagesActive = currentPath === '/packages' || currentPath.startsWith('/packages/');

  return (
    <header className="site-header">
      <div className="topline">
        <div className="container topline-inner">
          <span>
            <Clock3 size={13} /> {contactInfo.experienceYears} years of journeys
          </span>
          <span className="topline-right">
            <Phone size={13} /> {contactInfo.phone}
            <span className="topline-divider" /> {contactInfo.gst}
          </span>
        </div>
      </div>
      <div className="container nav-wrap">
        <button className="brand" onClick={() => handleNav('/')} aria-label="Pandari Holidays home">
          <img src={logoUrl} alt="Pandari Holidays" />
          <span>
            Pandari <b>Holidays</b>
          </span>
        </button>
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <button
            className={currentPath === '/' ? 'active' : ''}
            onClick={() => handleNav('/')}
          >
            Home
          </button>
          <button
            className={currentPath === '/about' ? 'active' : ''}
            onClick={() => handleNav('/about')}
          >
            About
          </button>
          <button
            className={currentPath === '/services' ? 'active' : ''}
            onClick={() => handleNav('/services')}
          >
            Services
          </button>
          <button
            className={isPackagesActive ? 'active' : ''}
            onClick={() => handleNav('/packages')}
          >
            Packages
          </button>
          <button
            className={currentPath === '/gallery' ? 'active' : ''}
            onClick={() => handleNav('/gallery')}
          >
            Gallery
          </button>
          <button
            className={currentPath === '/contact' ? 'active' : ''}
            onClick={() => handleNav('/contact')}
          >
            Contact
          </button>
        </nav>
        <a
          className="nav-cta"
          href={whatsappUrl('Hello Pandari Holidays, I would like to plan a trip.')}
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={17} /> Plan a trip
        </a>
      </div>
    </header>
  );
}

