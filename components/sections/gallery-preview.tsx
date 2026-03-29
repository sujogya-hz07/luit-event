'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

const galleryImages = [
  { src: '/images/gallery/wedding-1.jpg', alt: 'Assamese wedding ceremony', span: 'col-span-2 row-span-2' },
  { src: '/images/gallery/stage-1.jpg', alt: 'Beautiful stage decoration', span: 'col-span-1 row-span-1' },
  { src: '/images/gallery/reception-1.jpg', alt: 'Grand reception venue', span: 'col-span-1 row-span-1' },
  { src: '/images/gallery/haldi-1.jpg', alt: 'Vibrant haldi ceremony', span: 'col-span-1 row-span-1' },
  { src: '/images/gallery/engagement-1.jpg', alt: 'Engagement celebration', span: 'col-span-1 row-span-1' },
  { src: '/images/gallery/cultural-1.jpg', alt: 'Cultural event', span: 'col-span-2 row-span-1' },
]

export function GalleryPreview() {
  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-12 h-0.5 bg-accent" />
              <span className="text-sm font-medium text-accent uppercase tracking-wider">Portfolio</span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">
              Our Recent Work
            </h2>
          </div>
          <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground w-fit">
            <Link href="/gallery" className="flex items-center gap-2">
              View Full Gallery
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px] md:auto-rows-[250px]">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className={`relative rounded-xl overflow-hidden group cursor-pointer ${image.span}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              {/* Overlay on Hover */}
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/40 transition-colors duration-300 flex items-center justify-center">
                <span className="text-primary-foreground font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  View
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 p-8 bg-card rounded-2xl shadow-lg">
          <div className="text-center">
            <p className="font-serif text-3xl md:text-4xl font-bold text-primary">250+</p>
            <p className="text-sm text-muted-foreground mt-1">Weddings</p>
          </div>
          <div className="text-center">
            <p className="font-serif text-3xl md:text-4xl font-bold text-primary">100+</p>
            <p className="text-sm text-muted-foreground mt-1">Corporate Events</p>
          </div>
          <div className="text-center">
            <p className="font-serif text-3xl md:text-4xl font-bold text-primary">150+</p>
            <p className="text-sm text-muted-foreground mt-1">Cultural Celebrations</p>
          </div>
          <div className="text-center">
            <p className="font-serif text-3xl md:text-4xl font-bold text-primary">50+</p>
            <p className="text-sm text-muted-foreground mt-1">Destination Events</p>
          </div>
        </div>
      </div>
    </section>
  )
}
