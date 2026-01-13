import { Globe, MapPin } from 'lucide-react';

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
    <div className="relative w-full aspect-[16/10] md:aspect-[2/1] bg-gradient-to-b from-secondary/5 via-background to-muted/30 rounded-2xl overflow-hidden border border-border shadow-lg">
      {/* Background world map texture */}
      <div className="absolute inset-0 opacity-20">
        <svg viewBox="0 0 1000 500" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          {/* Simplified continent shapes */}
          <defs>
            <linearGradient id="oceanGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.1" />
              <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity="0.05" />
            </linearGradient>
          </defs>
          <rect fill="url(#oceanGradient)" width="1000" height="500" />
          {/* Africa */}
          <path d="M480,180 Q520,160 540,200 Q560,280 520,340 Q480,380 440,340 Q400,280 420,220 Q440,180 480,180" fill="hsl(var(--primary))" opacity="0.3" />
          {/* Europe */}
          <path d="M460,100 Q520,80 540,120 Q540,160 500,160 Q460,160 440,140 Q440,100 460,100" fill="hsl(var(--accent))" opacity="0.25" />
          {/* North America */}
          <path d="M100,100 Q200,60 280,100 Q320,160 280,220 Q200,280 140,240 Q80,180 100,100" fill="hsl(var(--highlight))" opacity="0.25" />
          {/* South America */}
          <path d="M220,280 Q260,260 280,300 Q300,380 260,440 Q220,460 200,400 Q180,320 220,280" fill="hsl(var(--primary))" opacity="0.25" />
          {/* Caribbean */}
          <ellipse cx="250" cy="240" rx="30" ry="15" fill="hsl(var(--ghana-gold))" opacity="0.3" />
        </svg>
      </div>

      {/* Connection lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.6" />
            <stop offset="50%" stopColor="hsl(var(--ghana-gold))" stopOpacity="0.4" />
            <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        {connections.map((conn, i) => (
          <path
            key={i}
            d={`M${conn.from.x},${conn.from.y} Q${(conn.from.x + conn.to.x) / 2},${Math.min(conn.from.y, conn.to.y) - 10} ${conn.to.x},${conn.to.y}`}
            fill="none"
            stroke="url(#lineGradient)"
            strokeWidth="0.15"
            strokeDasharray="0.5,0.3"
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
            className="absolute transform -translate-x-1/2 -translate-y-1/2 group"
            style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
          >
            {/* Marker */}
            <div className={`relative ${loc.isHQ ? 'z-20' : 'z-10'}`}>
              {loc.isHQ ? (
                <div className="relative">
                  <div className="w-4 h-4 md:w-5 md:h-5 bg-ghana-gold rounded-full shadow-lg animate-pulse" />
                  <div className="absolute inset-0 w-4 h-4 md:w-5 md:h-5 bg-ghana-gold/50 rounded-full animate-ping" />
                </div>
              ) : (
                <div className="w-2 h-2 md:w-3 md:h-3 bg-primary rounded-full shadow-md hover:scale-150 transition-transform cursor-pointer" />
              )}
              
              {/* Tooltip */}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-30">
                <div className="bg-card border border-border rounded-lg px-2 py-1 shadow-lg whitespace-nowrap">
                  <p className="font-montserrat text-xs font-medium text-foreground">{loc.name}</p>
                  <p className="font-montserrat text-[10px] text-muted-foreground">{loc.country}</p>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-card/95 border border-border rounded-xl p-3 shadow-md z-20">
        <div className="flex items-center gap-2 mb-2">
          <Globe className="w-4 h-4 text-primary" />
          <span className="font-montserrat text-xs font-semibold text-foreground">Global Reach</span>
        </div>
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-ghana-gold rounded-full shadow-sm" />
            <span className="font-montserrat text-[10px] text-muted-foreground">Headquarters (Ghana)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-primary rounded-full" />
            <span className="font-montserrat text-[10px] text-muted-foreground">Partner Locations</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-px bg-gradient-to-r from-primary via-ghana-gold to-accent" />
            <span className="font-montserrat text-[10px] text-muted-foreground">Connections</span>
          </div>
        </div>
      </div>

      {/* Stats badge */}
      <div className="absolute top-4 right-4 bg-primary text-primary-foreground rounded-xl px-4 py-3 shadow-lg z-20">
        <div className="flex items-center gap-3">
          <MapPin className="w-5 h-5" />
          <div>
            <p className="font-playfair text-xl font-bold">15+</p>
            <p className="font-montserrat text-[10px] uppercase tracking-wider opacity-90">Cities Connected</p>
          </div>
        </div>
      </div>

      {/* Tagline */}
      <div className="absolute bottom-4 right-4 bg-card/95 border border-border rounded-lg px-3 py-2 shadow-md z-20">
        <p className="font-playfair text-sm font-medium text-primary italic">"All Roads Lead to Ghana"</p>
      </div>
    </div>
  );
};

export default GlobalImpactGlobe;
