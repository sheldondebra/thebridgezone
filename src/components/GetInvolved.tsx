import { Heart, Users, Calendar, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

const involvementOptions = [
  {
    icon: Heart,
    title: 'Donate',
    description: 'Your contribution directly funds our programs and creates lasting impact in communities across Africa and the diaspora.',
    cta: 'Make a Donation',
    href: '#donate',
  },
  {
    icon: Users,
    title: 'Volunteer',
    description: 'Share your skills and time with our initiatives. From event planning to mentorship, every contribution matters.',
    cta: 'Become a Volunteer',
    href: '#volunteer',
  },
  {
    icon: Calendar,
    title: 'Join an Event',
    description: 'Participate in our cultural celebrations, educational workshops, and community gatherings around the world.',
    cta: 'View Events',
    href: '#events',
  },
  {
    icon: Mail,
    title: 'Stay Connected',
    description: 'Subscribe to our newsletter and follow our journey as we continue to build bridges across continents.',
    cta: 'Subscribe Now',
    href: '#subscribe',
  },
];

const GetInvolved = () => {
  return (
    <section id="involved" className="py-24 bg-background kente-pattern">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-secondary mb-4">
            Get Involved
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-ghana-red via-ghana-gold to-ghana-green mx-auto mb-6" />
          <p className="font-montserrat text-muted-foreground max-w-2xl mx-auto">
            There are many ways to join our mission of reconnecting Africa with its diaspora. 
            Find the path that speaks to you.
          </p>
        </div>

        {/* Options Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {involvementOptions.map((option) => (
            <div
              key={option.title}
              className="group bg-card p-8 rounded-xl shadow-sm hover-lift hover:shadow-xl transition-all duration-300 border border-border text-center"
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 mx-auto group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <option.icon className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
              </div>
              <h3 className="font-playfair text-xl font-bold text-secondary mb-3">
                {option.title}
              </h3>
              <p className="font-montserrat text-sm text-muted-foreground mb-6 leading-relaxed">
                {option.description}
              </p>
              <Button variant="outline" size="sm" className="w-full" asChild>
                <a href={option.href}>{option.cta}</a>
              </Button>
            </div>
          ))}
        </div>

        {/* Featured CTA */}
        <div className="bg-secondary rounded-2xl p-8 md:p-12 text-center">
          <h3 className="font-playfair text-2xl md:text-3xl font-bold text-secondary-foreground mb-4">
            Ready to Make a Difference?
          </h3>
          <p className="font-montserrat text-secondary-foreground/80 max-w-2xl mx-auto mb-8">
            Join thousands of individuals who are already part of our global family. 
            Together, we are writing a new chapter in the story of the African diaspora.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="gold" size="xl" asChild>
              <a href="#contact">Contact Us Today</a>
            </Button>
            <Button variant="heroOutline" size="xl" asChild>
              <a href="#about">Learn Our Story</a>
            </Button>
          </div>
          
          {/* Ghana Colors Accent */}
          <div className="mt-10 flex justify-center gap-0">
            <div className="w-12 h-1 bg-ghana-red rounded-l-full" />
            <div className="w-12 h-1 bg-ghana-gold" />
            <div className="w-12 h-1 bg-ghana-green rounded-r-full" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default GetInvolved;
