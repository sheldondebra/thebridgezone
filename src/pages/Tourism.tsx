import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';
import { Plane, MapPin, Calendar, Users, Star, CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import ghanaVillage from '@/assets/ghana-village.png';
import heroCommunity from '@/assets/hero-community.png';

const tourPackages = [
  {
    title: 'Year of Return Experience',
    duration: '7 Days',
    highlights: ['Cape Coast Castle', 'Elmina Castle', 'Kakum National Park', 'Accra City Tour'],
    price: 'From $1,999',
    featured: true,
  },
  {
    title: 'Cultural Immersion Journey',
    duration: '10 Days',
    highlights: ['Village homestay', 'Traditional ceremonies', 'Craft workshops', 'Local cuisine'],
    price: 'From $2,499',
    featured: false,
  },
  {
    title: 'Ancestral Connection Tour',
    duration: '5 Days',
    highlights: ['DNA heritage sites', 'Family tracing', 'Naming ceremony', 'Chief welcome'],
    price: 'From $1,499',
    featured: false,
  },
  {
    title: 'Business & Investment Tour',
    duration: '7 Days',
    highlights: ['Investment opportunities', 'Business networking', 'Real estate tours', 'Government meetings'],
    price: 'From $2,799',
    featured: false,
  },
];

const Tourism = () => {
  return (
    <Layout>
      <PageHeader
        title="Heritage Tourism"
        subtitle="Reconnect with your roots through transformative journeys to Ghana."
      />

      {/* Overview */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 to-accent/10 rounded-3xl blur-2xl" />
              <img
                src={ghanaVillage}
                alt="Ghana village"
                className="relative rounded-2xl shadow-xl w-full object-cover aspect-[4/3]"
              />
              <div className="absolute -bottom-6 -right-6 bg-background p-4 rounded-xl shadow-lg border border-border animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-ghana-gold/20 rounded-full flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-ghana-gold" />
                  </div>
                  <div>
                    <p className="font-montserrat text-xs text-muted-foreground">Destinations</p>
                    <p className="font-playfair font-bold text-foreground">15+ Sites</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <span className="font-montserrat text-xs font-semibold text-primary uppercase tracking-widest">
                All Roads Lead To Ghana
              </span>
              <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mt-2 mb-6">
                Your Journey Home Awaits
              </h2>
              <p className="font-montserrat text-muted-foreground leading-relaxed mb-4">
                Our heritage tours are designed to provide meaningful connections with 
                ancestral lands. Following Ghana's historic "Year of Return" initiative 
                and the ongoing "Beyond the Return" program, we facilitate transformative 
                experiences for diaspora members seeking to reconnect with their roots.
              </p>
              <p className="font-montserrat text-muted-foreground leading-relaxed mb-6">
                Each tour is carefully curated to balance historical exploration, 
                cultural immersion, and personal discovery – creating memories that 
                last a lifetime and connections that span generations.
              </p>
              
              <div className="flex flex-wrap gap-6 mb-8">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-ghana-gold" />
                  <span className="font-montserrat text-sm font-medium text-foreground">Rated 4.9/5</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-primary" />
                  <span className="font-montserrat text-sm font-medium text-foreground">1000+ Travelers</span>
                </div>
              </div>
              
              <Button variant="gold" size="lg" asChild>
                <Link to="/contact">Book a Tour</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Tour Packages */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mb-4">
              Tour Packages
            </h2>
            <p className="font-montserrat text-muted-foreground">
              Choose from our curated experiences designed to meet your journey goals.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {tourPackages.map((tour, index) => (
              <div
                key={tour.title}
                className={`relative bg-card border rounded-2xl overflow-hidden hover-lift opacity-0 animate-fade-in-up ${
                  tour.featured ? 'border-primary' : 'border-border'
                }`}
                style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
              >
                {tour.featured && (
                  <div className="absolute top-4 right-4 px-3 py-1 bg-primary text-primary-foreground text-xs font-montserrat font-semibold rounded-full animate-float">
                    Popular
                  </div>
                )}
                
                <div className="p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Plane className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-playfair text-xl font-bold text-foreground">
                        {tour.title}
                      </h3>
                      <p className="font-montserrat text-xs text-muted-foreground flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {tour.duration}
                      </p>
                    </div>
                  </div>
                  
                  <ul className="space-y-2 mb-6">
                    {tour.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-center gap-2 font-montserrat text-sm text-muted-foreground">
                        <CheckCircle className="w-4 h-4 text-primary" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <p className="font-playfair text-2xl font-bold text-foreground">
                      {tour.price}
                    </p>
                    <Button variant={tour.featured ? 'gold' : 'outline'} size="sm" asChild>
                      <Link to="/contact">Inquire</Link>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-playfair text-3xl font-bold text-foreground mb-4">
                Why Travel With Us?
              </h2>
            </div>
            
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { label: 'Local Expertise', icon: MapPin },
                { label: 'Cultural Authenticity', icon: Star },
                { label: 'Small Groups', icon: Users },
                { label: 'Premium Service', icon: CheckCircle },
              ].map((item, index) => (
                <div key={item.label} className="text-center p-6 bg-card border border-border rounded-xl hover-lift">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <p className="font-montserrat text-sm font-medium text-foreground">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Tourism;
