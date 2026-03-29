import Link from 'next/link'
import Image from 'next/image'
import { Phone, Mail, Calendar } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function ContactCTA() {
  return (
    <section className="py-20 lg:py-28 bg-background relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,_var(--primary)_1px,_transparent_0)] bg-[size:40px_40px]" />
      </div>

      <div className="container mx-auto px-4 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content Side */}
          <div className="space-y-8">
            {/* Section Label */}
            <div className="inline-flex items-center gap-2">
              <span className="w-12 h-0.5 bg-accent" />
              <span className="text-sm font-medium text-accent uppercase tracking-wider">Get in Touch</span>
            </div>

            {/* Heading */}
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight text-balance">
              Ready to Plan Your Dream Event?
            </h2>

            {/* Description */}
            <p className="text-muted-foreground leading-relaxed text-lg">
              Let&apos;s create something beautiful together. Contact us today to discuss your 
              vision and discover how we can make your special day unforgettable.
            </p>

            {/* Contact Info */}
            <div className="space-y-4">
              <a
                href="tel:+919876543210"
                className="flex items-center gap-4 p-4 bg-card rounded-xl hover:shadow-md transition-shadow group"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Call Us</p>
                  <p className="font-semibold text-foreground">+91 98765 43210</p>
                </div>
              </a>

              <a
                href="mailto:hello@luitevents.com"
                className="flex items-center gap-4 p-4 bg-card rounded-xl hover:shadow-md transition-shadow group"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Mail className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email Us</p>
                  <p className="font-semibold text-foreground">hello@luitevents.com</p>
                </div>
              </a>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                <Link href="/book" className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Book a Consultation
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                <a
                  href="https://wa.me/919876543210?text=Hello%20Luit%20Events!%20I%20would%20like%20to%20discuss%20my%20event."
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Chat on WhatsApp
                </a>
              </Button>
            </div>
          </div>

          {/* Image Side */}
          <div className="relative lg:pl-8">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/cta/consultation.jpg"
                alt="Event consultation"
                fill
                className="object-cover"
              />
            </div>
            
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 bg-accent text-accent-foreground p-6 rounded-xl shadow-xl">
              <p className="font-serif text-3xl font-bold">Free</p>
              <p className="text-sm">Initial Consultation</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
