import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Clock3 } from 'lucide-react';
import { packages } from '../data/packages';
import { packagesFAQs } from '../data/seoContent';
import { images } from '../data/siteData';
import { NavigateFunction } from '../types';
import { SEO } from '../components/SEO';
import { PageHero } from '../components/PageHero';
import { SectionIntro } from '../components/SectionIntro';
import { FAQSection } from '../components/FAQSection';

interface PackagesPageProps {
  onNavigate: NavigateFunction;
}

type CategoryFilter = 'all' | 'pilgrimage' | 'coastal' | 'nature' | 'adventure' | 'custom';

export function PackagesPage({ onNavigate }: PackagesPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all');

  const filteredPackages =
    selectedCategory === 'all'
      ? packages
      : packages.filter((p) => p.category === selectedCategory);

  const packagesSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Curated Tour Packages from Bangalore by Pandari Holidays',
    description:
      'Explore South India and North India spiritual yatras, coastal getaways, and wildlife adventure tour packages departing from Bangalore.',
    url: 'https://pandariholidays.in/packages',
    itemListElement: packages.map((pkg, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: pkg.name,
      url: `https://pandariholidays.in/packages/${pkg.slug}`,
      description: pkg.description,
      image: pkg.image,
    })),
  };

  const categories: { key: CategoryFilter; label: string }[] = [
    { key: 'all', label: 'All Packages (10)' },
    { key: 'pilgrimage', label: 'Spiritual Pilgrimages (5)' },
    { key: 'coastal', label: 'Coastal Karnataka & Beaches (1)' },
    { key: 'nature', label: 'Malenadu & Western Ghats (1)' },
    { key: 'adventure', label: 'Kerala & Dandeli Adventure (2)' },
    { key: 'custom', label: 'Custom Group Tours (1)' },
  ];

  return (
    <>
      <SEO
        title="Tour Packages from Bangalore | Spiritual Yatras & Coastal Escapes - Pandari Holidays"
        description="Browse 10 curated outstation tour packages from Bangalore: Pandharpur, Shirdi, Ayodhya, Kashi, Navagraha, Rameswaram, Karavali, Malenadu, and Kerala with luxury coach hire."
        keywords="tour packages from Bangalore, pilgrimage packages Bangalore, Shirdi tour package from Bangalore, Kashi yatra Bangalore, Rameswaram tour package, coastal Karnataka tour, Kerala tour package from Bangalore"
        canonicalPath="/packages"
        schema={packagesSchema}
      />

      <PageHero
        eyebrow="Curated journeys"
        title={
          <>
            Go somewhere
            <br />
            <em>meaningful.</em>
          </>
        }
        image={images.coast}
        breadcrumbs={[{ label: 'Tour Packages' }]}
        onNavigate={onNavigate}
      />

      <section className="section packages-page">
        <div className="container">
          <div className="packages-page-intro">
            <SectionIntro
              eyebrow="Our packages"
              title="Places with a story."
              copy="Browse our thoughtfully planned routes. Open a package to see the places you’ll visit, then message us to make it yours."
            />

            {/* Interactive Filter Tabs with spring animation */}
            <div className="filter-tabs" role="tablist" aria-label="Filter tour packages by category">
              {categories.map((cat) => (
                <motion.button
                  key={cat.key}
                  role="tab"
                  aria-selected={selectedCategory === cat.key}
                  className={`filter-tab ${selectedCategory === cat.key ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat.key)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                >
                  {cat.label}
                </motion.button>
              ))}
            </div>
          </div>

          <motion.div layout className="package-grid all-packages">
            <AnimatePresence mode="popLayout">
              {filteredPackages.map((item, index) => (
                <motion.article
                  layout
                  className="package-card"
                  key={item.slug}
                  onClick={() => onNavigate(`/packages/${item.slug}`)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && onNavigate(`/packages/${item.slug}`)}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.35, delay: index * 0.04 }}
                  whileHover={{ y: -8 }}
                >
                  <div className="package-image" style={{ overflow: 'hidden' }}>
                    <motion.img
                      src={item.image}
                      alt={`${item.name} - Pandari Holidays`}
                      loading={index > 2 ? 'lazy' : 'eager'}
                      whileHover={{ scale: 1.08 }}
                      transition={{ duration: 0.4 }}
                    />
                    <span className="package-index">0{index + 1}</span>
                    <span className="card-arrow">
                      <ArrowRight size={18} />
                    </span>
                  </div>
                  <div className="package-card-body">
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '6px',
                      }}
                    >
                      <span>{item.eyebrow}</span>
                      <span
                        style={{
                          fontSize: '11px',
                          color: 'var(--muted)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                        }}
                      >
                        <Clock3 size={12} /> {item.duration}
                      </span>
                    </div>
                    <h3>{item.name}</h3>
                    <p>{item.places.slice(0, 4).join(' · ')} + more</p>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Packages FAQ Section */}
      <FAQSection
        eyebrow="Tour Package FAQs"
        title="Planning Your Journey from Bangalore"
        copy="Everything you need to know about package inclusions, best travel seasons, customization, and senior-friendly yatras."
        items={packagesFAQs}
      />
    </>
  );
}

export default PackagesPage;
