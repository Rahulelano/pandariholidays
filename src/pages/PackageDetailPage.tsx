import { motion } from 'framer-motion';
import { ArrowRight, Calendar, Check, CheckCircle2, Clock3, Compass, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { Package, NavigateFunction } from '../types';
import { contactInfo, whatsappUrl } from '../data/siteData';
import { SEO } from '../components/SEO';
import { PageHero } from '../components/PageHero';
import { SectionIntro } from '../components/SectionIntro';

interface PackageDetailPageProps {
  data: Package;
  onNavigate: NavigateFunction;
}

export function PackageDetailPage({ data, onNavigate }: PackageDetailPageProps) {
  const tripSchema = {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: data.name,
    description: data.longDescription || data.description,
    image: data.image,
    touristType: ['Pilgrims', 'Families', 'Senior Citizens', 'Group Travellers'],
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock',
      url: `https://pandariholidays.in/packages/${data.slug}`,
    },
    provider: {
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
    itinerary: {
      '@type': 'ItemList',
      numberOfItems: data.places.length,
      itemListElement: data.places.map((place, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: place,
      })),
    },
  };

  const whatsappInquiryMessage = `Hello Pandari Holidays, I am interested in booking the "${data.name}" package (${data.duration}). Please share vehicle availability and quotation details.`;

  return (
    <>
      <SEO
        title={`${data.name} from Bangalore | Pandari Holidays`}
        description={`${data.description} Book complete luxury group transport, experienced highway driver, and darshan itinerary from Bengaluru.`}
        keywords={`${data.name}, ${data.places.slice(0, 5).join(', ')}, tour package from Bangalore, pilgrimage yatra Bangalore`}
        canonicalPath={`/packages/${data.slug}`}
        ogImage={data.image}
        schema={tripSchema}
      />

      <PageHero
        eyebrow={data.eyebrow}
        title={
          <>
            {data.name}
            <br />
            <em>starts right here.</em>
          </>
        }
        image={data.image}
        breadcrumbs={[
          { label: 'Tour Packages', path: '/packages' },
          { label: data.name },
        ]}
        onNavigate={onNavigate}
      />

      <section className="section detail-section">
        <div className="container detail-layout">
          <div className="detail-main">
            {/* Meta Information Bar */}
            <motion.div
              className="package-meta-bar"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <motion.span className="meta-pill" whileHover={{ scale: 1.04 }}>
                <Clock3 size={14} /> Duration: {data.duration}
              </motion.span>
              <motion.span className="meta-pill" whileHover={{ scale: 1.04 }}>
                <Compass size={14} /> Category: {data.category.toUpperCase()}
              </motion.span>
              {data.bestTime && (
                <motion.span className="meta-pill" whileHover={{ scale: 1.04 }}>
                  <Calendar size={14} /> Best Time: {data.bestTime}
                </motion.span>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
            >
              <SectionIntro
                eyebrow="The route"
                title="A journey full of good stops."
                copy={data.longDescription || data.description}
              />
            </motion.div>

            {/* Journey Highlights */}
            {data.highlights && data.highlights.length > 0 && (
              <motion.div
                className="highlights-box"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <h3>Key Tour Highlights & Comforts</h3>
                <ul className="highlights-list">
                  {data.highlights.map((item, i) => (
                    <motion.li
                      key={item}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: i * 0.05 }}
                    >
                      <CheckCircle2 size={16} />
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            )}

            {/* Places Visited Checklist */}
            <div style={{ marginTop: '40px' }}>
              <motion.h3
                style={{ fontSize: '24px', letterSpacing: '-0.03em', marginBottom: '8px' }}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
              >
                Destinations & Shrines Covered ({data.places.length} Locations)
              </motion.h3>
              <p style={{ fontSize: '13px', color: 'var(--muted)', marginBottom: '20px' }}>
                Every stop is planned with adequate time for darshan, photography, and resting halts.
              </p>
              <div className="places-list">
                {data.places.map((place, i) => (
                  <motion.div
                    className="place-row"
                    key={place}
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: (i % 8) * 0.04 }}
                    whileHover={{ x: 6 }}
                  >
                    <span>{String(i + 1).padStart(2, '0')}</span>
                    <strong>{place}</strong>
                    <Check size={17} />
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Inclusions Box */}
            {data.inclusions && data.inclusions.length > 0 && (
              <motion.div
                style={{ marginTop: '40px', padding: '24px', background: '#fff', border: '1px solid var(--line)' }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <h4 style={{ fontSize: '18px', margin: '0 0 14px', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--navy)' }}>
                  <ShieldCheck size={20} style={{ color: 'var(--blue)' }} /> Included in Your Package
                </h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
                  {data.inclusions.map((inc) => (
                    <div key={inc} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--ink)' }}>
                      <Check size={15} style={{ color: 'var(--blue)' }} />
                      <span>{inc}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          {/* Sticky Booking Card */}
          <motion.aside
            className="booking-card"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span className="eyebrow">
              <span className="eyebrow-line" /> Make it yours
            </span>
            <h3>
              Ready to take
              <br />
              the scenic route?
            </h3>
            <p>
              Tell us your preferred dates, total passenger count, and pickup point anywhere in
              Bengaluru. We will prepare an immediate, itemized estimate.
            </p>
            <motion.a
              className="button button-lime full-button"
              href={whatsappUrl(whatsappInquiryMessage)}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <MessageCircle size={18} /> Book now on WhatsApp
            </motion.a>
            <a className="phone-link" href={`tel:${contactInfo.phoneRaw}`}>
              <Phone size={16} /> +91 98444 88843
            </a>
            <div
              style={{
                marginTop: '20px',
                paddingTop: '16px',
                borderTop: '1px solid rgba(255,255,255,0.15)',
                fontSize: '11px',
                color: 'rgba(255,255,255,0.65)',
                lineHeight: '1.6',
              }}
            >
              ✓ Doorstep Bengaluru Pickup & Drop
              <br />
              ✓ Sanitized 25–48 Seater AC/Non-AC Coaches
              <br />
              ✓ Senior-Citizen Friendly Darshan Coordination
            </div>
          </motion.aside>
        </div>
      </section>

      {/* Explore More Footer Band */}
      <section className="detail-footer">
        <div className="container detail-footer-inner">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="eyebrow light">
              <span className="eyebrow-line" /> More to explore
            </span>
            <h2>
              Find your next
              <br />
              <em>beautiful detour.</em>
            </h2>
          </motion.div>
          <motion.button
            className="button button-outline-light"
            onClick={() => onNavigate('/packages')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            All packages <ArrowRight size={17} />
          </motion.button>
        </div>
      </section>
    </>
  );
}

export default PackageDetailPage;
