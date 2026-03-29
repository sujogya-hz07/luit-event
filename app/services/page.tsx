import Image from 'next/image'
import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { ContactCTA } from '@/components/sections/contact-cta'
import { services } from '@/lib/data/services'
import { Button } from '@/components/ui/button'
import { ArrowRight, Heart, Gem, PartyPopper, Cake, CalendarHeart, Building2, Music2, Flower2, Home, UtensilsCrossed, Camera } from 'lucide-react'

export const metadata = {
  title: 'Our Services | Luit Events - Wedding & Event Planner in Guwahati',
  description: 'Explore our comprehensive event planning services including wedding planning, engagement ceremonies, receptions, corporate events, and more in Guwahati, Assam.',
}

const iconMap: Record<string, React.ElementType> = {
  heart: Heart,
  ring: Gem,
  sparkles: PartyPopper,
  glass: PartyPopper,
  cake: Cake,
  calendar: CalendarHeart,
  briefcase: Building2,
  music: Music2,
  flower: Flower2,
  home: Home,
  utensils: UtensilsCrossed,
  camera: Camera,
}

export default function ServicesPage() {
  return (
    <main>
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-12 h-0.5 bg-accent" />
              <span className="text-sm font-medium text-accent uppercase tracking-wider">Our Services</span>
            </div>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
              Comprehensive Event Planning Services
            </h1>
            <p className="text-xl text-primary-foreground/80 leading-relaxed">
              From intimate celebrations to grand events, we offer a complete range of 
              services tailored to make your special moments truly unforgettable.
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Services List */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="space-y-16">
            {services.map((service, index) => {
              const IconComponent = iconMap[service.icon] || Heart
              const isEven = index % 2 === 0
              
              return (
                <div
                  key={service.id}
                  id={service.id}
                  className={`grid lg:grid-cols-2 gap-12 items-center ${
                    isEven ? '' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Image */}
                  <div className={`relative ${isEven ? '' : 'lg:order-2'}`}>
                    <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl relative">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    {/* Icon Badge */}
                    <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-accent rounded-xl flex items-center justify-center shadow-lg">
                      <IconComponent className="h-8 w-8 text-accent-foreground" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`space-y-6 ${isEven ? '' : 'lg:order-1'}`}>
                    <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
                      {service.title}
                    </h2>
                    <p className="text-muted-foreground leading-relaxed text-lg">
                      {service.description}
                    </p>
                    
                    {/* Features based on service type */}
                    <ul className="space-y-3">
                      {getServiceFeatures(service.id).map((feature, i) => (
                        <li key={i} className="flex items-center gap-3">
                          <span className="w-2 h-2 bg-accent rounded-full" />
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Button asChild className="bg-primary hover:bg-primary/90">
                      <Link href="/book" className="flex items-center gap-2">
                        Book This Service
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Planning Process
            </h2>
            <p className="text-muted-foreground">
              We follow a structured approach to ensure every event is planned and executed flawlessly.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Consultation', desc: 'We meet to understand your vision, preferences, and requirements.' },
              { step: '02', title: 'Planning', desc: 'Our team creates a detailed plan including timeline, budget, and vendors.' },
              { step: '03', title: 'Coordination', desc: 'We handle all vendor communications, logistics, and preparations.' },
              { step: '04', title: 'Execution', desc: 'On the day, we manage everything so you can enjoy your celebration.' },
            ].map((item) => (
              <div key={item.step} className="relative">
                <div className="bg-card p-8 rounded-2xl shadow-lg h-full">
                  <span className="font-serif text-5xl font-bold text-primary/10">{item.step}</span>
                  <h3 className="font-serif text-xl font-bold text-foreground mt-4 mb-3">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
                {item.step !== '04' && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-accent" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}

function getServiceFeatures(serviceId: string): string[] {
  const features: Record<string, string[]> = {
    'wedding-planning': [
      'Complete wedding coordination from start to finish',
      'Venue selection and booking assistance',
      'Vendor management and negotiations',
      'Timeline and budget planning',
      'Day-of coordination and management',
    ],
    'engagement-ceremony': [
      'Venue decoration and setup',
      'Ring ceremony coordination',
      'Photography arrangements',
      'Catering coordination',
      'Guest management',
    ],
    'haldi-mehendi': [
      'Traditional setup and decoration',
      'Mehendi artist coordination',
      'Music and entertainment',
      'Snacks and refreshments',
      'Photo booth arrangements',
    ],
    'reception': [
      'Grand stage decoration',
      'Lighting and ambiance setup',
      'Entertainment coordination',
      'Full catering management',
      'Guest seating arrangements',
    ],
    'birthday': [
      'Theme-based decoration',
      'Cake and catering coordination',
      'Entertainment and games',
      'Return gift arrangements',
      'Photography services',
    ],
    'anniversary': [
      'Milestone celebration planning',
      'Memory photo/video setup',
      'Special cake arrangements',
      'Family gathering coordination',
      'Surprise element planning',
    ],
    'corporate': [
      'Conference and seminar setup',
      'Product launch events',
      'Team building activities',
      'Award ceremonies',
      'Corporate dinner events',
    ],
    'cultural': [
      'Traditional Bihu celebrations',
      'Cultural program coordination',
      'Traditional food arrangements',
      'Folk artist bookings',
      'Traditional decor elements',
    ],
    'stage-decoration': [
      'Custom stage designs',
      'Floral arrangements',
      'Lighting design',
      'Backdrop creation',
      'Prop arrangements',
    ],
    'venue-decoration': [
      'Entrance decoration',
      'Indoor/outdoor setup',
      'Table arrangements',
      'Ceiling and wall decor',
      'Pathway decoration',
    ],
    'catering': [
      'Menu planning and customization',
      'Caterer selection and booking',
      'Traditional Assamese cuisine',
      'Multi-cuisine options',
      'Service staff coordination',
    ],
    'photography': [
      'Photographer recommendations',
      'Videographer coordination',
      'Pre-wedding shoots',
      'Drone coverage arrangements',
      'Album and editing services',
    ],
  }
  
  return features[serviceId] || [
    'Professional planning and coordination',
    'Vendor management',
    'Day-of coordination',
    'Customized solutions',
  ]
}
