export interface Property {
  slug: string;
  name: string;
  neighborhood: string;
  city: string;
  state: string;
  market: string;
  type: 'studio' | '1br' | '2br' | 'loft';
  bedrooms: number;
  bathrooms: number;
  guests: number;
  description: string;
  highlights: string[];
  images: string[];
  amenities: string[];
  widgetId: string;
  checkIn: string;
  checkOut: string;
  petFriendly: boolean;
  smokingAllowed: boolean;
}

// ── Your Hospitable widget base ID ──
// Find this in your Hospitable dashboard under Direct Booking > Widget
const WIDGET_BASE = process.env.NEXT_PUBLIC_WIDGET_BASE || 'your-widget-base-id';

// ── EXAMPLE PROPERTIES ──
// Replace these with your real property data.
// Each property needs a unique slug, a widgetId from Hospitable, and images.
export const properties: Property[] = [
  {
    slug: 'downtown-loft-101',
    name: 'Modern Downtown Loft',
    neighborhood: 'Downtown',
    city: 'City A',
    state: 'ST',
    market: 'city-a',
    type: 'loft',
    bedrooms: 1,
    bathrooms: 1,
    guests: 4,
    widgetId: '0000001',
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80',
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80',
    ],
    amenities: ['wifi', 'ac', 'kitchen', 'washer', 'dryer', 'tv', 'coffee_maker', 'hair_dryer', 'iron', 'heating', 'hot_water', 'elevator', 'gym'],
    checkIn: '4:00 PM',
    checkOut: '11:00 AM',
    petFriendly: false,
    smokingAllowed: false,
    description: 'A beautifully designed loft in the heart of downtown. Open floor plan with high ceilings, modern kitchen, and city views. Walking distance to restaurants, shops, and entertainment. Perfect for business travelers and weekend explorers.',
    highlights: ['City views', 'High ceilings', 'Walk to everything', 'In-unit laundry'],
  },
  {
    slug: 'garden-studio-202',
    name: 'Cozy Garden Studio',
    neighborhood: 'Midtown',
    city: 'City A',
    state: 'ST',
    market: 'city-a',
    type: 'studio',
    bedrooms: 0,
    bathrooms: 1,
    guests: 2,
    widgetId: '0000002',
    images: [
      'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&q=80',
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&q=80',
      'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=800&q=80',
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&q=80',
    ],
    amenities: ['wifi', 'ac', 'kitchen', 'washer', 'dryer', 'tv', 'coffee_maker', 'hair_dryer', 'heating', 'hot_water', 'street_parking'],
    checkIn: '3:00 PM',
    checkOut: '11:00 AM',
    petFriendly: true,
    smokingAllowed: false,
    description: 'A charming studio with garden access in a quiet neighborhood. Compact but thoughtfully designed with a full kitchen, comfortable queen bed, and dedicated workspace. Great for solo travelers or couples looking for an affordable, comfortable stay.',
    highlights: ['Garden access', 'Pet friendly', 'Quiet neighborhood', 'Dedicated workspace'],
  },
  {
    slug: 'riverfront-2br-305',
    name: 'Spacious 2BR - Riverfront',
    neighborhood: 'Riverfront District',
    city: 'City B',
    state: 'ST',
    market: 'city-b',
    type: '2br',
    bedrooms: 2,
    bathrooms: 2,
    guests: 6,
    widgetId: '0000003',
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
      'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=800&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80',
      'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=800&q=80',
    ],
    amenities: ['wifi', 'ac', 'kitchen', 'washer', 'dryer', 'tv', 'coffee_maker', 'hair_dryer', 'iron', 'heating', 'hot_water', 'gym', 'pool', 'balcony', 'dishwasher', 'microwave'],
    checkIn: '4:00 PM',
    checkOut: '10:00 AM',
    petFriendly: false,
    smokingAllowed: false,
    description: 'A spacious two-bedroom apartment with stunning river views. Features two full bathrooms, a gourmet kitchen, and a private balcony. Building amenities include gym, pool, and concierge. Ideal for families or groups traveling together.',
    highlights: ['River views', 'Private balcony', 'Pool & gym', '2 full bathrooms'],
  },
];

// ── AMENITY DISPLAY NAMES ──
const AMENITY_LABELS: Record<string, string> = {
  wifi: 'WiFi',
  ac: 'Air Conditioning',
  kitchen: 'Full Kitchen',
  washer: 'Washer',
  dryer: 'Dryer',
  tv: 'Smart TV',
  coffee_maker: 'Coffee Maker',
  hair_dryer: 'Hair Dryer',
  iron: 'Iron',
  heating: 'Heating',
  hot_water: 'Hot Water',
  elevator: 'Elevator',
  gym: 'Gym Access',
  pool: 'Pool',
  balcony: 'Balcony',
  dishwasher: 'Dishwasher',
  microwave: 'Microwave',
  street_parking: 'Street Parking',
  bed_linens: 'Bed Linens',
  essentials: 'Essentials',
  shampoo: 'Shampoo',
  conditioner: 'Conditioner',
  body_soap: 'Body Soap',
  shower_gel: 'Shower Gel',
  smoke_detector: 'Smoke Detector',
  carbon_monoxide_detector: 'CO Detector',
  hangers: 'Hangers',
  refrigerator: 'Refrigerator',
  freezer: 'Freezer',
  oven: 'Oven',
  stove: 'Stove',
  toaster: 'Toaster',
  dishes_and_silverware: 'Dishes & Silverware',
  cooking_basics: 'Cooking Basics',
  hot_water_kettle: 'Electric Kettle',
  dining_table: 'Dining Table',
  laptop_friendly_workspace: 'Workspace',
  wardrobe_or_closet: 'Closet',
  city_view: 'City View',
  exercise_equipment: 'Exercise Equipment',
  bathtub: 'Bathtub',
  cleaning_products: 'Cleaning Products',
  long_term_stays_allowed: 'Long-Term Stays OK',
  ethernet_connection: 'Ethernet',
  free_on_premise_parking: 'Free Parking',
};

export function formatAmenityName(key: string): string {
  return AMENITY_LABELS[key] || key.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

export function getBookingUrl(property: Property): string {
  return `https://www.hospitable.com/direct/${WIDGET_BASE}/${property.widgetId}`;
}

export function getPropertyBySlug(slug: string): Property | undefined {
  return properties.find((p) => p.slug === slug);
}

export function getPropertiesByMarket(market: string): Property[] {
  return properties.filter((p) => p.market === market);
}

export function getFeatured(): Property[] {
  return properties.slice(0, 4);
}

// Returns a placeholder image for market cards on homepage
export function getMarketImage(market: string): string {
  const images: Record<string, string> = {
    'city-a': 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&q=80',
    'city-b': 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&q=80',
  };
  return images[market] || 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&q=80';
}
