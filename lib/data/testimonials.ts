export interface Testimonial {
  id: string
  name: string
  location: string
  event: string
  quote: string
  image: string
  rating: number
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Priyanka & Rajat Sharma',
    location: 'Guwahati, Assam',
    event: 'Wedding',
    quote: 'Luit Events made our dream wedding come true! Every detail was perfect, from the traditional Assamese decor to the seamless coordination. Our families were amazed by the beautiful arrangements.',
    image: '/images/testimonials/couple-1.jpg',
    rating: 5,
  },
  {
    id: '2',
    name: 'Ankita Bora',
    location: 'Jorhat, Assam',
    event: 'Engagement Ceremony',
    quote: 'The team at Luit Events understood exactly what we wanted. They blended modern elegance with our traditional values perfectly. Highly recommend for any cultural celebration!',
    image: '/images/testimonials/couple-2.jpg',
    rating: 5,
  },
  {
    id: '3',
    name: 'Dipankar & Rumi Das',
    location: 'Dibrugarh, Assam',
    event: 'Reception',
    quote: 'Our reception was nothing short of magical. The stage decoration was stunning, and the coordination was flawless. Luit Events handled everything with such professionalism.',
    image: '/images/testimonials/couple-3.jpg',
    rating: 5,
  },
  {
    id: '4',
    name: 'Kaushik Hazarika',
    location: 'Tezpur, Assam',
    event: 'Corporate Event',
    quote: 'We hired Luit Events for our company annual celebration and they exceeded our expectations. Professional, creative, and attentive to every detail. Our employees loved it!',
    image: '/images/testimonials/corporate-1.jpg',
    rating: 5,
  },
  {
    id: '5',
    name: 'Mousumi Kalita',
    location: 'Nagaon, Assam',
    event: 'Birthday Celebration',
    quote: 'My daughter\'s first birthday was made so special by the Luit Events team. The decorations were beautiful and age-appropriate, and the coordination was perfect.',
    image: '/images/testimonials/birthday-1.jpg',
    rating: 5,
  },
  {
    id: '6',
    name: 'Dr. Himanshu & Priya Goswami',
    location: 'Guwahati, Assam',
    event: 'Silver Anniversary',
    quote: 'Celebrating 25 years of marriage with Luit Events was wonderful. They recreated elements from our original wedding while adding modern touches. A memorable evening!',
    image: '/images/testimonials/anniversary-1.jpg',
    rating: 5,
  },
]
