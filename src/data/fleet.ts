import { FleetItem } from '../types';
import { images } from './siteData';

export const fleet: FleetItem[] = [
  {
    title: '25 Seater Luxury Mini Bus',
    detail: 'Compact and nimble for medium family gatherings, corporate team outings, and regional temple trips.',
    capacity: '25 Passengers + 1 Driver + 1 Guide',
    features: ['2x2 High-back pushback seats', 'Individual AC vents', 'LED TV & stereo audio system', 'Ample luggage boot space', 'First-aid box & emergency exit'],
    image: images.bus,
  },
  {
    title: '33 Seater Deluxe Coach',
    detail: 'The popular choice for extended families, school & college excursions, and interstate pilgrimages.',
    capacity: '33 Passengers + 1 Driver + 1 Cleaner',
    features: ['Plush recliner seating', 'Generous legroom for seniors', 'Curtains & reading lamps', 'Under-seat luggage racks', 'Microphone for tour guide'],
    image: images.bus,
  },
  {
    title: '40 Seater Air Suspension Bus',
    detail: 'Smooth highway cruiser engineered for long-distance North India and South India pilgrimage circuits.',
    capacity: '40 Passengers + Crew',
    features: ['Air suspension for bump-free rides', 'Full climate-controlled AC cabin', 'Huge underbelly luggage storage', 'Mobile charging points in all rows', 'Clean sanitized interiors'],
    image: images.bus,
  },
  {
    title: '48 Seater Grand Luxury Coach',
    detail: 'Maximum passenger capacity for big wedding parties, institutional conventions, and large religious sanghas.',
    capacity: '48 Passengers + Crew',
    features: ['Spacious 2x2 luxury layout', 'Soundproof cabin insulation', 'Dual microphone system', 'High-speed speed governor safety compliance', 'All-India National Permit valid'],
    image: images.bus,
  },
  {
    title: 'AC & Non-AC Budget Buses',
    detail: 'Cost-effective group travel for budget-conscious pilgrims, community organizations, and day trips around Bengaluru.',
    capacity: 'Available in 25, 33, and 48 seaters',
    features: ['Wide sliding glass windows', 'Powerful roof fans', 'Clean seat upholstery', 'Affordable per-kilometer rates', 'Commercial yellow-plate verified'],
    image: images.bus,
  },
  {
    title: 'Toyota Innova Crysta',
    detail: 'Premium chauffeur-driven MPV for executive trips, VIP guests, airport transfers, and private family vacations.',
    capacity: '6 to 7 Passengers',
    features: ['Captain seats with armrests', 'Dual-zone climate control', 'Silent highway ride quality', 'Experienced English & Kannada speaking driver', 'GPS tracking enabled'],
    image: images.bus,
  },
  {
    title: '12 / 14 / 17 Seater Tempo Traveller',
    detail: 'Ultimate flexibility for close-knit groups travelling through mountain ghats, beaches, and narrow heritage lanes.',
    capacity: '12 to 17 Passengers',
    features: ['Mahindra / Force high-roof body', 'Generous headroom to stand & walk', 'Individual USB ports', 'High ground clearance for hill roads', 'Roof top carrier & luggage space'],
    image: images.bus,
  },
];
