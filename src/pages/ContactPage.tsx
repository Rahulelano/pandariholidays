import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { CalendarDays, Clock3, FileText, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { contactInfo, images, whatsappUrl } from '../data/siteData';
import { NavigateFunction } from '../types';
import { SEO } from '../components/SEO';
import { PageHero } from '../components/PageHero';
import { SectionIntro } from '../components/SectionIntro';

interface ContactPageProps {
  onNavigate?: NavigateFunction;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    destination: '',
    passengers: '25 Seater Bus',
    travelDate: '',
  });

  const contactSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': 'https://pandariholidays.in/contact',
    name: 'Pandari Holidays Bangalore',
    image: 'https://pandariholidays.in/wp-content/uploads/2026/04/cropped-New-Project-18.png',
    telephone: contactInfo.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '288B, 9th Main, Manjunatha Nagar, Basaveshwaranagar',
      addressLocality: 'Bangalore',
      addressRegion: 'Karnataka',
      postalCode: '560010',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '12.9856',
      longitude: '77.5381',
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '07:00',
      closes: '22:00',
    },
  };

  const handleQuickEnquiry = (e: FormEvent) => {
    e.preventDefault();
    const text = `Hello Pandari Holidays, my name is ${formData.name || 'a customer'}. I would like an estimate for ${formData.destination || 'a tour package'}.\nVehicle required: ${formData.passengers}\nEstimated travel date: ${formData.travelDate || 'Flexible'}\nContact number: ${formData.phone || 'N/A'}`;
    window.open(whatsappUrl(text), '_blank');
  };

  const contactItems = [
    {
      type: 'link' as const,
      href: `tel:${contactInfo.phoneRaw}`,
      label: 'Call us',
      value: contactInfo.phone,
      icon: <Phone size={19} />,
      aria: 'Call Pandari Holidays directly',
    },
    {
      type: 'link' as const,
      href: whatsappUrl('Hello Pandari Holidays, I would like to inquire about booking a tour package.'),
      target: '_blank',
      label: 'WhatsApp',
      value: 'Chat with our team',
      icon: <MessageCircle size={19} />,
      aria: 'Chat with Pandari Holidays on WhatsApp',
    },
    {
      type: 'div' as const,
      label: 'Our office',
      value: contactInfo.address,
      icon: <MapPin size={19} />,
    },
    {
      type: 'div' as const,
      label: 'Operating Hours',
      value: 'Monday to Sunday: 7:00 AM – 10:00 PM',
      icon: <Clock3 size={19} />,
    },
    {
      type: 'div' as const,
      label: 'Commercial Registration',
      value: `${contactInfo.gst} · 20+ Years Trusted Service`,
      icon: <FileText size={19} />,
    },
  ];

  return (
    <>
      <SEO
        title="Contact Pandari Holidays | Travel Agency in Basaveshwaranagar, Bangalore"
        description="Contact Pandari Holidays Bangalore for bus rental quotations, spiritual tour packages, or custom itinerary planning. Call +91 98444 88843 or visit our Basaveshwaranagar office."
        keywords="Contact Pandari Holidays, travel agency in Basaveshwaranagar Bangalore, bus rental contact number Bangalore, tour booking Bangalore"
        canonicalPath="/contact"
        schema={contactSchema}
      />

      <PageHero
        eyebrow="Come say hello"
        title={
          <>
            Let’s make your
            <br />
            <em>next trip happen.</em>
          </>
        }
        image={images.hero}
        breadcrumbs={[{ label: 'Contact Us' }]}
        onNavigate={onNavigate}
      />

      <section className="section contact-section">
        <div className="container contact-grid">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <SectionIntro
              eyebrow="Get in touch"
              title="We would love to help you."
              copy="Share a few details about your trip and our team will get back to you."
            />

            <div className="contact-details">
              {contactItems.map((item, idx) => {
                if (item.type === 'link') {
                  return (
                    <motion.a
                      key={item.label}
                      href={item.href}
                      target={item.target}
                      rel={item.target ? 'noreferrer' : undefined}
                      aria-label={item.aria}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: idx * 0.08 }}
                      whileHover={{ x: 6 }}
                    >
                      <span className="contact-icon">{item.icon}</span>
                      <span>
                        <small>{item.label}</small>
                        <strong>{item.value}</strong>
                      </span>
                    </motion.a>
                  );
                }
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    whileHover={{ x: 6 }}
                  >
                    <span className="contact-icon">{item.icon}</span>
                    <span>
                      <small>{item.label}</small>
                      <strong>{item.value}</strong>
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Interactive Fast WhatsApp Quote Form */}
          <motion.div
            className="contact-panel"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="contact-panel-top">
              <CalendarDays size={24} />
              <span>Start planning today</span>
            </div>
            <h3>
              Your next story
              <br />
              <em>is waiting.</em>
            </h3>
            <p>
              For package bookings, bus hire or a custom itinerary, message us directly and we’ll
              help you take the first step.
            </p>

            <form onSubmit={handleQuickEnquiry} className="quick-enquiry-form">
              <input
                type="text"
                placeholder="Your Full Name"
                className="form-input"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />

              <input
                type="tel"
                placeholder="Your Contact Number"
                className="form-input"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />

              <input
                type="text"
                placeholder="Destination / Tour Package (e.g. Shirdi, Kashi, Karavali)"
                className="form-input"
                required
                value={formData.destination}
                onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
              />

              <select
                className="form-input"
                value={formData.passengers}
                onChange={(e) => setFormData({ ...formData, passengers: e.target.value })}
                style={{ background: 'var(--navy)', color: '#fff' }}
              >
                <option value="25 Seater Bus">25 Seater Bus</option>
                <option value="33 Seater Bus">33 Seater Bus</option>
                <option value="40 Seater Bus">40 Seater Bus</option>
                <option value="48 Seater Bus">48 Seater Bus</option>
                <option value="Tempo Traveller">Tempo Traveller</option>
                <option value="Innova Crysta">Innova Crysta</option>
              </select>

              <input
                type="text"
                placeholder="Approximate Travel Date / Month"
                className="form-input"
                value={formData.travelDate}
                onChange={(e) => setFormData({ ...formData, travelDate: e.target.value })}
              />

              <motion.button
                type="submit"
                className="button button-lime full-button"
                style={{ marginTop: '8px' }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <Send size={16} /> Message on WhatsApp
              </motion.button>
            </form>

            <p className="panel-note">
              Usually replies within a few minutes during business hours.
            </p>
          </motion.div>
        </div>
      </section>
    </>
  );
}

export default ContactPage;
