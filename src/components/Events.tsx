import { useState } from 'react';
import { Calendar, MapPin, Clock, ArrowRight, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

const events = [
  {
    id: 1,
    title: 'Year of Return Celebration 2025',
    date: 'March 15-22, 2025',
    location: 'Accra, Ghana',
    time: '10:00 AM WAT',
    spots: 50,
    category: 'Cultural',
    description: 'Join us for an immersive week-long celebration of African heritage and diaspora reconnection.',
  },
  {
    id: 2,
    title: 'Diaspora Business Summit',
    date: 'April 10, 2025',
    location: 'Virtual Event',
    time: '2:00 PM EST',
    spots: 200,
    category: 'Business',
    description: 'Connect with entrepreneurs and investors shaping the future of African commerce.',
  },
  {
    id: 3,
    title: 'Heritage Language Workshop',
    date: 'May 5, 2025',
    location: 'London, UK',
    time: '6:00 PM GMT',
    spots: 30,
    category: 'Education',
    description: 'Learn traditional languages and discover the stories embedded in our mother tongues.',
  },
];

const Events = () => {
  const [selectedEvent, setSelectedEvent] = useState<typeof events[0] | null>(null);
  const [isRegistering, setIsRegistering] = useState(false);
  const { toast } = useToast();

  const handleRegister = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsRegistering(true);
    
    // Simulate registration
    setTimeout(() => {
      setIsRegistering(false);
      setSelectedEvent(null);
      toast({
        title: "Registration Successful!",
        description: "You'll receive a confirmation email shortly.",
      });
    }, 1500);
  };

  return (
    <section id="events" className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-montserrat text-sm uppercase tracking-[0.2em] text-primary mb-3">Upcoming Events</p>
            <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Join Our Global Gatherings
            </h2>
            <p className="font-montserrat text-muted-foreground text-lg max-w-xl">
              From cultural celebrations to business summits, find events that connect you to the community.
            </p>
          </div>
          <Button variant="outline" size="lg" asChild className="self-start lg:self-auto">
            <a href="#" className="flex items-center gap-2">
              View Full Calendar
              <ArrowRight className="w-4 h-4" />
            </a>
          </Button>
        </div>

        {/* Events Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <div
              key={event.id}
              className="group bg-card rounded-2xl border border-border overflow-hidden hover:shadow-lg hover:border-primary/30 transition-all duration-300"
            >
              {/* Category Badge */}
              <div className="p-6 pb-0">
                <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary font-montserrat text-xs font-medium uppercase tracking-wider">
                  {event.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-playfair text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {event.title}
                </h3>
                <p className="font-montserrat text-sm text-muted-foreground mb-4 line-clamp-2">
                  {event.description}
                </p>

                {/* Event Details */}
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4 text-primary" />
                    <span className="font-montserrat">{event.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4 text-primary" />
                    <span className="font-montserrat">{event.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4 text-primary" />
                    <span className="font-montserrat">{event.time}</span>
                  </div>
                </div>

                {/* Spots & Register */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="w-4 h-4" />
                    <span className="font-montserrat">{event.spots} spots left</span>
                  </div>
                  <Button 
                    variant="gold" 
                    size="sm"
                    onClick={() => setSelectedEvent(event)}
                  >
                    Register
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Registration Dialog */}
      <Dialog open={!!selectedEvent} onOpenChange={() => setSelectedEvent(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-playfair text-2xl">Register for Event</DialogTitle>
            <DialogDescription className="font-montserrat">
              {selectedEvent?.title}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleRegister} className="space-y-4 mt-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="font-montserrat">Full Name</Label>
              <Input id="name" placeholder="Enter your name" required className="font-montserrat" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="font-montserrat">Email Address</Label>
              <Input id="email" type="email" placeholder="Enter your email" required className="font-montserrat" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone" className="font-montserrat">Phone Number</Label>
              <Input id="phone" type="tel" placeholder="Enter your phone" className="font-montserrat" />
            </div>
            <Button type="submit" variant="gold" className="w-full" disabled={isRegistering}>
              {isRegistering ? 'Registering...' : 'Complete Registration'}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Events;
