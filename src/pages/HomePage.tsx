import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { packages } from '../data/packages';
import { homeFAQs } from '../data/seoContent';
import { contactInfo, whatsappUrl } from '../data/siteData';
import { NavigateFunction } from '../types';
import { SEO } from '../components/SEO';
import { SectionIntro } from '../components/SectionIntro';
import { WhyChoose } from '../components/WhyChoose';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { FAQSection } from '../components/FAQSection';

interface HomePageProps {
  onNavigate: NavigateFunction;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const homeSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TravelAgency',
        '@id': 'https://pandariholidays.in/#agency',
        name: 'Pandari Holidays',
        description:
          'Bengaluru’s trusted tour operator and luxury bus rental service with over 20 years of experience specializing in spiritual pilgrimages, South India heritage circuits, and custom outstation group travel.',
        url: 'https://pandariholidays.in',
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
        priceRange: '₹₹',
      },
      {
        '@type': 'FAQPage',
        mainEntity: homeFAQs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <SEO
        title="Pandari Holidays | 20+ Years Trusted Tour Operator & Luxury Bus Rentals in Bangalore"
        description="Bengaluru’s premier tour operator for spiritual pilgrimages (Shirdi, Ayodhya, Kashi, Navagraha, Rameswaram) and luxury bus rentals (25-48 seaters) with 20+ years of travel excellence."
        keywords="Pandari Holidays, travel agency Bangalore, pilgrimage tour packages, Shirdi Pandharpur tour package, Ayodhya Kashi tour from Bangalore, bus rental Bangalore, luxury bus hire Bangalore, tempo traveller rental Bangalore, South India temple packages"
        canonicalPath="/"
        schema={homeSchema}
      />

      {/* 1. Hero Section - Framer Motion Staggered Cinematic Reveal */}
      <section className="hero" aria-label="Hero Introduction">
        <div className="hero-image" />
        <div className="hero-overlay" />
        <div className="container hero-content">
          <div className="hero-copy">
            <motion.span
              className="eyebrow light"
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="eyebrow-line" /> Bengaluru’s trusted travel partner
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              Every road has a<br />
              <em>story to tell.</em>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              Thoughtfully planned journeys, dependable vehicles and memories that stay with you
              long after the road ends.
            </motion.p>
            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
            >
              <motion.button
                className="button button-lime"
                onClick={() => onNavigate('/packages')}
                aria-label="Explore our tour packages"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                Explore packages <ArrowRight size={17} />
              </motion.button>
              <motion.a
                className="text-link light"
                href={whatsappUrl()}
                target="_blank"
                rel="noreferrer"
                aria-label="Chat with our travel experts on WhatsApp"
                whileHover={{ x: 4 }}
              >
                <MessageCircle size={18} /> Talk to our team
              </motion.a>
            </motion.div>
          </div>
          <motion.div
            className="hero-note"
            initial={{ opacity: 0, scale: 0.85, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5, type: 'spring' }}
          >
            <span className="hero-note-number">
              20<span>+</span>
            </span>
            <span>
              years of
              <br />
              experience
            </span>
          </motion.div>
        </div>
        <div className="scroll-cue">
          <span /> Scroll to explore
        </div>
      </section>

      {/* 2. Trust Statistics Strip - Framer Motion Stagger Pop */}
      <section className="trust-strip anim-trust" aria-label="Key Agency Statistics">
        <div className="container trust-grid">
          {[
            { value: '20+', label: 'Years of experience' },
            { value: '25–48', label: 'Seater buses' },
            { value: '24/7', label: 'Travel support' },
            { value: '100%', label: 'Journey care' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4, scale: 1.03 }}
            >
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. About Company Teaser - Framer Motion Split Horizon Reveal */}
      <section className="section intro-section">
        <div className="container split-intro">
          <motion.div
            initial={{ opacity: 0, x: -45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <SectionIntro
              eyebrow="The Pandari promise"
              title="We make going places feel easy."
            />
          </motion.div>
          <motion.div
            className="intro-copy"
            initial={{ opacity: 0, x: 45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <p>
              From a weekend by the coast to a once-in-a-lifetime pilgrimage, Pandari Holidays
              brings the details together so you can enjoy the journey.
            </p>
            <p className="muted">
              With two decades on the road, our team pairs local knowledge with clean, comfortable
              vehicles and warm, personal service.
            </p>
            <motion.button
              className="text-link"
              onClick={() => onNavigate('/about')}>
              More about us <ArrowRight size={17} />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* 4. Featured Packages - Wave Cascade & Minimalist (Only Image & Heading) */}
      <section className="section package-preview" aria-label="Featured Tour Packages">
        <div className="container">
          <motion.div
            className="section-heading-row"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <SectionIntro
              eyebrow="Journeys worth taking"
              title="Start with a destination."
              copy="Our most-loved routes, shaped around beautiful places and unhurried travel."
            />
            <button className="text-link desktop-link" onClick={() => onNavigate('/packages')}>
              View all packages <ArrowRight size={17} />
            </button>
          </motion.div>
          <div className="package-grid home-package-grid">
            {packages.slice(0, 6).map((item, index) => (
              <motion.article
                className="package-card home-minimal-card"
                key={item.slug}
                onClick={() => onNavigate(`/packages/${item.slug}`)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && onNavigate(`/packages/${item.slug}`)}
                initial={{ opacity: 0, y: 35, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: index * 0.1 }}
                whileHover={{ y: -9, transition: { duration: 0.25 } }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="package-image">
                  <img
                    src={item.image}
                    alt={`${item.name} - Tour package from Bangalore`}
                    loading={index > 1 ? 'lazy' : 'eager'}
                  />
                  <span className="package-index">0{index + 1}</span>
                  <span className="card-arrow">
                    <ArrowRight size={18} />
                  </span>
                </div>
                <div className="package-card-body">
                  <h3>{item.name}</h3>
                </div>
              </motion.article>
            ))}
          </div>
          <button className="text-link mobile-link" onClick={() => onNavigate('/packages')}>
            View all packages <ArrowRight size={17} />
          </button>
        </div>
      </section>

      {/* 5. Fleet & Group Travel Band - Atmospheric Radial Glow */}
      <section className="feature-band anim-feature" aria-label="Group Travel & Bus Hire">
        <motion.div
          className="container feature-band-inner"
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
        >
          <div>
            <span className="eyebrow light">
              <span className="eyebrow-line" /> Go further, together
            </span>
            <h2>
              Comfortable travel.
              <br />
              <em>Wonderful company.</em>
            </h2>
          </div>
          <div className="feature-band-copy">
            <p>
              Whether you’re travelling with family, friends or a whole group, our vehicles are ready
              for the road ahead.
            </p>
            <motion.button
              className="button button-outline-light"
              onClick={() => onNavigate('/services')}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              Explore our services <ArrowRight size={17} />
            </motion.button>
          </div>
        </motion.div>
      </section>

      {/* 6. Why Choose Us with Framer Motion */}
      <WhyChoose />

      {/* 7. Real Customer Testimonials with Framer Motion */}
      <TestimonialsSection />

      {/* 8. FAQ Section with Framer Motion Accordion */}
      <FAQSection items={homeFAQs} />
    </>
  );
}

export default HomePage;
