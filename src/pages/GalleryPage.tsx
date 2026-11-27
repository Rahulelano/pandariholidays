import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import { images } from '../data/siteData';
import { NavigateFunction } from '../types';
import { SEO } from '../components/SEO';
import { PageHero } from '../components/PageHero';
import { SectionIntro } from '../components/SectionIntro';
import { galleryApi, GalleryItem, mediaUrl } from '../lib/galleryApi';

interface GalleryPageProps {
  onNavigate?: NavigateFunction;
}

type Filter = 'all' | 'image' | 'video';

export function GalleryPage({ onNavigate }: GalleryPageProps) {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    galleryApi
      .list()
      .then(setItems)
      .catch(() => setError('Could not load the gallery right now.'))
      .finally(() => setLoading(false));
  }, []);

  const visible = useMemo(
    () => (filter === 'all' ? items : items.filter((i) => i.type === filter)),
    [items, filter],
  );

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenIndex(null);
      if (e.key === 'ArrowRight') setOpenIndex((i) => (i === null ? i : (i + 1) % visible.length));
      if (e.key === 'ArrowLeft')
        setOpenIndex((i) => (i === null ? i : (i - 1 + visible.length) % visible.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openIndex, visible.length]);

  const current = openIndex !== null ? visible[openIndex] : null;

  return (
    <>
      <SEO
        title="Gallery | Pandari Holidays Bangalore"
        description="Photos and videos from Pandari Holidays tours, pilgrimage yatras and luxury bus trips."
        canonicalPath="/gallery"
      />
      <PageHero
        eyebrow="Gallery"
        title={
          <>
            Moments from our <em>journeys</em>
          </>
        }
        image={images.bus}
        breadcrumbs={[{ label: 'Gallery' }]}
        onNavigate={onNavigate}
      />

      <section className="section gallery-section">
        <div className="container">
          <SectionIntro
            eyebrow="Photos & Videos"
            title="Travel memories with Pandari Holidays"
            copy="A look at our tours, yatras, fleet and happy travellers."
          />

          <div className="filter-tabs">
            {(['all', 'image', 'video'] as Filter[]).map((f) => (
              <button
                key={f}
                className={`filter-tab ${filter === f ? 'active' : ''}`}
                onClick={() => setFilter(f)}
              >
                {f === 'all' ? 'All' : f === 'image' ? 'Photos' : 'Videos'}
              </button>
            ))}
          </div>

          {loading && <p className="gallery-empty">Loading gallery…</p>}
          {!loading && error && <p className="gallery-empty">{error}</p>}
          {!loading && !error && visible.length === 0 && (
            <p className="gallery-empty">No items yet. Please check back soon.</p>
          )}

          <div className="gallery-grid">
            {visible.map((item, index) => (
              <motion.button
                key={item.id}
                className="gallery-tile"
                onClick={() => setOpenIndex(index)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: (index % 8) * 0.05 }}
              >
                {item.type === 'image' ? (
                  <img src={mediaUrl(item)} alt={item.title} loading="lazy" />
                ) : (
                  <>
                    <video src={`${mediaUrl(item)}#t=0.5`} muted preload="metadata" playsInline />
                    <span className="gallery-play">
                      <Play size={22} fill="currentColor" />
                    </span>
                  </>
                )}
                <span className="gallery-caption">{item.title}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {current && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpenIndex(null)}
          >
            <button className="lightbox-close" aria-label="Close" onClick={() => setOpenIndex(null)}>
              <X />
            </button>
            {visible.length > 1 && (
              <>
                <button
                  className="lightbox-nav prev"
                  aria-label="Previous"
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpenIndex((openIndex! - 1 + visible.length) % visible.length);
                  }}
                >
                  <ChevronLeft />
                </button>
                <button
                  className="lightbox-nav next"
                  aria-label="Next"
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpenIndex((openIndex! + 1) % visible.length);
                  }}
                >
                  <ChevronRight />
                </button>
              </>
            )}
            <div className="lightbox-body" onClick={(e) => e.stopPropagation()}>
              {current.type === 'image' ? (
                <img src={mediaUrl(current)} alt={current.title} />
              ) : (
                <video key={current.id} src={mediaUrl(current)} controls autoPlay playsInline />
              )}
              <p>{current.title}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
