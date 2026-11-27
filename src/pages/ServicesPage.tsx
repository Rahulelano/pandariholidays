import { motion } from 'framer-motion';
import { ArrowRight, BusFront, CheckCircle2, FileText, Fuel, Shield, Users } from 'lucide-react';
import { fleet } from '../data/fleet';
import { servicesFAQs } from '../data/seoContent';
import { contactInfo, images } from '../data/siteData';
import { NavigateFunction } from '../types';
import { SEO } from '../components/SEO';
import { PageHero } from '../components/PageHero';
import { SectionIntro } from '../components/SectionIntro';
import { FAQSection } from '../components/FAQSection';

interface ServicesPageProps {
  onNavigate: NavigateFunction;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const servicesSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Outstation Luxury Bus & Coach Rental Services in Bangalore',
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
    serviceType: 'Vehicle Rental & Outstation Group Transport',
    areaServed: 'Bangalore, Karnataka, and All South/North India circuits',
    description:
      'Commercial luxury bus hire ranging from 25 to 48 seater AC coaches, Tempo Travellers, and Toyota Innova Crysta for outstation pilgrimages, corporate offsites, and weddings.',
  };

  const pricingPillars = [
    {
      icon: <Fuel size={24} style={{ color: 'var(--blue)', marginBottom: '10px' }} />,
      title: 'Per Kilometer Basis',
      desc: 'Competitive standard per-km billing calculated garage-to-garage, with minimum daily kilometer allowances clearly agreed upon.',
    },
    {
      icon: <Users size={24} style={{ color: 'var(--blue)', marginBottom: '10px' }} />,
      title: 'Driver Bata & Night Allowance',
      desc: 'Transparent day and night allowances for our seasoned drivers who take full ownership of vehicle maintenance and your security.',
    },
    {
      icon: <Shield size={24} style={{ color: 'var(--blue)', marginBottom: '10px' }} />,
      title: 'State Permits & Tolls',
      desc: 'Hassle-free interstate tax permits across AP, TN, KL, MH, and Goa handled in advance with FASTag toll transparency.',
    },
    {
      icon: <FileText size={24} style={{ color: 'var(--blue)', marginBottom: '10px' }} />,
      title: 'Official 5% GST Invoicing',
      desc: 'GST compliant tax invoices provided for corporate travel claims, institutional reimbursements, and company accounting.',
    },
  ];

  return (
    <>
      <SEO
        title="Luxury Bus Rentals & Outstation Coach Hire Bangalore | Pandari Holidays"
        description="Hire 25, 33, 40, and 48-seater luxury AC buses, tempo travellers, and Innova Crysta for outstation pilgrimages, weddings, and corporate outings from Bangalore."
        keywords="bus rental Bangalore, luxury bus hire Bangalore, 25 seater bus Bangalore, 33 seater bus Bangalore, 48 seater coach rental, tempo traveller hire Bangalore, outstation bus hire Bengaluru"
        canonicalPath="/services"
        schema={servicesSchema}
      />

      <PageHero
        eyebrow="Our services"
        title={
          <>
            Your group.
            <br />
            <em>Our wheels.</em>
          </>
        }
        image={images.bus}
        breadcrumbs={[{ label: 'Services & Fleet Hire' }]}
        onNavigate={onNavigate}
      />

      {/* Services Overview */}
      <section className="section service-intro">
        <div className="container split-intro">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <SectionIntro
              eyebrow="Outstation travel"
              title="Built for the long road."
              copy="Comfortable group transport for pilgrimages, family holidays, corporate outings and every celebration in between."
            />
          </motion.div>
          <motion.div
            className="service-note"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            whileHover={{ y: -4 }}
          >
            <BusFront size={27} />
            <strong>Clean, capable and ready.</strong>
            <p>
              Choose the size and comfort level that suits your group. We’ll take care of the rest.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Fleet Showcase */}
      <section className="section fleet-section" aria-label="Available Fleet Vehicles">
        <div className="container">
          <SectionIntro
            eyebrow="The fleet"
            title="Find your perfect fit."
            copy="From intimate family travel to full-group departures, we have a vehicle for the way you want to go."
          />
          <div className="fleet-grid">
            {fleet.map((item, i) => (
              <motion.div
                className="fleet-card"
                key={item.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -8 }}
              >
                <div className="fleet-image" style={{ overflow: 'hidden' }}>
                  <motion.img
                    src={item.image}
                    alt={`${item.title} available for rental in Bangalore`}
                    loading={i > 1 ? 'lazy' : 'eager'}
                    whileHover={{ scale: 1.06 }}
                    transition={{ duration: 0.4 }}
                  />
                  <span>0{i + 1}</span>
                </div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                  {item.capacity && <span className="fleet-capacity">{item.capacity}</span>}
                  {item.features && (
                    <ul className="fleet-features">
                      {item.features.map((feat) => (
                        <li key={feat}>
                          <CheckCircle2 size={13} style={{ color: 'var(--blue)' }} /> {feat}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Transparency & Booking Inclusions */}
      <section className="section" style={{ background: '#fff' }}>
        <div className="container">
          <SectionIntro
            eyebrow="Transparent Costing"
            title="How Our Rental Pricing Works"
            copy="No surprise bills. We believe in 100% upfront billing clarity for every corporate client, family, and tour organizer."
          />
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '24px',
              marginTop: '40px',
            }}
          >
            {pricingPillars.map((pillar, idx) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                style={{ padding: '24px', background: 'var(--cream)', borderLeft: '3px solid var(--blue)' }}
              >
                {pillar.icon}
                <h4 style={{ fontSize: '18px', margin: '0 0 8px' }}>{pillar.title}</h4>
                <p style={{ fontSize: '13px', color: 'var(--muted)', margin: 0, lineHeight: '1.6' }}>
                  {pillar.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services FAQ Section */}
      <FAQSection
        eyebrow="Rental FAQs"
        title="Bus Rental & Booking Questions"
        copy="Common queries regarding vehicle selection, safety certifications, luggage room, and driver conduct."
        items={servicesFAQs}
      />

      {/* CTA Footer Band */}
      <section className="service-bottom">
        <div className="container service-bottom-inner">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="eyebrow light">
              <span className="eyebrow-line" /> Ready when you are
            </span>
            <h2>
              Let’s plan the
              <br />
              <em>next mile.</em>
            </h2>
          </motion.div>
          <motion.button
            className="button button-lime"
            onClick={() => onNavigate('/contact')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Get in touch <ArrowRight size={17} />
          </motion.button>
        </div>
      </section>
    </>
  );
}

export default ServicesPage;
