import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { ContactCTA } from '@/components/sections/contact-cta'
import { packages } from '@/lib/data/packages'
import { Button } from '@/components/ui/button'
import { Check, Star, Phone } from 'lucide-react'
import { cn } from '@/lib/utils'

export const metadata = {
  title: 'Packages | Luit Events - Wedding & Event Planner in Guwahati',
  description: 'Explore our wedding and event planning packages. Choose from Silver, Gold, or Platinum packages tailored to your needs and budget.',
}

export default function PackagesPage() {
  return (
    <main>
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-12 h-0.5 bg-accent" />
              <span className="text-sm font-medium text-accent uppercase tracking-wider">Our Packages</span>
              <span className="w-12 h-0.5 bg-accent" />
            </div>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
              Choose Your Perfect Package
            </h1>
            <p className="text-xl text-primary-foreground/80 leading-relaxed">
              We offer flexible packages designed to meet different needs and budgets. 
              Each package can be customized to your specific requirements.
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Packages */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {packages.map((pkg) => (
              <div
                key={pkg.id}
                className={cn(
                  'relative bg-card rounded-2xl shadow-lg hover:shadow-xl transition-shadow overflow-hidden',
                  pkg.highlighted && 'ring-2 ring-accent scale-105 z-10'
                )}
              >
                {/* Popular Badge */}
                {pkg.highlighted && (
                  <div className="absolute top-0 right-0 bg-accent text-accent-foreground px-4 py-1 text-sm font-medium rounded-bl-xl flex items-center gap-1">
                    <Star className="h-4 w-4" />
                    Most Popular
                  </div>
                )}

                <div className="p-8">
                  {/* Package Header */}
                  <div className="text-center mb-8">
                    <h3 className="font-serif text-2xl font-bold text-foreground mb-2">
                      {pkg.name}
                    </h3>
                    <p className="text-muted-foreground">{pkg.tagline}</p>
                  </div>

                  {/* Features */}
                  <ul className="space-y-4 mb-8">
                    {pkg.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="h-3 w-3 text-accent" />
                        </div>
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <div className="space-y-3">
                    <Button
                      asChild
                      className={cn(
                        'w-full',
                        pkg.highlighted
                          ? 'bg-accent hover:bg-accent/90 text-accent-foreground'
                          : 'bg-primary hover:bg-primary/90'
                      )}
                    >
                      <Link href="/book">Get This Package</Link>
                    </Button>
                    <Button asChild variant="outline" className="w-full">
                      <a
                        href={`https://wa.me/919876543210?text=Hello%20Luit%20Events!%20I%20am%20interested%20in%20the%20${pkg.name}.`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2"
                      >
                        <Phone className="h-4 w-4" />
                        Inquire on WhatsApp
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Custom Package Note */}
          <div className="text-center mt-16 p-8 bg-muted/50 rounded-2xl max-w-3xl mx-auto">
            <h3 className="font-serif text-2xl font-bold text-foreground mb-4">
              Need a Custom Package?
            </h3>
            <p className="text-muted-foreground mb-6">
              Every event is unique. If our standard packages don&apos;t quite fit your needs, 
              we&apos;d be happy to create a customized package just for you.
            </p>
            <Button asChild>
              <Link href="/contact">Contact Us for Custom Quote</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-4">
              {[
                {
                  q: 'Can I customize a package?',
                  a: 'Absolutely! Our packages are starting points. We can add or modify services based on your specific needs and budget.',
                },
                {
                  q: 'What is the booking process?',
                  a: 'Start with a free consultation where we discuss your vision. Once you choose a package, we create a detailed proposal and timeline.',
                },
                {
                  q: 'How far in advance should I book?',
                  a: 'We recommend booking 6-12 months in advance for weddings, and 2-3 months for other events to ensure availability.',
                },
                {
                  q: 'Do you work outside Guwahati?',
                  a: 'Yes! We plan events throughout Assam and Northeast India. Destination events may have additional travel charges.',
                },
                {
                  q: 'What is your payment structure?',
                  a: 'We typically require a 30% advance to confirm booking, with the balance paid in installments before the event.',
                },
              ].map((faq, index) => (
                <div key={index} className="bg-card rounded-xl p-6 shadow-sm">
                  <h4 className="font-semibold text-foreground mb-2">{faq.q}</h4>
                  <p className="text-sm text-muted-foreground">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactCTA />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
