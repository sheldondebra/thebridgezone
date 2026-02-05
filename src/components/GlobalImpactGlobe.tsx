import { Globe, MapPin } from 'lucide-react';
import worldMap from '@/assets/world-map.svg';

const impactLocations = [
  // Africa
  { name: 'Accra', country: 'Ghana', lat: 5.6, lng: -0.2, isHQ: true },
  { name: 'Cape Coast', country: 'Ghana', lat: 5.1, lng: -1.2 },
  { name: 'Kumasi', country: 'Ghana', lat: 6.7, lng: -1.6 },
  { name: 'Lagos', country: 'Nigeria', lat: 6.5, lng: 3.4 },
  { name: 'Nairobi', country: 'Kenya', lat: -1.3, lng: 36.8 },
  // North America
  { name: 'New York', country: 'USA', lat: 40.7, lng: -74.0 },
  { name: 'Atlanta', country: 'USA', lat: 33.7, lng: -84.4 },
  { name: 'Houston', country: 'USA', lat: 29.8, lng: -95.4 },
  { name: 'Washington DC', country: 'USA', lat: 38.9, lng: -77.0 },
  { name: 'Toronto', country: 'Canada', lat: 43.7, lng: -79.4 },
  // Caribbean
  { name: 'Kingston', country: 'Jamaica', lat: 18.0, lng: -76.8 },
  { name: 'Port of Spain', country: 'Trinidad', lat: 10.7, lng: -61.5 },
  // Europe
  { name: 'London', country: 'UK', lat: 51.5, lng: -0.1 },
  { name: 'Amsterdam', country: 'Netherlands', lat: 52.4, lng: 4.9 },
  // Latin America
  { name: 'São Paulo', country: 'Brazil', lat: -23.5, lng: -46.6 },
];

// Convert lat/lng to position on the visual globe (simplified 2D projection)
const getPosition = (lat: number, lng: number) => {
  // Simple equirectangular projection
  const x = ((lng + 180) / 360) * 100;
  const y = ((90 - lat) / 180) * 100;
  return { x, y };
};

// Generate connection lines between HQ (Accra) and other locations
const connections = impactLocations
  .filter(loc => !loc.isHQ)
  .map(loc => ({
    from: getPosition(5.6, -0.2), // Accra
    to: getPosition(loc.lat, loc.lng),
    name: loc.name,
  }));

const GlobalImpactGlobe = () => {
  return (
    <div className="relative w-full min-h-[300px] md:min-h-[400px] lg:min-h-[450px] aspect-[4/3] sm:aspect-[16/10] lg:aspect-[2/1] bg-gradient-to-b from-secondary/10 via-background to-muted/30 rounded-2xl overflow-hidden border border-border shadow-lg">
      {/* Actual world map background */}
      <div className="absolute inset-0">
        <img 
          src={worldMap}
          alt="World Map"
          className="w-full h-full object-cover opacity-50 dark:opacity-40"
        />
        {/* Overlay gradient for better contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-transparent to-background/50" />
      </div>

      {/* Connection lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.8" />
            <stop offset="50%" stopColor="hsl(var(--ghana-gold))" stopOpacity="0.6" />
            <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity="0.4" />
          </linearGradient>
        </defs>
        {connections.map((conn, i) => (
          <path
            key={i}
            d={`M${conn.from.x},${conn.from.y} Q${(conn.from.x + conn.to.x) / 2},${Math.min(conn.from.y, conn.to.y) - 10} ${conn.to.x},${conn.to.y}`}
            fill="none"
            stroke="url(#lineGradient)"
            strokeWidth="0.25"
            strokeDasharray="0.8,0.4"
            className="animate-pulse"
            style={{ animationDelay: `${i * 0.2}s` }}
          />
        ))}
      </svg>

      {/* Location markers */}
      {impactLocations.map((loc, i) => {
        const pos = getPosition(loc.lat, loc.lng);
        return (
          <div
            key={i}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
            style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
          >
            {/* Marker */}
            <div className={`relative ${loc.isHQ ? 'z-20' : 'z-10'}`}>
              {loc.isHQ ? (
                <div className="relative">
                  <div className="w-5 h-5 md:w-6 md:h-6 bg-ghana-gold rounded-full shadow-lg shadow-ghana-gold/40 animate-pulse border-2 border-white" />
                  <div className="absolute inset-0 w-5 h-5 md:w-6 md:h-6 bg-ghana-gold/50 rounded-full animate-ping" />
                </div>
              ) : (
                <div className="w-3 h-3 md:w-4 md:h-4 bg-primary rounded-full shadow-md shadow-primary/30 hover:scale-150 transition-transform border border-white/80" />
              )}
              
              {/* Tooltip */}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none z-30 scale-90 group-hover:scale-100">
                <div className="bg-card border border-border rounded-lg px-3 py-2 shadow-xl whitespace-nowrap">
                  <p className="font-montserrat text-sm font-semibold text-foreground">{loc.name}</p>
                  <p className="font-montserrat text-xs text-muted-foreground">{loc.country}</p>
                  {loc.isHQ && <span className="font-montserrat text-[10px] text-ghana-gold font-medium">★ Headquarters</span>}
                </div>
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-border" />
              </div>
            </div>
          </div>
        );
      })}

      {/* Legend */}
      <div className="absolute bottom-2 left-2 md:bottom-4 md:left-4 bg-card/95 backdrop-blur-sm border border-border rounded-xl p-2 md:p-3 shadow-lg z-20">
        <div className="flex items-center gap-2 mb-1.5 md:mb-2">
          <Globe className="w-3.5 h-3.5 md:w-4 md:h-4 text-primary" />
          <span className="font-montserrat text-[10px] md:text-xs font-semibold text-foreground">Global Reach</span>
        </div>
        <div className="space-y-1 md:space-y-1.5">
          <div className="flex items-center gap-1.5 md:gap-2">
            <div className="w-2.5 h-2.5 md:w-3 md:h-3 bg-ghana-gold rounded-full shadow-sm border border-white" />
            <span className="font-montserrat text-[9px] md:text-[10px] text-muted-foreground">HQ (Ghana)</span>
          </div>
          <div className="flex items-center gap-1.5 md:gap-2">
            <div className="w-2 h-2 md:w-2.5 md:h-2.5 bg-primary rounded-full border border-white/80" />
            <span className="font-montserrat text-[9px] md:text-[10px] text-muted-foreground">Partners</span>
          </div>
          <div className="flex items-center gap-1.5 md:gap-2">
            <div className="w-4 md:w-6 h-0.5 bg-gradient-to-r from-primary via-ghana-gold to-accent rounded-full" />
            <span className="font-montserrat text-[9px] md:text-[10px] text-muted-foreground">Links</span>
          </div>
        </div>
      </div>

      {/* Stats badge */}
      <div className="absolute top-2 right-2 md:top-4 md:right-4 bg-primary text-primary-foreground rounded-lg md:rounded-xl px-2.5 py-2 md:px-4 md:py-3 shadow-lg z-20">
        <div className="flex items-center gap-2 md:gap-3">
          <MapPin className="w-4 h-4 md:w-5 md:h-5" />
          <div>
            <p className="font-playfair text-base md:text-xl font-bold">15+</p>
            <p className="font-montserrat text-[8px] md:text-[10px] uppercase tracking-wider opacity-90">Cities</p>
          </div>
        </div>
      </div>

      {/* Tagline */}
      <div className="absolute bottom-2 right-2 md:bottom-4 md:right-4 bg-card/95 backdrop-blur-sm border border-border rounded-lg px-2 py-1.5 md:px-3 md:py-2 shadow-lg z-20">
        <p className="font-playfair text-[10px] md:text-sm font-medium text-primary italic">"All Roads Lead to Ghana"</p>
      </div>
    </div>
  );
};

export default GlobalImpactGlobe;
