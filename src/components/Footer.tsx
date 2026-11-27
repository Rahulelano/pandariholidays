import { Sparkles } from 'lucide-react';
import { contactInfo, logoUrl, whatsappUrl } from '../data/siteData';
import { NavigateFunction } from '../types';

interface FooterProps {
  onNavigate: NavigateFunction;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        {/* Col 1: Brand & Bio */}
        <div className="footer-col footer-brand">
          <button className="brand footer-logo" onClick={() => onNavigate('/')}>
            <img src={logoUrl} alt="Pandari Holidays" />
            <span>
              Pandari <b>Holidays</b>
            </span>
          </button>
          <p>
            Thoughtful journeys. Dependable travel.
            <br />
            Spiritual yatras &amp; luxury coach hire with {contactInfo.experienceYears}+ years of trust.
          </p>
        </div>

        {/* Col 2: Explore */}
        <div className="footer-col footer-links-col">
          <span>Explore</span>
          <div className="footer-links-list">
            <button onClick={() => onNavigate('/')}>Home</button>
            <button onClick={() => onNavigate('/about')}>About us</button>
            <button onClick={() => onNavigate('/services')}>Services</button>
            <button onClick={() => onNavigate('/packages')}>Packages</button>
            <button onClick={() => onNavigate('/gallery')}>Gallery</button>
          </div>
        </div>

        {/* Col 3: Quick Links */}
        <div className="footer-col footer-quicklinks-col">
          <span>Quick Links</span>
          <div className="footer-links-list">
            <button onClick={() => onNavigate('/privacy-policy')}>Privacy Policy</button>
            <button onClick={() => onNavigate('/terms-conditions')}>Terms &amp; Conditions</button>
            <button onClick={() => onNavigate('/contact')}>Contact Us</button>
            <a href={whatsappUrl('Hello Pandari Holidays, I would like to book a tour or bus.')} target="_blank" rel="noreferrer">
              Quick WhatsApp Enquiry
            </a>
          </div>
        </div>

        {/* Col 4: Contact & Address */}
        <div className="footer-col footer-contact-col">
          <span>Contact</span>
          <div className="footer-contact-list">
            <a href={`tel:${contactInfo.phoneRaw}`}>{contactInfo.phone}</a>
            <a href={whatsappUrl()} target="_blank" rel="noreferrer">
              WhatsApp us
            </a>
            <button onClick={() => onNavigate('/contact')}>Visit our office</button>
            <p className="footer-address">{contactInfo.address}</p>
          </div>
        </div>
      </div>

      {/* Footer Bottom Bar */}
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Pandari Holidays. All rights reserved.</span>
        <div className="footer-bottom-legal">
          <button onClick={() => onNavigate('/privacy-policy')}>Privacy Policy</button>
          <span className="footer-bottom-sep">•</span>
          <button onClick={() => onNavigate('/terms-conditions')}>Terms &amp; Conditions</button>
        </div>
        <span>
          Made for the road ahead <Sparkles size={14} />
        </span>
      </div>
    </footer>
  );
}

export default Footer;
