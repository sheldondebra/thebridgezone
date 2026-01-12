import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';
import Events from '@/components/Events';
import { Calendar, MapPin, Users, Clock, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import gallery4 from '@/assets/gallery-4.png';
import gallery5 from '@/assets/gallery-5.png';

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

const EventsPage = () => {
  return (
    <Layout>
      <PageHeader
        title="Events & Programs"
        subtitle="Join our vibrant community through cultural celebrations and gatherings."
      />

      {/* Event Types */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {eventTypes.map((type, index) => (
              <div
                key={type.title}
                className="bg-card border border-border rounded-xl p-6 text-center hover-lift opacity-0 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <type.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-playfair text-lg font-bold text-foreground mb-2">
                  {type.title}
                </h3>
                <p className="font-montserrat text-sm text-muted-foreground">
                  {type.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events Component */}
      <Events />

      {/* Past Events Gallery */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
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

          <div className="grid md:grid-cols-2 gap-8">
            <div className="group relative overflow-hidden rounded-2xl aspect-video">
              <img
                src={gallery4}
                alt="Past event"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div>
                  <h4 className="font-playfair text-xl font-bold text-secondary-foreground">Year of Return Gala</h4>
                  <p className="font-montserrat text-sm text-secondary-foreground/80">Accra, Ghana 2023</p>
                </div>
              </div>
            </div>
            <div className="group relative overflow-hidden rounded-2xl aspect-video">
              <img
                src={gallery5}
                alt="Past event"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div>
                  <h4 className="font-playfair text-xl font-bold text-secondary-foreground">Diaspora Summit</h4>
                  <p className="font-montserrat text-sm text-secondary-foreground/80">Panama City, 2023</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Host Event CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-playfair text-3xl font-bold text-foreground mb-4">
              Want to Host an Event?
            </h2>
            <p className="font-montserrat text-muted-foreground mb-8">
              Partner with us to bring cultural events to your community.
            </p>
            <Button variant="gold" size="lg" asChild>
              <Link to="/contact">Get in Touch</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default EventsPage;
