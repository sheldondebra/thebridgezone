import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';
import GeneralForm from '@/components/GeneralForm';
import ScrollReveal from '@/components/ScrollReveal';
import PhotorealisticGlobe from '@/components/PhotorealisticGlobe';
import { Heart, Users, Calendar, Share2, MapPin, Globe, Users as UsersIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import tbzStairs from '@/assets/tbz-stairs.jpg';
import tbzStadium from '@/assets/tbz-stadium.jpg';
import tbzBeach from '@/assets/tbz-beach.jpg';

const ways = [
  { icon: Heart, title: 'Donate', description: 'Support our programs financially.', link: '/donate', color: 'bg-accent' },
  { icon: Users, title: 'Volunteer', description: 'Give your time and skills.', link: '/contact', color: 'bg-highlight' },
  { icon: Calendar, title: 'Attend Events', description: 'Join our community gatherings.', link: '/news/events', color: 'bg-primary' },
  { icon: Share2, title: 'Spread the Word', description: 'Share our mission with others.', link: '/contact', color: 'bg-ghana-gold' },
];

const GetInvolved = () => (
  <Layout>
    <PageHeader title="Get Involved" subtitle="Join our mission to reconnect communities across continents." />
    
    {/* Hero Image Grid */}
    <section className="py-12 bg-muted/20">
      <div className="container mx-auto px-4 lg:px-8">
        <ScrollReveal animation="fade-up">
          <div className="grid md:grid-cols-3 gap-4 max-w-5xl mx-auto">
            <div className="relative overflow-hidden rounded-2xl aspect-[3/4] group">
              <img 
                src={tbzStairs} 
                alt="Bridge Zone team members" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 via-transparent to-transparent" />
            </div>
            <div className="relative overflow-hidden rounded-2xl aspect-[3/4] group md:mt-8">
              <img 
                src={tbzStadium} 
                alt="Bridge Zone community volunteers" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 via-transparent to-transparent" />
            </div>
            <div className="relative overflow-hidden rounded-2xl aspect-[3/4] group">
              <img 
                src={tbzBeach} 
                alt="Bridge Zone team at the coast" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 via-transparent to-transparent" />
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>

    {/* Ways to Get Involved */}
    <section className="py-20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-4 gap-6 mb-16">
          {ways.map((way, i) => (
            <ScrollReveal key={way.title} animation="zoom-in" delay={i * 100}>
              <Link to={way.link} className="group bg-card border border-border rounded-xl p-6 text-center hover-lift block h-full">
                <div className={`w-12 h-12 ${way.color} rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                  <way.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-playfair text-lg font-bold text-foreground mb-2">{way.title}</h3>
                <p className="font-montserrat text-sm text-muted-foreground">{way.description}</p>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>

    {/* Global Impact Map with 3D Globe */}
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <ScrollReveal animation="fade-up">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="font-montserrat text-xs font-semibold text-primary uppercase tracking-widest">
              Our Global Reach
            </span>
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
              Bridging Communities Worldwide
            </h2>
            <p className="font-montserrat text-muted-foreground">
              Explore the cities and countries where Bridge Zone Global has made an impact, 
              connecting diaspora communities with their heritage and each other.
            </p>
          </div>
        </ScrollReveal>

        {/* Stats Bar */}
        <ScrollReveal animation="fade-up">
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-card border border-border rounded-xl p-4 text-center hover-lift">
              <Globe className="w-6 h-6 text-primary mx-auto mb-2" />
              <p className="font-playfair text-2xl font-bold text-foreground">7</p>
              <p className="font-montserrat text-xs text-muted-foreground uppercase tracking-wider">Countries</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-4 text-center hover-lift">
              <MapPin className="w-6 h-6 text-accent mx-auto mb-2" />
              <p className="font-playfair text-2xl font-bold text-foreground">15</p>
              <p className="font-montserrat text-xs text-muted-foreground uppercase tracking-wider">Cities</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-4 text-center hover-lift">
              <UsersIcon className="w-6 h-6 text-highlight mx-auto mb-2" />
              <p className="font-playfair text-2xl font-bold text-foreground">25K+</p>
              <p className="font-montserrat text-xs text-muted-foreground uppercase tracking-wider">Lives Touched</p>
            </div>
          </div>
        </ScrollReveal>

        {/* 3D Globe */}
        <ScrollReveal animation="fade-up" delay={100}>
          <div className="relative rounded-2xl overflow-hidden border border-border shadow-xl bg-[#0a0a0a]" style={{ height: '550px' }}>
            <PhotorealisticGlobe />

            {/* Legend */}
            <div className="absolute top-4 left-4 bg-card/90 backdrop-blur-sm border border-border rounded-lg p-3 z-10">
              <p className="font-montserrat text-xs text-muted-foreground mb-2">Our Global Reach</p>
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-yellow-400 rounded-full shadow-[0_0_10px_rgba(250,204,21,0.5)] animate-pulse" />
                  <span className="font-montserrat text-xs text-foreground">Ghana (HQ)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-orange-400 rounded-full" />
                  <span className="font-montserrat text-xs text-foreground">Diaspora Locations</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-px bg-primary/40" />
                  <span className="font-montserrat text-xs text-foreground">Connections</span>
                </div>
              </div>
            </div>

            {/* Total impact badge */}
            <div className="absolute bottom-4 right-4 bg-primary text-primary-foreground rounded-xl px-4 py-3 shadow-lg z-10">
              <p className="font-playfair text-2xl font-bold">121+</p>
              <p className="font-montserrat text-xs uppercase tracking-wider opacity-90">Programs Worldwide</p>
            </div>

            {/* Tagline */}
            <div className="absolute bottom-4 left-4 bg-card/80 backdrop-blur-sm border border-border rounded-lg px-3 py-2 z-10">
              <p className="font-montserrat text-xs text-primary font-medium">All Roads Lead to Ghana</p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>

    {/* Contact Form */}
    <section className="py-20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <ScrollReveal animation="fade-up">
            <div className="bg-card border border-border rounded-2xl p-8">
              <h2 className="font-playfair text-2xl font-bold text-foreground mb-2 text-center">Ready to Join?</h2>
              <p className="font-montserrat text-muted-foreground text-center mb-6">
                Tell us how you'd like to get involved and we'll be in touch.
              </p>
              <GeneralForm defaultType="volunteer" />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  </Layout>
);

export default GetInvolved;
