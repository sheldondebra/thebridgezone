import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, ArrowRight, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';

const events = [
  { title: 'Washington D.C. Pilot Week', date: new Date('2026-01-09T00:00:00'), endDate: new Date('2026-01-15T23:59:59') },
  { title: 'Black History Month Luncheon', date: new Date('2026-02-01T00:00:00') },
  { title: 'Academic Tour: Johns Hopkins & Hampton', date: new Date('2026-04-01T00:00:00') },
  { title: 'Passport DC Embassy Showcase', date: new Date('2026-05-01T00:00:00') },
  { title: 'Essence Festival of Culture', date: new Date('2026-07-03T00:00:00') },
  { title: 'National Urban League Conference', date: new Date('2026-07-29T00:00:00') },
  { title: 'CBC Annual Legislative Conference', date: new Date('2026-10-01T00:00:00') },
];

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const AnnouncementBanner = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [currentEvent, setCurrentEvent] = useState(events[0]);
  const [isHappening, setIsHappening] = useState(false);

  useEffect(() => {
    const getNextEvent = () => {
      const now = new Date();
      
      // Check if DC Pilot Week is currently happening
      const dcPilotWeek = events[0];
      if (dcPilotWeek.endDate && now >= dcPilotWeek.date && now <= dcPilotWeek.endDate) {
        return { event: dcPilotWeek, isHappening: true };
      }
      
      // Find the next upcoming event
      const upcoming = events.find(event => event.date > now);
      return { event: upcoming || events[0], isHappening: false };
    };

    const calculateTimeLeft = () => {
      const now = new Date();
      const { event: nextEvent, isHappening: happening } = getNextEvent();
      setCurrentEvent(nextEvent);
      setIsHappening(happening);
      
      if (happening) {
        // Show time remaining in the event
        const endDate = (nextEvent as typeof events[0]).endDate;
        if (endDate) {
          const difference = endDate.getTime() - now.getTime();
          if (difference > 0) {
            setTimeLeft({
              days: Math.floor(difference / (1000 * 60 * 60 * 24)),
              hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
              minutes: Math.floor((difference / 1000 / 60) % 60),
              seconds: Math.floor((difference / 1000) % 60),
            });
          }
        }
        return;
      }
      
      const difference = nextEvent.date.getTime() - now.getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div 
      data-announcement-banner
      className="fixed top-0 left-0 right-0 z-[60] bg-secondary text-secondary-foreground"
    >
      <div className="container mx-auto px-4 py-2.5 relative">
        <div className="flex items-center justify-between gap-2 sm:gap-4 pr-8">
          {/* Left: Donate Button */}
          <Button 
            variant="gold" 
            size="sm" 
            className="h-7 px-4 text-[11px] font-bold shadow-lg hover:shadow-xl transition-all animate-pulse hover:animate-none"
            asChild
          >
            <Link to="/donate" className="flex items-center gap-1.5">
              <Heart className="w-3.5 h-3.5 fill-current" />
              <span>Donate</span>
            </Link>
          </Button>
          
          {/* Center: Event Info */}
          <div className="flex items-center gap-2 sm:gap-3 flex-1 justify-center">
            <span className="w-1.5 h-1.5 bg-primary rounded-full hidden sm:block" />
            <span className="font-inter text-[10px] sm:text-xs font-medium truncate max-w-[120px] sm:max-w-none">
              <span className="hidden md:inline">Akwamu Rising 2026:</span>{' '}
              <span className="font-semibold">{currentEvent.title}</span>
              {isHappening && <span className="ml-1.5 px-1.5 py-0.5 bg-primary/20 rounded text-[9px] uppercase tracking-wider">Now</span>}
            </span>
            
            <div className="flex items-center gap-1 font-inter text-[10px] sm:text-xs">
              <div className="bg-secondary-foreground/10 px-1 sm:px-1.5 py-0.5 rounded">
                <span className="font-bold">{timeLeft.days}</span>
                <span className="text-[9px] opacity-80">d</span>
              </div>
              <span className="opacity-50">:</span>
              <div className="bg-secondary-foreground/10 px-1 sm:px-1.5 py-0.5 rounded">
                <span className="font-bold">{timeLeft.hours.toString().padStart(2, '0')}</span>
                <span className="text-[9px] opacity-80">h</span>
              </div>
              <span className="opacity-50">:</span>
              <div className="bg-secondary-foreground/10 px-1 sm:px-1.5 py-0.5 rounded">
                <span className="font-bold">{timeLeft.minutes.toString().padStart(2, '0')}</span>
                <span className="text-[9px] opacity-80">m</span>
              </div>
            </div>
          </div>
          
          {/* Right: Details Link */}
          <Link 
            to="/what-we-do/events" 
            className="flex items-center gap-1 font-inter text-[10px] sm:text-xs font-semibold text-primary hover:underline whitespace-nowrap"
          >
            <span className="hidden sm:inline">Details</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
      
      <button
        onClick={() => setIsVisible(false)}
        className="absolute right-2 top-1/2 -translate-y-1/2 p-1 hover:bg-secondary-foreground/10 rounded transition-colors"
        aria-label="Close announcement"
      >
        <X className="w-4 h-4 text-secondary-foreground/70" />
      </button>
    </div>
  );
};

export default AnnouncementBanner;