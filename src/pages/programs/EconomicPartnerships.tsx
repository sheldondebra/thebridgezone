import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';
import ScrollReveal from '@/components/ScrollReveal';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Handshake, TrendingUp, Globe, Building2, ArrowLeft } from 'lucide-react';

import eventGalaHandshake from '@/assets/event-gala-handshake.jpg';
import eventConferenceVip from '@/assets/event-conference-vip.jpg';
import eventRestaurantMeeting from '@/assets/event-restaurant-meeting.jpg';

const EconomicPartnerships = () => {
  return (
    <Layout>
      <PageHeader 
        title="Economic Partnerships" 
        subtitle="Building bridges for sustainable economic growth"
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
                <div className="w-16 h-16 rounded-2xl bg-highlight/10 flex items-center justify-center">
                  <Handshake className="w-8 h-8 text-highlight" />
                </div>
                <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground">
                  Strengthening Economic Ties
                </h2>
                <p className="font-montserrat text-muted-foreground text-lg leading-relaxed">
                  The Bridge Zone Global works to strengthen economic ties between the African diaspora and the continent through strategic partnerships. By connecting entrepreneurs, investors, and innovators, the organization creates pathways for sustainable business growth and shared prosperity.
                </p>
                <p className="font-montserrat text-muted-foreground leading-relaxed">
                  These partnerships prioritize ethical investment, local collaboration, and long-term value. The goal is to build economic bridges that benefit both diaspora communities and local economies.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="fade-left" delay={200}>
              <div className="relative">
                <img 
                  src={eventGalaHandshake} 
                  alt="Business partnership" 
                  className="rounded-2xl shadow-2xl w-full object-cover aspect-[4/3]"
                />
                <div className="absolute -bottom-6 -left-6 bg-highlight text-highlight-foreground p-6 rounded-xl shadow-lg">
                  <p className="font-playfair text-3xl font-bold">25+</p>
                  <p className="font-montserrat text-sm">Partnerships Formed</p>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Features Grid */}
          <ScrollReveal animation="fade-up">
            <div className="grid md:grid-cols-3 gap-8 mb-20">
              <div className="bg-card border border-border rounded-2xl p-8 text-center">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-playfair text-xl font-bold text-foreground mb-3">Investment Opportunities</h3>
                <p className="font-montserrat text-sm text-muted-foreground">
                  Connecting diaspora investors with vetted opportunities that create lasting impact.
                </p>
              </div>
              <div className="bg-card border border-border rounded-2xl p-8 text-center">
                <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <Globe className="w-7 h-7 text-accent" />
                </div>
                <h3 className="font-playfair text-xl font-bold text-foreground mb-3">Global Networks</h3>
                <p className="font-montserrat text-sm text-muted-foreground">
                  Building business networks that span continents and create new opportunities.
                </p>
              </div>
              <div className="bg-card border border-border rounded-2xl p-8 text-center">
                <div className="w-14 h-14 rounded-xl bg-ghana-gold/10 flex items-center justify-center mx-auto mb-4">
                  <Building2 className="w-7 h-7 text-ghana-gold" />
                </div>
                <h3 className="font-playfair text-xl font-bold text-foreground mb-3">Local Collaboration</h3>
                <p className="font-montserrat text-sm text-muted-foreground">
                  Partnering with local businesses to ensure mutual benefit and sustainable growth.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Gallery Section */}
          <ScrollReveal animation="fade-up">
            <div className="grid md:grid-cols-2 gap-6 mb-16">
              <img 
                src={eventConferenceVip} 
                alt="Business conference" 
                className="rounded-xl w-full object-cover aspect-video"
              />
              <img 
                src={eventRestaurantMeeting} 
                alt="Partnership meeting" 
                className="rounded-xl w-full object-cover aspect-video"
              />
            </div>
          </ScrollReveal>

          {/* CTA */}
          <div className="text-center">
            <Button variant="gold" size="lg" asChild>
              <Link to="/contact">Explore Partnership Opportunities</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default EconomicPartnerships;
