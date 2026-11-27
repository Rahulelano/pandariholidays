import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { testimonials } from '../data/seoContent';
import { SectionIntro } from './SectionIntro';

export function TestimonialsSection() {
  return (
    <section className="section testimonials-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <SectionIntro
            eyebrow="Traveller Experiences"
            title="Loved by Pilgrims & Families Across Bengaluru"
            copy="Over 20 years, we have helped more than 50,000 travellers embark on peaceful spiritual pilgrimages and memorable group getaways."
          />
        </motion.div>
        <div className="testimonials-grid">
          {testimonials.map((t, index) => (
            <motion.div
              className="testimonial-card"
              key={t.name}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -8, transition: { duration: 0.25 } }}
            >
              <div className="stars-row">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={16} className="star-filled" fill="#f59e0b" stroke="#f59e0b" />
                ))}
              </div>
              <p className="testimonial-text">“{t.comment}”</p>
              <div className="testimonial-author">
                <strong>{t.name}</strong>
                <span>
                  {t.location} · <em>{t.tour}</em>
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
