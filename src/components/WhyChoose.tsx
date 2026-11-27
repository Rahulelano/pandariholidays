import { motion } from 'framer-motion';
import { Compass, Headphones, ShieldCheck, Star } from 'lucide-react';
import { SectionIntro } from './SectionIntro';

const whyItems = [
  {
    icon: ShieldCheck,
    title: 'Passenger safety',
    copy: 'Well-maintained vehicles and experienced drivers for every route.',
  },
  {
    icon: Headphones,
    title: '24/7 support',
    copy: 'A real team ready to help before, during and after your journey.',
  },
  {
    icon: Compass,
    title: 'Local knowledge',
    copy: 'Routes shaped by people who know the places and the roads.',
  },
  {
    icon: Star,
    title: 'Beautiful memories',
    copy: 'The thoughtful little details that make travel feel special.',
  },
];

export function WhyChoose() {
  return (
    <section className="section why-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <SectionIntro
            eyebrow="Why Pandari"
            title="The road feels better with us."
            copy="Travel with confidence, from the first conversation to the last stop."
          />
        </motion.div>
        <div className="why-grid">
          {whyItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                className="why-item"
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                whileHover={{ y: -6 }}
              >
                <motion.div
                  className="icon-box"
                  whileHover={{ rotate: -12, scale: 1.15 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                >
                  <Icon size={21} />
                </motion.div>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
