import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, Sparkles, ArrowRight } from 'lucide-react';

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
      className="fixed top-0 left-0 right-0 z-[60] bg-gradient-to-r from-primary via-primary/90 to-ghana-gold text-primary-foreground overflow-hidden"
    >
      {/* Animated background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Ccircle cx='3' cy='3' r='1'/%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>
      
      <div className="container mx-auto px-4 py-2.5 relative">
        <div className="flex items-center justify-center gap-2 sm:gap-4 flex-wrap pr-8">
          <Sparkles className="w-4 h-4 animate-pulse hidden sm:block" />
          
          <span className="font-montserrat text-xs sm:text-sm font-medium">
            <span className="hidden sm:inline">Akwamu Rising 2026:</span>{' '}
            <span className="font-semibold">{currentEvent.title}</span>
            {isHappening && <span className="ml-2 px-2 py-0.5 bg-background/20 rounded-full text-[10px] uppercase tracking-wider animate-pulse">Happening Now!</span>}
          </span>
          
          {/* Countdown */}
          <div className="flex items-center gap-1 sm:gap-2 font-mono text-xs sm:text-sm">
            <span className="text-[10px] opacity-80 mr-1 hidden sm:inline">{isHappening ? 'Ends in:' : 'Starts in:'}</span>
            <div className="bg-background/20 backdrop-blur-sm px-1.5 sm:px-2 py-0.5 rounded">
              <span className="font-bold">{timeLeft.days}</span>
              <span className="text-[10px] sm:text-xs opacity-80">d</span>
            </div>
            <span className="opacity-60">:</span>
            <div className="bg-background/20 backdrop-blur-sm px-1.5 sm:px-2 py-0.5 rounded">
              <span className="font-bold">{timeLeft.hours.toString().padStart(2, '0')}</span>
              <span className="text-[10px] sm:text-xs opacity-80">h</span>
            </div>
            <span className="opacity-60">:</span>
            <div className="bg-background/20 backdrop-blur-sm px-1.5 sm:px-2 py-0.5 rounded">
              <span className="font-bold">{timeLeft.minutes.toString().padStart(2, '0')}</span>
              <span className="text-[10px] sm:text-xs opacity-80">m</span>
            </div>
            <span className="opacity-60 hidden sm:inline">:</span>
            <div className="bg-background/20 backdrop-blur-sm px-1.5 sm:px-2 py-0.5 rounded hidden sm:block">
              <span className="font-bold">{timeLeft.seconds.toString().padStart(2, '0')}</span>
              <span className="text-[10px] sm:text-xs opacity-80">s</span>
            </div>
          </div>
          
          <Link 
            to="/what-we-do/events" 
            className="flex items-center gap-1 font-montserrat text-xs font-semibold uppercase tracking-wider hover:underline underline-offset-2 group"
          >
            <span className="hidden sm:inline">View Events</span>
            <span className="sm:hidden">View</span>
            <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
      
      {/* Close button */}
      <button
        onClick={() => setIsVisible(false)}
        className="absolute right-2 top-1/2 -translate-y-1/2 p-1 hover:bg-background/20 rounded-full transition-colors"
        aria-label="Close announcement"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

export default AnnouncementBanner;