import { MessageCircle } from 'lucide-react';
import { whatsappUrl } from '../data/siteData';

export function FloatingWhatsApp() {
  return (
    <a
      className="floating-whatsapp"
      href={whatsappUrl()}
      target="_blank"
      rel="noreferrer"
      aria-label="Book on WhatsApp"
    >
      <MessageCircle size={23} />
      <span>Book on WhatsApp</span>
    </a>
  );
}

