import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';
import Events from '@/components/Events';
import ScrollReveal from '@/components/ScrollReveal';
import ParallaxSection from '@/components/ParallaxSection';
import { Calendar, MapPin, Users, Clock, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import gallery4 from '@/assets/gallery-4.png';
import gallery5 from '@/assets/gallery-5.png';
import heroCommunity from '@/assets/hero-community.png';

const eventTypes = [
  {
    title: 'Cultural Celebrations',
    description: 'Annual festivals celebrating African heritage, music, and traditions.',
    icon: Calendar,
  },
  {
    title: 'Networking Events',
    description: 'Connecting diaspora professionals and entrepreneurs.',
    icon: Users,
  },
  {
    title: 'Educational Workshops',
    description: 'Learning opportunities about history, culture, and business.',
    icon: Clock,
  },
  {
    title: 'Community Gatherings',
    description: 'Building connections within local diaspora communities.',
    icon: MapPin,
  },
];

const highlights = [
  'Essence Festival of Culture - New Orleans',
  'National Urban League Conference - Nashville',
  'CBC Annual Legislative Conference',
  'Wisdom of State Dinners',
  'HBCU Campus Tours',
  'Passport DC Embassy Showcase',
];

const EventsPage = () => {
  return (
    <Layout>
      <PageHeader
        title="Events & Programs"
        subtitle="Join our vibrant community through cultural celebrations, educational programs, and transformative gatherings."
      />

      {/* Event Types */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <ScrollReveal animation="fade-up">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="font-montserrat text-xs font-semibold text-primary uppercase tracking-widest">
                What We Offer
              </span>
              <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
                Types of Events
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {eventTypes.map((type, index) => (
              <ScrollReveal key={type.title} animation="fade-up" delay={index * 100}>
                <div className="bg-card border border-border rounded-xl p-6 text-center hover-lift h-full group">
                  <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    <type.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <h3 className="font-playfair text-lg font-bold text-foreground mb-2">
                    {type.title}
                  </h3>
                  <p className="font-montserrat text-sm text-muted-foreground">
                    {type.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 2026 Highlights */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <ScrollReveal animation="fade-up">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-10">
                <span className="font-montserrat text-xs font-semibold text-primary uppercase tracking-widest">
                  2026 Campaign
                </span>
                <h2 className="font-playfair text-2xl md:text-3xl font-bold text-foreground mt-2">
                  Akwamu Rising Highlights
                </h2>
              </div>
              
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                {highlights.map((highlight, index) => (
                  <ScrollReveal key={highlight} animation="zoom-in" delay={index * 75}>
                    <div className="flex items-center gap-3 bg-card border border-border rounded-lg p-4 hover:border-primary/30 transition-colors">
                      <Star className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="font-montserrat text-sm text-foreground">{highlight}</span>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Upcoming Events Component */}
      <Events />

      {/* Past Events Gallery */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <ScrollReveal animation="fade-up">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="font-montserrat text-xs font-semibold text-primary uppercase tracking-widest">
                Memories
              </span>
              <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
                Past Events
              </h2>
              <p className="font-montserrat text-muted-foreground">
                Moments from our gatherings around the world.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-8">
            <ScrollReveal animation="fade-right">
              <div className="group relative overflow-hidden rounded-2xl aspect-video">
                <img
                  src={gallery4}
                  alt="Past event"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                  <div>
                    <h4 className="font-playfair text-xl font-bold text-secondary-foreground">Year of Return Gala</h4>
                    <p className="font-montserrat text-sm text-secondary-foreground/80">Accra, Ghana 2023</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
            
            <ScrollReveal animation="fade-left" delay={150}>
              <div className="group relative overflow-hidden rounded-2xl aspect-video">
                <img
                  src={gallery5}
                  alt="Past event"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                  <div>
                    <h4 className="font-playfair text-xl font-bold text-secondary-foreground">Diaspora Summit</h4>
                    <p className="font-montserrat text-sm text-secondary-foreground/80">Panama City, 2023</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Parallax CTA */}
      <ParallaxSection
        backgroundImage={heroCommunity}
        speed={0.3}
        className="py-32"
        overlayOpacity={0.75}
      >
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <ScrollReveal animation="zoom-in">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-white mb-6">
              Want to Host an Event?
            </h2>
            <p className="font-montserrat text-white/90 text-lg max-w-2xl mx-auto mb-8">
              Partner with us to bring cultural events to your community and create lasting connections.
            </p>
            <Button variant="gold" size="lg" asChild className="hover-scale">
              <Link to="/contact">Get in Touch</Link>
            </Button>
          </ScrollReveal>
        </div>
      </ParallaxSection>
    </Layout>
  );
};

export default EventsPage;
