import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Database,
  FileText,
  Lock,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { contactInfo, images, whatsappUrl } from '../data/siteData';
import { NavigateFunction } from '../types';
import { SEO } from '../components/SEO';
import { PageHero } from '../components/PageHero';

interface PrivacyPolicyPageProps {
  onNavigate?: NavigateFunction;
}

export function PrivacyPolicyPage({ onNavigate }: PrivacyPolicyPageProps) {
  const privacySchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Privacy Policy | Pandari Holidays Bengaluru',
    description:
      'Learn how Pandari Holidays protects your personal information, booking details, and privacy for pilgrimage yatras and luxury bus rentals.',
    url: 'https://pandariholidays.in/privacy-policy',
    publisher: {
      '@type': 'TravelAgency',
      name: 'Pandari Holidays',
      telephone: contactInfo.phone,
      address: {
        '@type': 'PostalAddress',
        streetAddress: '288B, 9th Main, Manjunatha Nagar, Basaveshwaranagar',
        addressLocality: 'Bangalore',
        addressRegion: 'Karnataka',
        postalCode: '560010',
        addressCountry: 'IN',
      },
    },
  };

  const keyGuarantees = [
    {
      icon: <Lock className="policy-guarantee-icon" size={24} />,
      title: 'Zero Data Selling',
      description:
        'We never sell, rent, or trade your phone number, email, or personal details to third-party telemarketers or advertisers.',
    },
    {
      icon: <ShieldCheck className="policy-guarantee-icon" size={24} />,
      title: 'Legitimate Travel Use',
      description:
        'Your details are strictly used to coordinate hotel reservations, temple darshan permits, and luxury coach bookings.',
    },
    {
      icon: <Database className="policy-guarantee-icon" size={24} />,
      title: 'Strict Data Security',
      description:
        'All client data is encrypted and handled with rigorous security standards to prevent unauthorized access or disclosure.',
    },
    {
      icon: <UserCheck className="policy-guarantee-icon" size={24} />,
      title: 'Your Privacy Rights',
      description:
        'You have full control to review, rectify, or request deletion of your stored passenger contact records at any time.',
    },
  ];

  return (
    <>
      <SEO
        title="Privacy Policy | Pandari Holidays Bengaluru - Data Protection & Security"
        description="Read the official Privacy Policy of Pandari Holidays Bangalore. Understand how we collect, handle, and protect your information when booking pilgrimage tours and luxury buses."
        keywords="Pandari Holidays privacy policy, customer data protection travel agency Bangalore, privacy policy pilgrimage yatra Bangalore, bus rental privacy policy Karnataka"
        canonicalPath="/privacy-policy"
        schema={privacySchema}
      />

      <PageHero
        eyebrow="Trust & Transparency"
        title={
          <>
            Privacy
            <br />
            <em>Policy</em>
          </>
        }
        image={images.sacred}
        breadcrumbs={[{ label: 'Privacy Policy' }]}
        onNavigate={onNavigate}
      />

      <section className="section policy-page">
        <div className="container">
          {/* Key Guarantees */}
          <div className="policy-guarantees-grid">
            {keyGuarantees.map((item, idx) => (
              <motion.div
                key={item.title}
                className="policy-guarantee-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
              >
                <div className="policy-icon-box">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Main Legal Content */}
          <div className="policy-content-card">
            <div className="policy-header-meta">
              <span className="badge-legal">Official Policy Document</span>
              <p className="policy-last-updated">
                <strong>Effective Date:</strong> November 2026 |{' '}
                <strong>Company:</strong> Pandari Holidays (GST: {contactInfo.gst})
              </p>
            </div>

            <div className="policy-body">
              {/* Section 1 */}
              <div className="policy-section">
                <h2>1. Introduction & Overview</h2>
                <p>
                  At <strong>Pandari Holidays</strong> (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;), registered
                  in Bangalore, Karnataka, protecting your personal privacy is a fundamental commitment. With over {contactInfo.experienceYears} years
                  of providing spiritual pilgrimage tours, holiday excursions, and commercial luxury coach rentals across India, we adhere to the highest
                  standards of confidentiality and regulatory compliance.
                </p>
                <p>
                  This Privacy Policy describes how we collect, process, store, and safeguard personal information when you visit our website
                  (<strong>pandariholidays.in</strong>), consult with our travel specialists, request tour quotes, or book our travel services.
                </p>
              </div>

              {/* Section 2 */}
              <div className="policy-section">
                <h2>2. Information We Collect</h2>
                <p>
                  To deliver seamless travel itineraries and comply with transport regulations in India, we may collect the following categories of information:
                </p>
                <ul>
                  <li>
                    <strong>Personal Contact Details:</strong> Your full name, telephone/mobile number, WhatsApp contact, email address, and residential address.
                  </li>
                  <li>
                    <strong>Passenger & Journey Details:</strong> Travel dates, passenger counts, pickup and drop points, dietary preferences, accessibility needs, and group composition.
                  </li>
                  <li>
                    <strong>Government Identification Documents:</strong> Government-approved ID proofs (e.g., Aadhaar card, Voter ID, Passport, or Driving License) when strictly required by temple authorities (such as Tirumala Tirupati Devasthanams for Special Entry Darshan), state border checkposts, or hotel guest registers in compliance with Indian law.
                  </li>
                  <li>
                    <strong>Commercial Coach Hire Requirements:</strong> Corporate or group organization details, route itinerary specifics, GST number (if claiming input tax credit), and designated group coordinator details.
                  </li>
                  <li>
                    <strong>Digital & Technical Data:</strong> Anonymized browsing information, IP address, device type, browser characteristics, and page engagement data gathered via secure analytics cookies to improve site performance.
                  </li>
                </ul>
                <div className="policy-notice-box">
                  <CheckCircle2 size={18} className="notice-icon" />
                  <span>
                    <strong>Payment Safety Notice:</strong> Pandari Holidays never stores complete credit card numbers, debit card PINs, CVVs, or Net Banking credentials on our servers. All digital payments are processed through RBI-approved, PCI-DSS compliant payment gateways and authorized banking channels.
                  </span>
                </div>
              </div>

              {/* Section 3 */}
              <div className="policy-section">
                <h2>3. How We Use Your Information</h2>
                <p>
                  We utilize your data solely for legitimate business operations and travel coordination, including:
                </p>
                <ul>
                  <li>Providing accurate price quotations, vehicle seat allocations, and customized travel itineraries.</li>
                  <li>Securing mandatory travel reservations: hotel rooms, homestays, tempo traveller or luxury bus charters, and temple darshan appointments.</li>
                  <li>Issuing formal travel vouchers, tax invoices with GST breakdown, and driver contact coordination 24 hours prior to trip departure.</li>
                  <li>Preparing interstate passenger manifests mandated by the Regional Transport Office (RTO) and state police authorities.</li>
                  <li>Delivering customer support, answering WhatsApp inquiries, and providing real-time trip coordination or emergency updates.</li>
                </ul>
              </div>

              {/* Section 4 */}
              <div className="policy-section">
                <h2>4. Sharing & Disclosure of Information</h2>
                <p>
                  We do not sell, rent, monetize, or disclose your personal data to any external advertising networks. Your information is shared only under strict operational boundaries:
                </p>
                <ul>
                  <li>
                    <strong>Verified Service Partners:</strong> Trusted accommodation partners, local certified pilgrimage guides, and authorized ground handlers strictly necessary to execute your chosen travel booking.
                  </li>
                  <li>
                    <strong>Legal & Regulatory Authorities:</strong> Law enforcement agencies, border transport checkposts, or tax departments where disclosure is strictly required by Indian statutory law or court orders.
                  </li>
                  <li>
                    <strong>Emergency Situations:</strong> Medical facilities or authorized emergency responders in the event of an unforeseen accident or acute health situation during a tour.
                  </li>
                </ul>
              </div>

              {/* Section 5 */}
              <div className="policy-section">
                <h2>5. Data Security & Storage Standards</h2>
                <p>
                  We implement robust technical and operational safeguards to protect your personal data from unauthorized access, accidental alteration, disclosure, or destruction:
                </p>
                <ul>
                  <li>
                    <strong>SSL/TLS Encryption:</strong> High-grade cryptographic protocols encrypt all communication between your browser and our web servers.
                  </li>
                  <li>
                    <strong>Restricted Internal Access:</strong> Access to passenger manifests and ID documentation is strictly restricted to authorized operations personnel on a need-to-know basis.
                  </li>
                  <li>
                    <strong>Data Retention:</strong> Passenger records are retained only for the duration required to complete travel services, fulfill statutory accounting and tax compliance, and resolve any post-trip inquiries.
                  </li>
                </ul>
              </div>

              {/* Section 6 */}
              <div className="policy-section">
                <h2>6. Cookies & Web Tracking Policy</h2>
                <p>
                  Our website uses standard HTTP cookies and local storage tokens to provide a seamless browsing experience. These cookies allow us to remember your preferences (such as selected packages or search inputs) and analyze general traffic trends.
                </p>
                <p>
                  You can modify your browser settings to decline or clear cookies at any time. However, disabling cookies may slightly affect site responsiveness and navigation convenience.
                </p>
              </div>

              {/* Section 7 */}
              <div className="policy-section">
                <h2>7. Your Privacy Rights</h2>
                <p>
                  Under Indian Information Technology legislation and the Digital Personal Data Protection Act (DPDP), you possess clear rights regarding your personal information:
                </p>
                <ul>
                  <li><strong>Right to Access:</strong> Request a summary of the personal information we maintain regarding your booking history.</li>
                  <li><strong>Right to Rectification:</strong> Request corrections to any outdated or inaccurate passenger information.</li>
                  <li><strong>Right to Erasure:</strong> Request the deletion of non-statutory records once all trips and tax requirements are concluded.</li>
                  <li><strong>Opt-out:</strong> Unsubscribe from non-essential promotional SMS, WhatsApp announcements, or seasonal discount flyers at any time.</li>
                </ul>
              </div>

              {/* Section 8 */}
              <div className="policy-section">
                <h2>8. Policy Updates</h2>
                <p>
                  We may periodically revise this Privacy Policy to reflect evolving legal mandates, technological advancements, or improvements in our travel services. Significant updates will be highlighted on this page with an updated effective date.
                </p>
              </div>

              {/* Section 9 */}
              <div className="policy-section policy-contact-section">
                <h2>9. Grievance Officer & Privacy Inquiries</h2>
                <p>
                  If you have questions, feedback, or grievance requests concerning this Privacy Policy or our data handling practices, please contact our designated Grievance Officer:
                </p>
                <div className="policy-contact-details">
                  <div className="contact-detail-row">
                    <UserCheck size={18} className="detail-icon" />
                    <span><strong>Grievance Officer:</strong> Customer Care & Compliance, Pandari Holidays</span>
                  </div>
                  <div className="contact-detail-row">
                    <MapPin size={18} className="detail-icon" />
                    <span><strong>Registered Office:</strong> {contactInfo.address}</span>
                  </div>
                  <div className="contact-detail-row">
                    <Phone size={18} className="detail-icon" />
                    <span>
                      <strong>Phone Support:</strong>{' '}
                      <a href={`tel:${contactInfo.phoneRaw}`}>{contactInfo.phone}</a> (Mon &ndash; Sun, 7:00 AM &ndash; 10:00 PM)
                    </span>
                  </div>
                  <div className="contact-detail-row">
                    <MessageCircle size={18} className="detail-icon" />
                    <span>
                      <strong>WhatsApp Desk:</strong>{' '}
                      <a href={whatsappUrl('Hello Pandari Holidays, I have a privacy/data inquiry.')} target="_blank" rel="noreferrer">
                        Chat directly on WhatsApp
                      </a>
                    </span>
                  </div>
                  <div className="contact-detail-row">
                    <FileText size={18} className="detail-icon" />
                    <span><strong>Commercial Tax ID:</strong> {contactInfo.gst}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Actions Banner */}
            <div className="policy-footer-cta">
              <div>
                <h3>Planning a Pilgrimage or Bus Rental?</h3>
                <p>Speak with our travel coordinators for personalized assistance and transparent pricing.</p>
              </div>
              <div className="cta-actions">
                <a href={`tel:${contactInfo.phoneRaw}`} className="button button-navy">
                  <Phone size={16} /> Call +91 98444 88843
                </a>
                <a
                  href={whatsappUrl('Hello Pandari Holidays, I would like to plan a tour.')}
                  target="_blank"
                  rel="noreferrer"
                  className="button button-primary"
                >
                  <MessageCircle size={16} /> WhatsApp Inquiry
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default PrivacyPolicyPage;
