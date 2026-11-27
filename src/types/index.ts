import { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

export interface Package {
  slug: string;
  name: string;
  eyebrow: string;
  category: 'pilgrimage' | 'coastal' | 'nature' | 'adventure' | 'custom';
  duration: string;
  image: string;
  places: string[];
  description: string;
  longDescription?: string;
  highlights?: string[];
  bestTime?: string;
  inclusions?: string[];
}

export interface FleetItem {
  title: string;
  detail: string;
  capacity?: string;
  features?: string[];
  image: string;
}

export interface WhyItem {
  icon: LucideIcon;
  title: string;
  copy: string;
}

export interface ValueItem {
  icon: ReactNode;
  title: string;
  copy: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface TestimonialItem {
  name: string;
  location: string;
  tour: string;
  comment: string;
  rating: number;
}

export type NavigateFunction = (path: string) => void;
