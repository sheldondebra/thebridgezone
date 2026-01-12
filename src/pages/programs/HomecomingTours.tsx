import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';
import ScrollReveal from '@/components/ScrollReveal';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Plane, MapPin, Users, Heart, ArrowLeft } from 'lucide-react';

import eventAirportWelcome from '@/assets/event-airport-welcome.jpg';
import eventAkwaabaGroup from '@/assets/event-akwaaba-group.jpg';
import eventTraditionalDance from '@/assets/event-traditional-dance.jpg';
import eventKenteCouple from '@/assets/event-kente-couple.jpg';

const HomecomingTours = () => {
  return (
    <Layout>
      <PageHeader 
        title="Homecoming Tours" 
        subtitle="Immersive cultural journeys reconnecting the diaspora with ancestral roots"
      />

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Back Link */}
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-montserrat text-sm mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <ScrollReveal animation="fade-up">
              <div className="space-y-6">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <Plane className="w-8 h-8 text-primary" />
                </div>
                <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground">
                  More Than Tourism
                </h2>
                <p className="font-montserrat text-muted-foreground text-lg leading-relaxed">
                  The Bridge Zone Global's Homecoming Tours are immersive cultural journeys designed to reconnect members of the African diaspora with their ancestral roots in Ghana. These experiences go beyond tourism.
                </p>
                <p className="font-montserrat text-muted-foreground leading-relaxed">
                  Participants engage directly with local communities, history, and traditions through curated visits, guided conversations, and shared cultural moments. From historic landmarks to contemporary cultural spaces, each tour is intentional.
                </p>
                <p className="font-montserrat text-muted-foreground leading-relaxed">
                  The goal is reconnection, understanding, and a deeper sense of belonging rooted in lived experience rather than surface-level travel.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="fade-left" delay={200}>
              <div className="relative">
                <img 
                  src={eventAirportWelcome} 
                  alt="Homecoming tour welcome" 
                  className="rounded-2xl shadow-2xl w-full object-cover aspect-[4/3]"
                />
                <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 rounded-xl shadow-lg">
                  <p className="font-playfair text-3xl font-bold">100+</p>
                  <p className="font-montserrat text-sm">Travelers Connected</p>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Features Grid */}
          <ScrollReveal animation="fade-up">
            <div className="grid md:grid-cols-3 gap-8 mb-20">
              <div className="bg-card border border-border rounded-2xl p-8 text-center">
                <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-7 h-7 text-accent" />
                </div>
                <h3 className="font-playfair text-xl font-bold text-foreground mb-3">Historic Landmarks</h3>
                <p className="font-montserrat text-sm text-muted-foreground">
                  Visit significant historical sites that tell the story of African heritage and resilience.
                </p>
              </div>
              <div className="bg-card border border-border rounded-2xl p-8 text-center">
                <div className="w-14 h-14 rounded-xl bg-highlight/10 flex items-center justify-center mx-auto mb-4">
                  <Users className="w-7 h-7 text-highlight" />
                </div>
                <h3 className="font-playfair text-xl font-bold text-foreground mb-3">Community Engagement</h3>
                <p className="font-montserrat text-sm text-muted-foreground">
                  Connect directly with local communities through meaningful cultural exchanges.
                </p>
              </div>
              <div className="bg-card border border-border rounded-2xl p-8 text-center">
                <div className="w-14 h-14 rounded-xl bg-ghana-gold/10 flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-7 h-7 text-ghana-gold" />
                </div>
                <h3 className="font-playfair text-xl font-bold text-foreground mb-3">Cultural Immersion</h3>
                <p className="font-montserrat text-sm text-muted-foreground">
                  Experience traditions, ceremonies, and daily life in authentic settings.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Gallery Section */}
          <ScrollReveal animation="fade-up">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
              <img 
                src={eventAkwaabaGroup} 
                alt="Tour group" 
                className="rounded-xl w-full object-cover aspect-square"
              />
              <img 
                src={eventTraditionalDance} 
                alt="Traditional dance" 
                className="rounded-xl w-full object-cover aspect-square"
              />
              <img 
                src={eventKenteCouple} 
                alt="Cultural experience" 
                className="rounded-xl w-full object-cover aspect-square md:col-span-2 lg:col-span-1"
              />
            </div>
          </ScrollReveal>

          {/* CTA */}
          <div className="text-center">
            <Button variant="gold" size="lg" asChild>
              <Link to="/contact">Plan Your Homecoming Journey</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default HomecomingTours;
