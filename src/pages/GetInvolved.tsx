import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';
import GeneralForm from '@/components/GeneralForm';
import { Heart, Users, Calendar, Share2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const ways = [
  { icon: Heart, title: 'Donate', description: 'Support our programs financially.', link: '/donate', color: 'bg-accent' },
  { icon: Users, title: 'Volunteer', description: 'Give your time and skills.', link: '/contact', color: 'bg-highlight' },
  { icon: Calendar, title: 'Attend Events', description: 'Join our community gatherings.', link: '/news/events', color: 'bg-primary' },
  { icon: Share2, title: 'Spread the Word', description: 'Share our mission with others.', link: '#', color: 'bg-ghana-gold' },
];

const GetInvolved = () => (
  <Layout>
    <PageHeader title="Get Involved" subtitle="Join our mission to reconnect communities across continents." />
    <section className="py-20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-4 gap-6 mb-16">
          {ways.map((way, i) => (
            <Link key={way.title} to={way.link} className="group bg-card border border-border rounded-xl p-6 text-center hover-lift opacity-0 animate-fade-in-up" style={{ animationDelay: `${i * 100}ms`, animationFillMode: 'forwards' }}>
              <div className={`w-12 h-12 ${way.color} rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                <way.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-playfair text-lg font-bold text-foreground mb-2">{way.title}</h3>
              <p className="font-montserrat text-sm text-muted-foreground">{way.description}</p>
            </Link>
          ))}
        </div>
        <div className="max-w-2xl mx-auto bg-card border border-border rounded-2xl p-8">
          <h2 className="font-playfair text-2xl font-bold text-foreground mb-6 text-center">Contact Us</h2>
          <GeneralForm defaultType="volunteer" />
        </div>
      </div>
    </section>
  </Layout>
);

export default GetInvolved;
