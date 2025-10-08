export interface Sponsor {
  id: string;
  name: string;
  logo?: string;
  tier: 'platinum' | 'gold' | 'silver' | 'bronze';
  description: string;
  website?: string;
  since: number;
}

export interface SponsorshipTier {
  tier: 'platinum' | 'gold' | 'silver' | 'bronze';
  price: string;
  benefits: string[];
  color: string;
}

export const sponsors: Sponsor[] = [
  {
    id: 'sponsor-1',
    name: 'Lebanese Bank',
    tier: 'platinum',
    description: 'Official Banking Partner of FLB',
    since: 2020
  },
  {
    id: 'sponsor-2',
    name: 'National Telecom',
    tier: 'platinum',
    description: 'Official Telecommunications Partner',
    since: 2019
  },
  {
    id: 'sponsor-3',
    name: 'Sports Apparel Co.',
    tier: 'gold',
    description: 'Official Kit Supplier',
    since: 2021
  },
  {
    id: 'sponsor-4',
    name: 'Energy Drinks Lebanon',
    tier: 'gold',
    description: 'Official Beverage Sponsor',
    since: 2022
  },
  {
    id: 'sponsor-5',
    name: 'Auto Group Lebanon',
    tier: 'silver',
    description: 'Official Transportation Partner',
    since: 2021
  },
  {
    id: 'sponsor-6',
    name: 'Tech Solutions ME',
    tier: 'silver',
    description: 'Official Technology Partner',
    since: 2023
  },
  {
    id: 'sponsor-7',
    name: 'Lebanese Insurance',
    tier: 'bronze',
    description: 'Official Insurance Partner',
    since: 2022
  },
  {
    id: 'sponsor-8',
    name: 'Media Network',
    tier: 'bronze',
    description: 'Official Media Partner',
    since: 2023
  }
];

export const sponsorshipTiers: SponsorshipTier[] = [
  {
    tier: 'platinum',
    price: 'Contact for pricing',
    color: '#E5E4E2',
    benefits: [
      'Premium logo placement on all jerseys',
      'Exclusive naming rights opportunities',
      'VIP hospitality packages for all games',
      'Featured in all marketing materials',
      'Social media spotlight and recognition',
      'Courtside LED advertising',
      'Meet and greet with players',
      'Private training session access'
    ]
  },
  {
    tier: 'gold',
    price: 'Contact for pricing',
    color: '#FFD700',
    benefits: [
      'Logo on team training gear',
      'Premium seating at all home games',
      'Featured on website and social media',
      'Courtside advertising boards',
      'Access to player appearances',
      'Monthly newsletters and updates',
      'Brand visibility at events'
    ]
  },
  {
    tier: 'silver',
    price: 'Contact for pricing',
    color: '#C0C0C0',
    benefits: [
      'Logo on promotional materials',
      'Premium game tickets',
      'Social media recognition',
      'Website listing',
      'Access to select events',
      'Quarterly updates'
    ]
  },
  {
    tier: 'bronze',
    price: 'Contact for pricing',
    color: '#CD7F32',
    benefits: [
      'Logo on website',
      'Game tickets',
      'Social media mention',
      'Program listing',
      'Community engagement opportunities'
    ]
  }
];
