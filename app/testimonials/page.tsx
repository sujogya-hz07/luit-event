import Image from 'next/image'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { ContactCTA } from '@/components/sections/contact-cta'
import { testimonials } from '@/lib/data/testimonials'
import { Star, Quote } from 'lucide-react'

export const metadata = {
  title: 'Testimonials | Luit Events - Wedding & Event Planner in Guwahati',
  description: 'Read what our happy clients say about their experience with Luit Events. Discover why we are the trusted choice for weddings and events in Assam.',
}

export default function TestimonialsPage() {
  return (
    <main>
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-12 h-0.5 bg-accent" />
              <span className="text-sm font-medium text-accent uppercase tracking-wider">Testimonials</span>
              <span className="w-12 h-0.5 bg-accent" />
            </div>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
              What Our Clients Say
            </h1>
            <p className="text-xl text-primary-foreground/80 leading-relaxed">
              Don&apos;t just take our word for it. Here&apos;s what the happy couples and 
              families we&apos;ve worked with have to say about their experience.
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Stats */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto text-center">
            <div>
              <p className="font-serif text-4xl font-bold text-primary">500+</p>
              <p className="text-sm text-muted-foreground">Happy Clients</p>
            </div>
            <div>
              <p className="font-serif text-4xl font-bold text-primary">5.0</p>
              <p className="text-sm text-muted-foreground">Average Rating</p>
            </div>
            <div>
              <p className="font-serif text-4xl font-bold text-primary">100%</p>
              <p className="text-sm text-muted-foreground">Recommend Us</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-card rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow relative"
              >
                <Quote className="h-12 w-12 text-accent/20 absolute top-6 right-6" />
                
                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-foreground/80 leading-relaxed mb-8 italic">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>

                {/* Client Info */}
                <div className="flex items-center gap-4 pt-6 border-t border-border">
                  <div className="w-14 h-14 rounded-full overflow-hidden relative">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-accent font-medium">{testimonial.event}</p>
                    <p className="text-xs text-muted-foreground">{testimonial.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Testimonials Placeholder */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              Video Testimonials
            </h2>
            <p className="text-muted-foreground">
              Watch our clients share their experience in their own words.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[1, 2].map((i) => (
              <div
                key={i}
                className="aspect-video bg-muted rounded-2xl flex items-center justify-center relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-primary/10" />
                <div className="text-center z-10">
                  <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center mx-auto mb-4">
                    <svg
                      className="w-6 h-6 text-accent-foreground ml-1"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                  <p className="text-sm text-muted-foreground">Coming Soon</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Share Your Story */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl font-bold mb-4">
            Share Your Story
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Had a great experience with Luit Events? We&apos;d love to hear from you! 
            Share your story and help other couples make their decision.
          </p>
          <a
            href="https://g.page/r/luitevents/review"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-accent hover:bg-accent/90 text-accent-foreground px-6 py-3 rounded-lg font-medium transition-colors"
          >
            Leave a Review on Google
          </a>
        </div>
      </section>

      <ContactCTA />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
