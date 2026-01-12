import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';
import ScrollReveal from '@/components/ScrollReveal';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Users, MessageCircle, Heart, Globe, ArrowLeft } from 'lucide-react';

import eventGroupNetworking from '@/assets/event-group-networking.jpg';
import eventDiasporaDinner from '@/assets/event-diaspora-dinner.jpg';
import eventHolidayGroup from '@/assets/event-holiday-group.jpg';

const CommunityBuilding = () => {
  return (
    <Layout>
      <PageHeader 
        title="Community Building" 
        subtitle="Creating spaces for meaningful connection and collective growth"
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
                <div className="w-16 h-16 rounded-2xl bg-ghana-gold/10 flex items-center justify-center">
                  <Users className="w-8 h-8 text-ghana-gold" />
                </div>
                <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground">
                  Presence, Trust, and Shared Purpose
                </h2>
                <p className="font-montserrat text-muted-foreground text-lg leading-relaxed">
                  Community is built through presence, trust, and shared purpose. The Bridge Zone Global creates spaces where people can connect across cultures, generations, and borders.
                </p>
                <p className="font-montserrat text-muted-foreground leading-relaxed">
                  Through events, dialogues, and collaborative initiatives, the organization encourages meaningful relationships and collective problem-solving. These spaces are designed to foster mutual respect, cultural exchange, and a sense of responsibility toward shared progress.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="fade-left" delay={200}>
              <div className="relative">
                <img 
                  src={eventGroupNetworking} 
                  alt="Community gathering" 
                  className="rounded-2xl shadow-2xl w-full object-cover aspect-[4/3]"
                />
                <div className="absolute -bottom-6 -right-6 bg-ghana-gold text-ghana-gold-foreground p-6 rounded-xl shadow-lg">
                  <p className="font-playfair text-3xl font-bold">500+</p>
                  <p className="font-montserrat text-sm">Community Members</p>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Features Grid */}
          <ScrollReveal animation="fade-up">
            <div className="grid md:grid-cols-3 gap-8 mb-20">
              <div className="bg-card border border-border rounded-2xl p-8 text-center">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <MessageCircle className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-playfair text-xl font-bold text-foreground mb-3">Dialogues & Forums</h3>
                <p className="font-montserrat text-sm text-muted-foreground">
                  Facilitating meaningful conversations that bridge perspectives and build understanding.
                </p>
              </div>
              <div className="bg-card border border-border rounded-2xl p-8 text-center">
                <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-7 h-7 text-accent" />
                </div>
                <h3 className="font-playfair text-xl font-bold text-foreground mb-3">Cultural Exchange</h3>
                <p className="font-montserrat text-sm text-muted-foreground">
                  Celebrating diversity while finding common ground through shared experiences.
                </p>
              </div>
              <div className="bg-card border border-border rounded-2xl p-8 text-center">
                <div className="w-14 h-14 rounded-xl bg-highlight/10 flex items-center justify-center mx-auto mb-4">
                  <Globe className="w-7 h-7 text-highlight" />
                </div>
                <h3 className="font-playfair text-xl font-bold text-foreground mb-3">Collaborative Initiatives</h3>
                <p className="font-montserrat text-sm text-muted-foreground">
                  Working together on projects that create positive change in our communities.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Gallery Section */}
          <ScrollReveal animation="fade-up">
            <div className="grid md:grid-cols-2 gap-6 mb-16">
              <img 
                src={eventDiasporaDinner} 
                alt="Community dinner" 
                className="rounded-xl w-full object-cover aspect-video"
              />
              <img 
                src={eventHolidayGroup} 
                alt="Group celebration" 
                className="rounded-xl w-full object-cover aspect-video"
              />
            </div>
          </ScrollReveal>

          {/* CTA */}
          <div className="text-center">
            <Button variant="gold" size="lg" asChild>
              <Link to="/get-involved">Join Our Community</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default CommunityBuilding;
