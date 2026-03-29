export interface Service {
  id: string
  title: string
  description: string
  icon: string
  image: string
}

export const services: Service[] = [
  {
    id: 'wedding-planning',
    title: 'Wedding Planning',
    description: 'Complete wedding planning services from venue selection to the grand celebration. We handle every detail with care and precision.',
    icon: 'heart',
    image: '/images/services/wedding.jpg',
  },
  {
    id: 'engagement-ceremony',
    title: 'Engagement Ceremony',
    description: 'Beautiful engagement ceremonies that mark the beginning of your forever. Traditional yet modern celebrations.',
    icon: 'ring',
    image: '/images/services/engagement.jpg',
  },
  {
    id: 'haldi-mehendi',
    title: 'Haldi & Mehendi Setup',
    description: 'Vibrant and colorful Haldi & Mehendi ceremonies with stunning decor and authentic traditional arrangements.',
    icon: 'sparkles',
    image: '/images/services/haldi.jpg',
  },
  {
    id: 'reception',
    title: 'Reception Management',
    description: 'Grand reception events with elegant decor, lighting, and seamless coordination for an unforgettable evening.',
    icon: 'glass',
    image: '/images/services/reception.jpg',
  },
  {
    id: 'birthday',
    title: 'Birthday Parties',
    description: 'Creative and fun birthday celebrations for all ages. From intimate gatherings to grand parties.',
    icon: 'cake',
    image: '/images/services/birthday.jpg',
  },
  {
    id: 'anniversary',
    title: 'Anniversary Celebrations',
    description: 'Celebrate your milestones with elegance. Silver, golden, or any special anniversary deserves a beautiful celebration.',
    icon: 'calendar',
    image: '/images/services/anniversary.jpg',
  },
  {
    id: 'corporate',
    title: 'Corporate Events',
    description: 'Professional corporate event management including conferences, seminars, product launches, and team celebrations.',
    icon: 'briefcase',
    image: '/images/services/corporate.jpg',
  },
  {
    id: 'cultural',
    title: 'Cultural Events',
    description: 'Authentic Assamese and Northeast cultural events including Bihu celebrations, traditional ceremonies, and festivals.',
    icon: 'music',
    image: '/images/services/cultural.jpg',
  },
  {
    id: 'stage-decoration',
    title: 'Stage Decoration',
    description: 'Stunning stage designs with floral arrangements, lighting, and thematic decor that create the perfect backdrop.',
    icon: 'flower',
    image: '/images/services/stage.jpg',
  },
  {
    id: 'venue-decoration',
    title: 'Venue Decoration',
    description: 'Transform any venue into a magical space with our creative decoration services and attention to detail.',
    icon: 'home',
    image: '/images/services/venue.jpg',
  },
  {
    id: 'catering',
    title: 'Catering Coordination',
    description: 'Coordinating with top caterers to bring authentic Assamese cuisine and diverse culinary experiences to your event.',
    icon: 'utensils',
    image: '/images/services/catering.jpg',
  },
  {
    id: 'photography',
    title: 'Photography & Videography',
    description: 'Connecting you with the best photographers and videographers to capture every precious moment beautifully.',
    icon: 'camera',
    image: '/images/services/photography.jpg',
  },
]
