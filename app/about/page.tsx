import Image from 'next/image'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { ContactCTA } from '@/components/sections/contact-cta'
import { Award, Users, Heart, Sparkles, Target, Eye, MapPin } from 'lucide-react'

export const metadata = {
  title: 'About Us | Luit Events - Wedding & Event Planner in Guwahati',
  description: 'Learn about Luit Events, the premier wedding and event planning company in Guwahati, Assam. Discover our story, mission, and passion for creating unforgettable celebrations.',
}

const stats = [
  { icon: Award, value: '10+', label: 'Years of Experience' },
  { icon: Users, value: '500+', label: 'Events Completed' },
  { icon: Heart, value: '250+', label: 'Weddings Planned' },
  { icon: Sparkles, value: '100%', label: 'Client Satisfaction' },
]

const values = [
  {
    icon: Target,
    title: 'Our Mission',
    description: 'To transform every celebration into an unforgettable experience by blending Assamese cultural traditions with modern elegance, ensuring each event reflects the unique personality and dreams of our clients.',
  },
  {
    icon: Eye,
    title: 'Our Vision',
    description: 'To be the most trusted and creative event planning company in Northeast India, known for our exceptional service, innovative designs, and deep respect for cultural heritage.',
  },
  {
    icon: Heart,
    title: 'Our Values',
    description: 'We believe in integrity, creativity, attention to detail, and putting our clients first. Every event we plan is infused with passion, dedication, and a commitment to excellence.',
  },
]

const team = [
  {
    name: 'Priya Borah',
    role: 'Founder & Lead Planner',
    image: '/images/team/priya.jpg',
    bio: 'With over 15 years of experience in event planning, Priya brings creativity and precision to every celebration.',
  },
  {
    name: 'Rajiv Kalita',
    role: 'Creative Director',
    image: '/images/team/rajiv.jpg',
    bio: 'Rajiv transforms visions into stunning visual experiences with his innovative design approach.',
  },
  {
    name: 'Ananya Sharma',
    role: 'Senior Coordinator',
    image: '/images/team/ananya.jpg',
    bio: 'Ananya ensures every event runs smoothly with her exceptional organizational skills.',
  },
]

export default function AboutPage() {
  return (
    <main>
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-12 h-0.5 bg-accent" />
              <span className="text-sm font-medium text-accent uppercase tracking-wider">About Us</span>
            </div>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
              Crafting Beautiful Celebrations Since 2014
            </h1>
            <p className="text-xl text-primary-foreground/80 leading-relaxed">
              Luit Events is a premier wedding and event planning company based in Guwahati, 
              Assam, dedicated to creating magical moments that last a lifetime.
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Our Story */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-xl relative">
                <Image
                  src="/images/about/story.jpg"
                  alt="Luit Events journey"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-accent text-accent-foreground p-6 rounded-xl shadow-lg">
                <p className="font-serif text-4xl font-bold">2014</p>
                <p className="text-sm">Founded in Guwahati</p>
              </div>
            </div>
            
            <div className="space-y-6">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
                Our Story
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Luit Events was born from a deep love for Assamese culture and a passion for 
                  creating beautiful celebrations. Founded in 2014 by Priya Borah, what started 
                  as a small family venture has grown into one of the most trusted event planning 
                  companies in Northeast India.
                </p>
                <p>
                  The name &ldquo;Luit&rdquo; comes from the beloved Brahmaputra River, known locally as 
                  Luit, which flows through the heart of Assam. Just as the river connects communities 
                  and brings life to the region, we strive to bring people together through 
                  memorable celebrations.
                </p>
                <p>
                  Over the years, we&apos;ve had the privilege of planning over 500 events, from 
                  intimate family gatherings to grand destination weddings. Each event has taught 
                  us something new and strengthened our commitment to excellence.
                </p>
              </div>
              
              <div className="flex items-center gap-4 pt-4">
                <MapPin className="h-5 w-5 text-accent" />
                <span className="text-foreground font-medium">Based in Guwahati, Serving All of Northeast India</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="h-8 w-8 text-primary" />
                </div>
                <p className="font-serif text-4xl font-bold text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              What Drives Us
            </h2>
            <p className="text-muted-foreground">
              Our commitment to excellence is guided by our mission, vision, and core values.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value) => (
              <div key={value.title} className="bg-card p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                  <value.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-bold text-foreground mb-4">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-12 h-0.5 bg-accent" />
              <span className="text-sm font-medium text-accent uppercase tracking-wider">Our Team</span>
              <span className="w-12 h-0.5 bg-accent" />
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              Meet the Experts
            </h2>
            <p className="text-muted-foreground">
              Our dedicated team brings passion, creativity, and expertise to every event.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {team.map((member) => (
              <div key={member.name} className="bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow group">
                <div className="aspect-[3/4] relative overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="font-serif text-xl font-bold text-foreground">{member.name}</h3>
                  <p className="text-sm text-accent font-medium mb-3">{member.role}</p>
                  <p className="text-sm text-muted-foreground">{member.bio}</p>
                </div>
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
