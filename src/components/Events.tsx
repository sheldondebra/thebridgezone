import { Calendar, MapPin, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import ScrollReveal from '@/components/ScrollReveal';

const events = [
  {
    id: 1,
    title: 'Washington D.C. Pilot Week',
    date: 'January 9-15, 2026',
    location: 'Washington, D.C.',
    category: 'Academic & Diplomatic',
    description: 'Formal tour of Howard University including a Town Hall session at the Ralph J. Bunche International Affairs Center, followed by a reception with civil rights luminary Donald Temple, Esq.',
  },
  {
    id: 2,
    title: 'Black History Month Luncheon',
    date: 'February 2026',
    location: 'Washington, D.C.',
    category: 'Cultural',
    description: 'Keynote appearances at the ASALH Annual Black History Month Luncheon celebrating "A Century of Black History Commemorations".',
  },
  {
    id: 3,
    title: 'Academic Tour: Johns Hopkins & Hampton',
    date: 'April 2026',
    location: 'Maryland & Virginia',
    category: 'Education',
    description: 'Visits to Johns Hopkins University and Hampton University to engage with Ghana Students Associations on youth innovation and diaspora engagement.',
  },
  {
    id: 4,
    title: 'Passport DC Embassy Showcase',
    date: 'May 2026',
    location: 'Washington, D.C.',
    category: 'Cultural',
    description: 'Strategic participation in Embassy open houses to showcase the Akwamu cultural brand and connect with diaspora communities.',
  },
  {
    id: 5,
    title: 'Essence Festival of Culture',
    date: 'July 3-5, 2026',
    location: 'New Orleans, LA',
    category: 'Cultural',
    description: 'Featured appearance on the Empowerment Stage to share the mission of spiritual homecoming and diaspora reconnection.',
  },
  {
    id: 6,
    title: 'National Urban League Conference',
    date: 'July 29 - Aug 1, 2026',
    location: 'Nashville, TN',
    category: 'Business',
    description: 'Engaging with 90+ affiliates on the Empowerment Summit policy track, discussing economic opportunities and diaspora engagement.',
  },
  {
    id: 7,
    title: 'CBC Annual Legislative Conference',
    date: 'October 2026',
    location: 'Washington, D.C.',
    category: 'Policy',
    description: 'Private roundtable with Congressional Black Caucus leadership to discuss the Ghana–Panama Parliamentary Friendship Agreement.',
  },
  {
    id: 8,
    title: 'Wisdom of State Dinner',
    date: 'Quarterly 2026',
    location: 'D.C., Atlanta, NYC',
    category: 'Networking',
    description: 'Exclusive gatherings of young brilliant minds to discuss the African Renaissance and diaspora investment opportunities.',
  },
];

const Events = () => {
  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      'Academic & Diplomatic': 'bg-blue-500/10 text-blue-600',
      'Cultural': 'bg-primary/10 text-primary',
      'Education': 'bg-green-500/10 text-green-600',
      'Business': 'bg-amber-500/10 text-amber-600',
      'Policy': 'bg-purple-500/10 text-purple-600',
      'Networking': 'bg-rose-500/10 text-rose-600',
    };
    return colors[category] || 'bg-primary/10 text-primary';
  };

  return (
    <section id="events" className="py-24 bg-background relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 lg:px-8 relative">
        {/* Section Header */}
        <ScrollReveal animation="fade-up">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-5 h-5 text-primary animate-pulse" />
                <p className="font-montserrat text-sm uppercase tracking-[0.2em] text-primary">2026 Strategic Events</p>
              </div>
              <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
                Akwamu Rising: The Sovereign Reveal
              </h2>
              <p className="font-montserrat text-muted-foreground text-lg max-w-xl">
                Join us throughout 2026 as we establish the Akwamu narrative across the United States through cultural diplomacy and diaspora engagement.
              </p>
            </div>
            <Button variant="outline" size="lg" asChild className="self-start lg:self-auto hover-scale">
              <Link to="/events#upcoming" className="flex items-center gap-2">
                View Full Calendar
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </ScrollReveal>

        {/* Events Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {events.slice(0, 8).map((event, index) => (
            <ScrollReveal key={event.id} animation="zoom-in" delay={index * 75}>
              <div className="group bg-card rounded-2xl border border-border overflow-hidden hover:shadow-lg hover:border-primary/30 transition-all duration-500 h-full flex flex-col">
                {/* Category Badge */}
                <div className="p-5 pb-0">
                  <span className={`inline-block px-3 py-1 rounded-full font-montserrat text-xs font-medium uppercase tracking-wider ${getCategoryColor(event.category)}`}>
                    {event.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-playfair text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300 line-clamp-2">
                    {event.title}
                  </h3>
                  <p className="font-montserrat text-sm text-muted-foreground mb-4 line-clamp-3 flex-1">
                    {event.description}
                  </p>

                  {/* Event Details */}
                  <div className="space-y-1.5 pt-3 border-t border-border/50">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Calendar className="w-3.5 h-3.5 text-primary" />
                      <span className="font-montserrat">{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <MapPin className="w-3.5 h-3.5 text-primary" />
                      <span className="font-montserrat">{event.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Events;
