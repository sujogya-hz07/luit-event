export interface GalleryImage {
  id: string
  src: string
  alt: string
  category: GalleryCategory
  featured?: boolean
}

export type GalleryCategory = 
  | 'weddings'
  | 'engagement'
  | 'haldi'
  | 'mehendi'
  | 'reception'
  | 'bidai'
  | 'stage'
  | 'venue'
  | 'cultural'
  | 'corporate'

export const galleryCategories: { id: GalleryCategory; label: string }[] = [
  { id: 'weddings', label: 'Assamese Weddings' },
  { id: 'engagement', label: 'Engagement' },
  { id: 'haldi', label: 'Haldi Ceremony' },
  { id: 'mehendi', label: 'Mehendi' },
  { id: 'reception', label: 'Reception' },
  { id: 'bidai', label: 'Bidai Moments' },
  { id: 'stage', label: 'Stage Decoration' },
  { id: 'venue', label: 'Venue Decoration' },
  { id: 'cultural', label: 'Cultural Events' },
  { id: 'corporate', label: 'Corporate Events' },
]

export const galleryImages: GalleryImage[] = [
  // Weddings
  { id: 'w1', src: '/images/gallery/wedding-1.jpg', alt: 'Traditional Assamese wedding ceremony', category: 'weddings', featured: true },
  { id: 'w2', src: '/images/gallery/wedding-2.jpg', alt: 'Bride and groom at mandap', category: 'weddings' },
  { id: 'w3', src: '/images/gallery/wedding-3.jpg', alt: 'Wedding rituals', category: 'weddings' },
  { id: 'w4', src: '/images/gallery/wedding-4.jpg', alt: 'Assamese wedding decoration', category: 'weddings', featured: true },
  
  // Engagement
  { id: 'e1', src: '/images/gallery/engagement-1.jpg', alt: 'Engagement ceremony', category: 'engagement', featured: true },
  { id: 'e2', src: '/images/gallery/engagement-2.jpg', alt: 'Ring exchange ceremony', category: 'engagement' },
  { id: 'e3', src: '/images/gallery/engagement-3.jpg', alt: 'Engagement party decoration', category: 'engagement' },
  
  // Haldi
  { id: 'h1', src: '/images/gallery/haldi-1.jpg', alt: 'Haldi ceremony setup', category: 'haldi', featured: true },
  { id: 'h2', src: '/images/gallery/haldi-2.jpg', alt: 'Traditional haldi decoration', category: 'haldi' },
  { id: 'h3', src: '/images/gallery/haldi-3.jpg', alt: 'Haldi celebration', category: 'haldi' },
  
  // Mehendi
  { id: 'm1', src: '/images/gallery/mehendi-1.jpg', alt: 'Mehendi ceremony', category: 'mehendi', featured: true },
  { id: 'm2', src: '/images/gallery/mehendi-2.jpg', alt: 'Mehendi night decoration', category: 'mehendi' },
  { id: 'm3', src: '/images/gallery/mehendi-3.jpg', alt: 'Bridal mehendi setup', category: 'mehendi' },
  
  // Reception
  { id: 'r1', src: '/images/gallery/reception-1.jpg', alt: 'Grand reception hall', category: 'reception', featured: true },
  { id: 'r2', src: '/images/gallery/reception-2.jpg', alt: 'Reception stage', category: 'reception' },
  { id: 'r3', src: '/images/gallery/reception-3.jpg', alt: 'Reception dinner setup', category: 'reception' },
  
  // Bidai
  { id: 'b1', src: '/images/gallery/bidai-1.jpg', alt: 'Emotional bidai moment', category: 'bidai', featured: true },
  { id: 'b2', src: '/images/gallery/bidai-2.jpg', alt: 'Bidai ceremony', category: 'bidai' },
  
  // Stage Decoration
  { id: 's1', src: '/images/gallery/stage-1.jpg', alt: 'Elegant wedding stage', category: 'stage', featured: true },
  { id: 's2', src: '/images/gallery/stage-2.jpg', alt: 'Floral stage decoration', category: 'stage' },
  { id: 's3', src: '/images/gallery/stage-3.jpg', alt: 'Modern stage design', category: 'stage' },
  { id: 's4', src: '/images/gallery/stage-4.jpg', alt: 'Traditional stage setup', category: 'stage' },
  
  // Venue Decoration
  { id: 'v1', src: '/images/gallery/venue-1.jpg', alt: 'Venue entrance decoration', category: 'venue', featured: true },
  { id: 'v2', src: '/images/gallery/venue-2.jpg', alt: 'Outdoor venue setup', category: 'venue' },
  { id: 'v3', src: '/images/gallery/venue-3.jpg', alt: 'Indoor venue decoration', category: 'venue' },
  
  // Cultural
  { id: 'c1', src: '/images/gallery/cultural-1.jpg', alt: 'Bihu celebration', category: 'cultural', featured: true },
  { id: 'c2', src: '/images/gallery/cultural-2.jpg', alt: 'Cultural event setup', category: 'cultural' },
  { id: 'c3', src: '/images/gallery/cultural-3.jpg', alt: 'Traditional Assamese celebration', category: 'cultural' },
  
  // Corporate
  { id: 'co1', src: '/images/gallery/corporate-1.jpg', alt: 'Corporate conference', category: 'corporate', featured: true },
  { id: 'co2', src: '/images/gallery/corporate-2.jpg', alt: 'Corporate celebration', category: 'corporate' },
  { id: 'co3', src: '/images/gallery/corporate-3.jpg', alt: 'Product launch event', category: 'corporate' },
]
