import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Award, Users, Heart, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'

const features = [
  {
    icon: Award,
    title: '10+ Years',
    description: 'Of Excellence',
  },
  {
    icon: Users,
    title: '500+',
    description: 'Happy Couples',
  },
  {
    icon: Heart,
    title: 'Passion',
    description: 'For Perfection',
  },
  {
    icon: Sparkles,
    title: 'Creative',
    description: 'Designs',
  },
]

export function AboutPreview() {
  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Side */}
          <div className="relative">
            {/* Main Image */}
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/about/about-main.jpg"
                alt="Luit Events team at work"
                fill
                className="object-cover"
              />
            </div>
            
            {/* Floating Card */}
            <div className="absolute -bottom-6 -right-6 bg-card p-6 rounded-xl shadow-xl max-w-[200px]">
              <p className="font-serif text-3xl font-bold text-primary">500+</p>
              <p className="text-sm text-muted-foreground">Successfully Executed Events</p>
            </div>

            {/* Decorative Element */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-accent rounded-2xl -z-10" />
          </div>

          {/* Content Side */}
          <div className="space-y-6">
            {/* Section Label */}
            <div className="inline-flex items-center gap-2">
              <span className="w-12 h-0.5 bg-accent" />
              <span className="text-sm font-medium text-accent uppercase tracking-wider">About Us</span>
            </div>

            {/* Heading */}
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight text-balance">
              Creating Magical Moments in Northeast India
            </h2>

            {/* Description */}
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Based in the heart of Guwahati, Luit Events is a premier wedding and event planning 
                company that specializes in creating extraordinary celebrations. We draw inspiration 
                from the rich cultural heritage of Assam while incorporating modern elegance.
              </p>
              <p>
                Our team of experienced planners, decorators, and coordinators work tirelessly to 
                ensure every event is executed flawlessly. From intimate gatherings to grand 
                celebrations, we bring your vision to life with creativity and precision.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-6">
              {features.map((feature) => (
                <div key={feature.title} className="text-center p-4 bg-muted/50 rounded-lg">
                  <feature.icon className="h-6 w-6 mx-auto mb-2 text-accent" />
                  <p className="font-serif font-bold text-foreground">{feature.title}</p>
                  <p className="text-xs text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <Button asChild className="bg-primary hover:bg-primary/90">
              <Link href="/about" className="flex items-center gap-2">
                Learn More About Us
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
