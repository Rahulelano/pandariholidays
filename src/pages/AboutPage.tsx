import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Award, MessageCircle, Phone, ShieldCheck, Users } from 'lucide-react';
import { contactInfo, images, whatsappUrl } from '../data/siteData';
import { NavigateFunction } from '../types';
import { SEO } from '../components/SEO';
import { PageHero } from '../components/PageHero';
import { SectionIntro } from '../components/SectionIntro';

interface AboutPageProps {
  onNavigate?: NavigateFunction;
}

function ValueCard({
  icon,
  title,
  copy,
  index,
}: {
  icon: ReactNode;
  title: string;
  copy: string;
  index: number;
}) {
  return (
    <motion.div
      className="value-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -8, transition: { duration: 0.25 } }}
    >
      <motion.div
        className="value-icon"
        whileHover={{ rotate: 10, scale: 1.1 }}
        transition={{ type: 'spring', stiffness: 300 }}
      >
        {icon}
      </motion.div>
      <h3>{title}</h3>
      <p>{copy}</p>
    </motion.div>
  );
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const aboutSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'About Pandari Holidays Bangalore',
    description:
      'Learn about Pandari Holidays, a premier tour operator based in Bangalore with over 20 years of experience providing spiritual pilgrimage yatras and luxury bus hire.',
    url: 'https://pandariholidays.in/about',
    mainEntity: {
      '@type': 'TravelAgency',
      name: 'Pandari Holidays',
      foundingDate: '2004',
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

  return (
    <>
      <SEO
        title="About Us | Pandari Holidays Bengaluru - 20+ Years of Trusted Journeys"
        description="Discover the 20-year story of Pandari Holidays: Bengaluru's foremost travel agency for spiritual yatras, South India group tours, and commercial luxury bus rentals."
        keywords="About Pandari Holidays, travel agency Bangalore history, pilgrimage tour operator Bengaluru, luxury tourist bus company Karnataka, Basaveshwaranagar travel agency"
        canonicalPath="/about"
        schema={aboutSchema}
      />

      <PageHero
        eyebrow="Our story"
        title={
          <>
            Good journeys begin
            <br />
            <em>with good people.</em>
          </>
        }
        image={images.mountains}
        breadcrumbs={[{ label: 'About Us' }]}
        onNavigate={onNavigate}
      />

      {/* Main Story & Agency Background */}
      <section className="section">
        <div className="container about-grid">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <SectionIntro
              eyebrow="About Pandari Holidays"
              title="A little more than a travel company."
            />
          </motion.div>
          <motion.div
            className="about-copy"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="lead">
              For 20 years, we’ve helped people leave Bengaluru and find something memorable at the
              other end of the road.
            </p>
            <p>
              Pandari Holidays is built around a simple idea: travel should feel dependable,
              comfortable and personal. We plan spiritual circuits, coastal escapes, hill journeys
              and group trips with the care we would give our own family.
            </p>
            <p>
              Our experienced team takes care of the practical details — the right vehicle, the right
              pace and the right route — so you have more time to be present in the places you visit.
            </p>
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginTop: '24px' }}>
              <motion.a
                className="button button-dark"
                href={whatsappUrl(
                  'Hello Pandari Holidays, I would like to learn more about your company and tours.'
                )}
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Talk to our team <MessageCircle size={17} />
              </motion.a>
              <motion.a
                className="button button-lime"
                href={`tel:${contactInfo.phoneRaw}`}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <Phone size={16} /> Call +91 98444 88843
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Milestone Highlight */}
      <section className="story-highlight" aria-label="Key Milestones">
        <div className="container story-grid">
          <motion.div
            className="story-stat"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ type: 'spring', stiffness: 120, damping: 14 }}
          >
            <strong>20</strong>
            <span>years on the road</span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="eyebrow light">
              <span className="eyebrow-line" /> The way we travel
            </span>
            <h2>
              Care in every
              <br />
              <em>mile.</em>
            </h2>
            <p>
              Reliable planning. Human service. A fleet that is ready for the journeys that matter.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section values-section" aria-label="Our Core Values">
        <div className="container">
          <SectionIntro
            eyebrow="What matters to us"
            title="Travel, done thoughtfully."
            copy="Every itinerary we prepare is measured against comfort, safety, and cultural authenticity."
          />
          <div className="values-grid">
            <ValueCard
              index={0}
              icon={<Award />}
              title="Experience"
              copy="Two decades of routes, seasons and happy travellers."
            />
            <ValueCard
              index={1}
              icon={<ShieldCheck />}
              title="Safety first"
              copy="Professional drivers and vehicles we are proud to put on the road."
            />
            <ValueCard
              index={2}
              icon={<Users />}
              title="People first"
              copy="Personal attention for families, groups and every traveller in between."
            />
          </div>
        </div>
      </section>
    </>
  );
}

export default AboutPage;
