'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Heart, Gem, PartyPopper, Building2, Music2, Flower2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const featuredServices = [
  {
    id: 'wedding',
    title: 'Wedding Planning',
    description: 'Complete wedding planning from venue selection to the grand celebration day.',
    icon: Heart,
    image: '/images/services/wedding.jpg',
    color: 'bg-primary/10',
  },
  {
    id: 'engagement',
    title: 'Engagement Ceremony',
    description: 'Beautiful engagement ceremonies that mark the beginning of your forever.',
    icon: Gem,
    image: '/images/services/engagement.jpg',
    color: 'bg-accent/10',
  },
  {
    id: 'reception',
    title: 'Reception Events',
    description: 'Grand reception events with elegant decor and seamless coordination.',
    icon: PartyPopper,
    image: '/images/services/reception.jpg',
    color: 'bg-primary/10',
  },
  {
    id: 'corporate',
    title: 'Corporate Events',
    description: 'Professional corporate event management for conferences and celebrations.',
    icon: Building2,
    image: '/images/services/corporate.jpg',
    color: 'bg-accent/10',
  },
  {
    id: 'cultural',
    title: 'Cultural Events',
    description: 'Authentic Assamese cultural celebrations including Bihu and festivals.',
    icon: Music2,
    image: '/images/services/cultural.jpg',
    color: 'bg-primary/10',
  },
  {
    id: 'decoration',
    title: 'Stage Decoration',
    description: 'Stunning stage designs with floral arrangements and thematic decor.',
    icon: Flower2,
    image: '/images/services/stage.jpg',
    color: 'bg-accent/10',
  },
]

export function ServicesPreview() {
  return (
    <section className="py-20 lg:py-28 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="w-12 h-0.5 bg-accent" />
            <span className="text-sm font-medium text-accent uppercase tracking-wider">Our Services</span>
            <span className="w-12 h-0.5 bg-accent" />
          </div>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Comprehensive Event Services
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            From intimate ceremonies to grand celebrations, we offer a complete range of event 
            planning and management services tailored to your needs.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {featuredServices.map((service, index) => (
            <Link
              key={service.id}
              href={`/services#${service.id}`}
              className={cn(
                'group relative bg-card rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300',
                index === 0 && 'md:col-span-2 lg:col-span-1'
              )}
            >
              {/* Image */}
              <div className="aspect-[4/3] relative overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
                
                {/* Icon */}
                <div className={cn(
                  'absolute top-4 right-4 w-12 h-12 rounded-full flex items-center justify-center',
                  service.color
                )}>
                  <service.icon className="h-6 w-6 text-primary" />
                </div>
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="font-serif text-xl font-semibold text-primary-foreground mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-primary-foreground/80 mb-4 line-clamp-2">
                  {service.description}
                </p>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-accent group-hover:gap-3 transition-all">
                  Learn More
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Button asChild size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
            <Link href="/services" className="flex items-center gap-2">
              View All Services
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
