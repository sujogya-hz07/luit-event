export interface Package {
  id: string
  name: string
  tagline: string
  features: string[]
  highlighted?: boolean
}

export const packages: Package[] = [
  {
    id: 'silver',
    name: 'Silver Package',
    tagline: 'Perfect for intimate celebrations',
    features: [
      'Event Planning & Coordination',
      'Venue Selection Assistance',
      'Basic Stage Decoration',
      'Vendor Recommendations',
      'Day-of Event Management',
      'Guest List Management',
      'Timeline Planning',
    ],
  },
  {
    id: 'gold',
    name: 'Gold Package',
    tagline: 'Our most popular choice',
    highlighted: true,
    features: [
      'Everything in Silver Package',
      'Premium Stage & Venue Decoration',
      'Catering Coordination',
      'Photography & Videography Setup',
      'Mehendi & Haldi Arrangements',
      'Guest Transportation Coordination',
      'Personalized Invitation Design',
      'Post-Event Cleanup',
    ],
  },
  {
    id: 'platinum',
    name: 'Platinum Package',
    tagline: 'The ultimate luxury experience',
    features: [
      'Everything in Gold Package',
      'Destination Wedding Planning',
      'Celebrity Entertainment Booking',
      'Luxury Floral Arrangements',
      'Custom Theme Design',
      'Multi-Day Event Management',
      'VIP Guest Services',
      'Honeymoon Planning Assistance',
      'Lifetime Photo Album',
      'Priority 24/7 Support',
    ],
  },
]
