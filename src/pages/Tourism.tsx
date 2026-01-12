import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';
import ScrollReveal from '@/components/ScrollReveal';
import ParallaxSection from '@/components/ParallaxSection';
import FloatingElements from '@/components/FloatingElements';
import { Plane, MapPin, Calendar, Users, Star, CheckCircle, Home, Music, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import eventAirportWelcome from '@/assets/event-airport-welcome.jpg';
import eventDiasporaDinner from '@/assets/event-diaspora-dinner.jpg';
import eventMusicaLaunch from '@/assets/event-musica-launch.jpg';
import eventAkwaabaGroup from '@/assets/event-akwaaba-group.jpg';

const tourPackages = [
  {
    title: 'Heritage Tours',
    description: 'Take guided trips to historical sites, including slave castles, ancestral villages, and other landmarks that tell the story of Africa\'s rich past.',
    icon: MapPin,
    highlights: ['Cape Coast Castle', 'Elmina Castle', 'Ancestral villages', 'Historical landmarks'],
    duration: '7-10 Days',
    color: 'from-primary to-primary/60',
  },
  {
    title: 'Cultural Immersion',
    description: 'Engage directly with Africa\'s vibrant cultures by participating in festivals, traditional ceremonies, and community gatherings that foster authentic experiences.',
    icon: Music,
    highlights: ['Traditional festivals', 'Sacred ceremonies', 'Community gatherings', 'Local cuisine experiences'],
    duration: '5-14 Days',
    color: 'from-highlight to-highlight/60',
  },
  {
    title: 'Diaspora Reconnection Packages',
    description: 'Customized travel packages designed for individuals and families seeking to reconnect with their African roots and heritage in meaningful ways.',
    icon: Heart,
    highlights: ['Family tracing services', 'Naming ceremonies', 'Chief welcomes', 'DNA heritage matching'],
    duration: '7-21 Days',
    color: 'from-accent to-accent/60',
  },
  {
    title: 'Business & Investment Tours',
    description: 'Connect with opportunities in Ghana and across Africa. Meet entrepreneurs, explore real estate, and discover investment possibilities.',
    icon: Home,
    highlights: ['Investment opportunities', 'Business networking', 'Real estate tours', 'Government meetings'],
    duration: '5-7 Days',
    color: 'from-ghana-gold to-primary',
  },
];

const whyTravelWithUs = [
  { label: 'Local Expertise', description: 'Deep knowledge of Ghana and African culture', icon: MapPin },
  { label: 'Cultural Authenticity', description: 'Genuine, meaningful experiences', icon: Star },
  { label: 'Small Groups', description: 'Personalized attention and care', icon: Users },
  { label: 'Premium Service', description: 'First-class arrangements throughout', icon: CheckCircle },
];

const Tourism = () => {
  return (
    <Layout>
      <PageHeader
        title="Heritage Tourism"
        subtitle="Reconnect with your roots through transformative journeys to Ghana and Africa."
      />

      {/* Mission Statement */}
      <section className="py-20 relative overflow-hidden">
        <FloatingElements density="low" />
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <ScrollReveal animation="fade-up">
            <div className="max-w-4xl mx-auto text-center">
              <span className="font-montserrat text-xs font-semibold text-primary uppercase tracking-widest">
                All Roads Lead To Ghana
              </span>
              <h2 className="font-playfair text-3xl md:text-5xl font-bold text-foreground mt-4 mb-6">
                Tourism as a Tool for Rediscovery
              </h2>
              <p className="font-montserrat text-lg text-muted-foreground leading-relaxed">
                At TBZ, we believe tourism is a powerful tool for rediscovering one's roots and exploring 
                the diverse landscapes of Africa. Our immersive tourism services are tailored to help 
                individuals reconnect with their heritage while experiencing Africa's unparalleled cultural wealth.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal animation="fade-right">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 to-accent/10 rounded-3xl blur-2xl" />
                <img
                  src={eventAirportWelcome}
                  alt="Airport welcome ceremony"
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
            </ScrollReveal>
            
            <ScrollReveal animation="fade-left" delay={150}>
              <div>
                <span className="font-montserrat text-xs font-semibold text-primary uppercase tracking-widest">
                  Your Journey Home Awaits
                </span>
                <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mt-2 mb-6">
                  Transformative Heritage Experiences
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
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Tour Packages */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <ScrollReveal animation="fade-up">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mb-4">
                Our Tourism Services
              </h2>
              <p className="font-montserrat text-muted-foreground">
                Choose from our curated experiences designed to meet your journey goals.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-8">
            {tourPackages.map((tour, index) => (
              <ScrollReveal key={tour.title} animation="fade-up" delay={index * 100}>
                <div className="group relative bg-card border border-border rounded-2xl overflow-hidden hover-lift h-full">
                  <div className={`absolute top-0 right-0 w-40 h-40 bg-gradient-to-br ${tour.color} opacity-10 rounded-full blur-3xl transition-all duration-500 group-hover:opacity-20 group-hover:scale-150`} />
                  
                  <div className="relative z-10 p-8">
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`w-12 h-12 bg-gradient-to-br ${tour.color} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                        <tour.icon className="w-6 h-6 text-white" />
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
                    
                    <p className="font-montserrat text-muted-foreground mb-6">
                      {tour.description}
                    </p>
                    
                    <ul className="space-y-2 mb-6">
                      {tour.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-center gap-2 font-montserrat text-sm text-foreground">
                          <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                    
                    <Button variant="outline" size="sm" asChild className="group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <Link to="/contact">Inquire Now</Link>
                    </Button>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Village Tour Visual */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal animation="fade-right">
              <div>
                <h3 className="font-playfair text-2xl md:text-3xl font-bold text-foreground mb-4">
                  Experience Authentic Village Life
                </h3>
                <p className="font-montserrat text-muted-foreground leading-relaxed mb-6">
                  Our tours take you beyond the tourist paths into the heart of Ghanaian village life. 
                  Meet with community elders, participate in traditional activities, and experience 
                  the warmth of African hospitality firsthand.
                </p>
                <div className="space-y-4">
                  {['Traditional village homestays', 'Elder storytelling sessions', 'Craft-making workshops', 'Local farming experiences', 'Traditional cooking classes'].map((item, index) => (
                    <div key={item} className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                        <CheckCircle className="w-4 h-4 text-primary" />
                      </div>
                      <span className="font-montserrat text-foreground">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
            
            <ScrollReveal animation="fade-left" delay={150}>
              <div className="relative">
              <img
                  src={eventDiasporaDinner}
                  alt="Diaspora dinner event"
                  className="rounded-2xl shadow-xl w-full object-cover aspect-[4/3]"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <ScrollReveal animation="fade-up">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="font-playfair text-3xl font-bold text-foreground mb-4">
                  Why Travel With Us?
                </h2>
              </div>
              
              <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
                {whyTravelWithUs.map((item, index) => (
                  <ScrollReveal key={item.label} animation="zoom-in" delay={index * 100}>
                    <div className="text-center p-6 bg-card border border-border rounded-xl hover-lift group">
                      <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                        <item.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                      </div>
                      <p className="font-montserrat text-sm font-medium text-foreground mb-2">{item.label}</p>
                      <p className="font-montserrat text-xs text-muted-foreground">{item.description}</p>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Connecting Visual */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <ScrollReveal animation="zoom-in">
            <div className="relative rounded-3xl overflow-hidden">
              <img
                src={eventAkwaabaGroup}
                alt="Akwaaba welcome group"
                className="w-full object-cover aspect-[16/9]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/30 to-transparent flex items-end">
                <div className="p-8 md:p-12">
                  <h3 className="font-playfair text-2xl md:text-4xl font-bold text-white mb-4">
                    Bridging Continents Through Travel
                  </h3>
                  <p className="font-montserrat text-white/90 max-w-2xl">
                    Our tourism programs create lasting connections between Africa and its global diaspora, 
                    fostering understanding, healing, and celebration of shared heritage.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Parallax CTA */}
      <ParallaxSection
        backgroundImage={eventMusicaLaunch}
        speed={0.3}
        className="py-32"
        overlayOpacity={0.7}
      >
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <ScrollReveal animation="zoom-in">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Begin Your Journey?
            </h2>
            <p className="font-montserrat text-white/90 text-lg max-w-2xl mx-auto mb-8">
              Let us help you plan the heritage experience of a lifetime. 
              Contact us today to start your journey home.
            </p>
            <Button variant="gold" size="lg" asChild className="hover-scale">
              <Link to="/contact">Plan Your Trip</Link>
            </Button>
          </ScrollReveal>
        </div>
      </ParallaxSection>
    </Layout>
  );
};

export default Tourism;
