import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { HeroSection } from '@/components/sections/hero'
import { AboutPreview } from '@/components/sections/about-preview'
import { ServicesPreview } from '@/components/sections/services-preview'
import { GalleryPreview } from '@/components/sections/gallery-preview'
import { WhyChooseUs } from '@/components/sections/why-choose-us'
import { TestimonialsPreview } from '@/components/sections/testimonials-preview'
import { ContactCTA } from '@/components/sections/contact-cta'

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <AboutPreview />
      <ServicesPreview />
      <GalleryPreview />
      <WhyChooseUs />
      <TestimonialsPreview />
      <ContactCTA />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
