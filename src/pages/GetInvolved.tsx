import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';
import GeneralForm from '@/components/GeneralForm';
import ImpactMap from '@/components/ImpactMap';
import ScrollReveal from '@/components/ScrollReveal';
import { Heart, Users, Calendar, Share2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const ways = [
  { icon: Heart, title: 'Donate', description: 'Support our programs financially.', link: '/donate', color: 'bg-accent' },
  { icon: Users, title: 'Volunteer', description: 'Give your time and skills.', link: '/contact', color: 'bg-highlight' },
  { icon: Calendar, title: 'Attend Events', description: 'Join our community gatherings.', link: '/upcoming-events', color: 'bg-primary' },
  { icon: Share2, title: 'Spread the Word', description: 'Share our mission with others.', link: '/contact', color: 'bg-ghana-gold' },
];

const GetInvolved = () => (
  <Layout>
    <PageHeader title="Get Involved" subtitle="Join our mission to reconnect communities across continents." />
    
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

    {/* Global Impact Map */}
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

        <ImpactMap />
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
