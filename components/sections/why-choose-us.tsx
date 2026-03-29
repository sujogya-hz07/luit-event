import { Palette, Users, Heart, Handshake } from 'lucide-react'

const reasons = [
  {
    icon: Palette,
    title: 'Creative Event Design',
    description: 'We bring unique, innovative designs that blend traditional Assamese aesthetics with modern elegance, creating visually stunning celebrations.',
  },
  {
    icon: Users,
    title: 'Professional Coordination',
    description: 'Our experienced team ensures seamless execution of every event detail, from vendor management to timeline coordination.',
  },
  {
    icon: Heart,
    title: 'Cultural Wedding Expertise',
    description: 'Deep understanding of Assamese traditions and Northeast Indian customs ensures authentic, respectful cultural celebrations.',
  },
  {
    icon: Handshake,
    title: 'Trusted Vendor Network',
    description: 'Access to the best caterers, photographers, decorators, and entertainers in the region through our established partnerships.',
  },
]

export function WhyChooseUs() {
  return (
    <section className="py-20 lg:py-28 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="w-12 h-0.5 bg-accent" />
            <span className="text-sm font-medium text-accent uppercase tracking-wider">Why Choose Us</span>
            <span className="w-12 h-0.5 bg-accent" />
          </div>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-balance">
            What Makes Luit Events Special
          </h2>
          <p className="text-primary-foreground/80 leading-relaxed">
            With years of experience and a passion for perfection, we deliver exceptional 
            events that exceed expectations.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => (
            <div
              key={reason.title}
              className="group p-8 rounded-2xl bg-primary-foreground/5 hover:bg-primary-foreground/10 border border-primary-foreground/10 transition-all duration-300"
            >
              {/* Icon */}
              <div className="w-16 h-16 rounded-xl bg-accent/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <reason.icon className="h-8 w-8 text-accent" />
              </div>

              {/* Number */}
              <span className="text-5xl font-serif font-bold text-primary-foreground/10 absolute -top-4 -right-2">
                0{index + 1}
              </span>

              {/* Content */}
              <h3 className="font-serif text-xl font-semibold mb-3">{reason.title}</h3>
              <p className="text-sm text-primary-foreground/70 leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
