import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Breadcrumbs, BreadcrumbItem } from './Breadcrumbs';
import { NavigateFunction } from '../types';

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  image: string;
  breadcrumbs?: BreadcrumbItem[];
  onNavigate?: NavigateFunction;
}

export function PageHero({
  eyebrow,
  title,
  image,
  breadcrumbs,
  onNavigate,
}: PageHeroProps) {
  return (
    <section className="page-hero">
      <motion.img
        src={image}
        alt=""
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease: 'easeOut' }}
      />
      <div className="page-hero-overlay" />

      {breadcrumbs && onNavigate && (
        <motion.div
          className="page-hero-top"
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          <div className="container">
            <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} inHero />
          </div>
        </motion.div>
      )}

      <div className="container page-hero-content">
        <motion.span
          className="eyebrow light"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
        >
          <span className="eyebrow-line" /> {eyebrow}
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          {title}
        </motion.h1>
      </div>
    </section>
  );
}
