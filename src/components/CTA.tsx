import { Button } from '@/components/ui/button';
import { ArrowRight, Heart, Users, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const CTA = () => {
  return (
    <section id="involved" className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Main CTA */}
        <div className="max-w-4xl mx-auto text-center mb-20">
          <p className="font-inter text-sm uppercase tracking-[0.2em] text-primary mb-3">Get Involved</p>
          <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Be Part of the Movement
          </h2>
          <p className="font-inter text-lg text-muted-foreground max-w-2xl mx-auto mb-10">
            Whether you donate, volunteer, or simply spread the word, every action 
            helps us build stronger bridges across continents.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              variant="gold" 
              size="xl" 
              className="min-w-[200px]"
              asChild
            >
              <Link to="/donate" className="flex items-center gap-2">
                <Heart className="w-5 h-5" />
                Donate Now
              </Link>
            </Button>
            <Button 
              variant="outline" 
              size="xl" 
              className="min-w-[200px]"
              asChild
            >
              <Link to="/get-involved" className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                Become a Volunteer
              </Link>
            </Button>
          </div>
        </div>

        {/* Action Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-8 rounded bg-card border border-border text-center hover:shadow-sm hover:border-primary/30 transition-all duration-200">
            <div className="w-14 h-14 rounded bg-primary/10 flex items-center justify-center mx-auto mb-6">
              <Heart className="w-7 h-7 text-primary" />
            </div>
            <h3 className="font-playfair text-xl font-bold text-foreground mb-3">Make a Donation</h3>
            <p className="font-inter text-sm text-muted-foreground mb-6">
              Your contribution directly funds programs that reunite families and empower communities.
            </p>
            <Button variant="outline" size="sm" className="w-full" asChild>
              <Link to="/donate">Donate <ArrowRight className="w-4 h-4 ml-2" /></Link>
            </Button>
          </div>

          <div className="p-8 rounded bg-card border border-border text-center hover:shadow-sm hover:border-primary/30 transition-all duration-200">
            <div className="w-14 h-14 rounded bg-accent/10 flex items-center justify-center mx-auto mb-6">
              <Users className="w-7 h-7 text-accent" />
            </div>
            <h3 className="font-playfair text-xl font-bold text-foreground mb-3">Volunteer With Us</h3>
            <p className="font-inter text-sm text-muted-foreground mb-6">
              Share your skills and time to help coordinate events, mentor youth, or support programs.
            </p>
            <Button variant="outline" size="sm" className="w-full" asChild>
              <Link to="/get-involved">Join Us <ArrowRight className="w-4 h-4 ml-2" /></Link>
            </Button>
          </div>

          <div className="p-8 rounded bg-card border border-border text-center hover:shadow-sm hover:border-primary/30 transition-all duration-200">
            <div className="w-14 h-14 rounded bg-highlight/10 flex items-center justify-center mx-auto mb-6">
              <Mail className="w-7 h-7 text-highlight" />
            </div>
            <h3 className="font-playfair text-xl font-bold text-foreground mb-3">Stay Connected</h3>
            <p className="font-inter text-sm text-muted-foreground mb-6">
              Subscribe to our newsletter for updates on events, stories, and opportunities to engage.
            </p>
            <Button variant="outline" size="sm" className="w-full" asChild>
              <Link to="/contact">Subscribe <ArrowRight className="w-4 h-4 ml-2" /></Link>
            </Button>
          </div>
        </div>

        {/* Ghana Flag Accent */}
        <div className="flex justify-center gap-1 mt-16">
          <div className="w-12 h-1 bg-accent rounded-l-full" />
          <div className="w-12 h-1 bg-ghana-gold" />
          <div className="w-12 h-1 bg-highlight rounded-r-full" />
        </div>
      </div>
    </section>
  );
};

export default CTA;
