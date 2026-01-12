import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';
import ScrollReveal from '@/components/ScrollReveal';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Heart, Stethoscope, Home, Droplets, ArrowLeft } from 'lucide-react';

import eventLeadersFist from '@/assets/event-leaders-fist.jpg';
import communityMeetingEdited from '@/assets/community-meeting-edited.jpg';
import eventSmileSuit from '@/assets/event-smile-suit.jpg';

const HumanitarianOutreach = () => {
  return (
    <Layout>
      <PageHeader 
        title="Humanitarian Outreach" 
        subtitle="Direct support for underserved communities"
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
                <div className="w-16 h-16 rounded-2xl bg-ghana-red/10 flex items-center justify-center">
                  <Heart className="w-8 h-8 text-ghana-red" />
                </div>
                <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground">
                  Impact Rooted in Dignity
                </h2>
                <p className="font-montserrat text-muted-foreground text-lg leading-relaxed">
                  The Bridge Zone Global's humanitarian outreach focuses on direct, practical support for underserved communities. Initiatives include access to healthcare, infrastructure development, and essential services that address immediate needs while supporting long-term stability.
                </p>
                <p className="font-montserrat text-muted-foreground leading-relaxed">
                  This work is guided by collaboration with local leaders and communities to ensure efforts are respectful, effective, and sustainable. The aim is impact rooted in dignity, not dependency.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="fade-left" delay={200}>
              <div className="relative">
                <img 
                  src={eventLeadersFist} 
                  alt="Community support" 
                  className="rounded-2xl shadow-2xl w-full object-cover aspect-[4/3]"
                />
                <div className="absolute -bottom-6 -right-6 bg-ghana-red text-white p-6 rounded-xl shadow-lg">
                  <p className="font-playfair text-3xl font-bold">1000+</p>
                  <p className="font-montserrat text-sm">Lives Impacted</p>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Features Grid */}
          <ScrollReveal animation="fade-up">
            <div className="grid md:grid-cols-3 gap-8 mb-20">
              <div className="bg-card border border-border rounded-2xl p-8 text-center">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Stethoscope className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-playfair text-xl font-bold text-foreground mb-3">Healthcare Access</h3>
                <p className="font-montserrat text-sm text-muted-foreground">
                  Providing medical supplies, health screenings, and connecting communities with healthcare resources.
                </p>
              </div>
              <div className="bg-card border border-border rounded-2xl p-8 text-center">
                <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <Home className="w-7 h-7 text-accent" />
                </div>
                <h3 className="font-playfair text-xl font-bold text-foreground mb-3">Infrastructure</h3>
                <p className="font-montserrat text-sm text-muted-foreground">
                  Building and improving community facilities, schools, and essential infrastructure.
                </p>
              </div>
              <div className="bg-card border border-border rounded-2xl p-8 text-center">
                <div className="w-14 h-14 rounded-xl bg-highlight/10 flex items-center justify-center mx-auto mb-4">
                  <Droplets className="w-7 h-7 text-highlight" />
                </div>
                <h3 className="font-playfair text-xl font-bold text-foreground mb-3">Essential Services</h3>
                <p className="font-montserrat text-sm text-muted-foreground">
                  Ensuring access to clean water, sanitation, and other fundamental necessities.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Gallery Section */}
          <ScrollReveal animation="fade-up">
            <div className="grid md:grid-cols-2 gap-6 mb-16">
              <img 
                src={communityMeetingEdited} 
                alt="Community meeting" 
                className="rounded-xl w-full object-cover aspect-video"
              />
              <img 
                src={eventSmileSuit} 
                alt="Outreach program" 
                className="rounded-xl w-full object-cover aspect-video"
              />
            </div>
          </ScrollReveal>

          {/* CTA */}
          <div className="text-center">
            <Button variant="gold" size="lg" asChild>
              <Link to="/donate">Support Our Humanitarian Work</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default HumanitarianOutreach;
