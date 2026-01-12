import React from 'react';
import { MapPin, Globe, Users, ExternalLink } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';

// Impact locations data
const impactLocations = [
  { name: 'Accra', country: 'Ghana', coordinates: [-0.187, 5.603], programs: 25, people: 5000 },
  { name: 'Cape Coast', country: 'Ghana', coordinates: [-1.255, 5.106], programs: 15, people: 2500 },
  { name: 'Kumasi', country: 'Ghana', coordinates: [-1.616, 6.693], programs: 12, people: 2000 },
  { name: 'Elmina', country: 'Ghana', coordinates: [-1.349, 5.085], programs: 8, people: 1500 },
  { name: 'Panama City', country: 'Panama', coordinates: [-79.517, 9.082], programs: 10, people: 1800 },
  { name: 'Colón', country: 'Panama', coordinates: [-79.905, 9.359], programs: 6, people: 800 },
  { name: 'Cartagena', country: 'Colombia', coordinates: [-75.515, 10.391], programs: 5, people: 600 },
  { name: 'Washington D.C.', country: 'USA', coordinates: [-77.037, 38.907], programs: 8, people: 3000 },
  { name: 'Atlanta', country: 'USA', coordinates: [-84.388, 33.749], programs: 6, people: 2000 },
  { name: 'New York', country: 'USA', coordinates: [-74.006, 40.713], programs: 7, people: 2500 },
  { name: 'New Orleans', country: 'USA', coordinates: [-90.071, 29.951], programs: 4, people: 1200 },
  { name: 'London', country: 'UK', coordinates: [-0.128, 51.507], programs: 5, people: 1500 },
  { name: 'Nashville', country: 'USA', coordinates: [-86.784, 36.162], programs: 3, people: 800 },
  { name: 'Houston', country: 'USA', coordinates: [-95.370, 29.760], programs: 4, people: 1000 },
  { name: 'Lagos', country: 'Nigeria', coordinates: [3.379, 6.524], programs: 3, people: 500 },
];

// Group locations by country
const locationsByCountry = impactLocations.reduce((acc, loc) => {
  if (!acc[loc.country]) {
    acc[loc.country] = [];
  }
  acc[loc.country].push(loc);
  return acc;
}, {} as Record<string, typeof impactLocations>);

const ImpactMap: React.FC = () => {
  const totalPrograms = impactLocations.reduce((sum, loc) => sum + loc.programs, 0);
  const totalPeople = impactLocations.reduce((sum, loc) => sum + loc.people, 0);
  const totalCountries = [...new Set(impactLocations.map(loc => loc.country))].length;

  return (
    <div className="relative">
      {/* Stats Bar */}
      <ScrollReveal animation="fade-up">
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-card border border-border rounded-xl p-4 text-center hover-lift">
            <Globe className="w-6 h-6 text-primary mx-auto mb-2" />
            <p className="font-playfair text-2xl font-bold text-foreground">{totalCountries}</p>
            <p className="font-montserrat text-xs text-muted-foreground uppercase tracking-wider">Countries</p>
          </div>
          <div className="bg-card border border-border rounded-xl p-4 text-center hover-lift">
            <MapPin className="w-6 h-6 text-accent mx-auto mb-2" />
            <p className="font-playfair text-2xl font-bold text-foreground">{impactLocations.length}</p>
            <p className="font-montserrat text-xs text-muted-foreground uppercase tracking-wider">Cities</p>
          </div>
          <div className="bg-card border border-border rounded-xl p-4 text-center hover-lift">
            <Users className="w-6 h-6 text-highlight mx-auto mb-2" />
            <p className="font-playfair text-2xl font-bold text-foreground">{(totalPeople / 1000).toFixed(1)}K+</p>
            <p className="font-montserrat text-xs text-muted-foreground uppercase tracking-wider">Lives Touched</p>
          </div>
        </div>
      </ScrollReveal>

      {/* World Map Visual */}
      <ScrollReveal animation="fade-up" delay={100}>
        <div className="relative rounded-2xl overflow-hidden border border-border shadow-xl bg-secondary" style={{ height: '450px' }}>
          {/* SVG World Map */}
          <div className="absolute inset-0 flex items-center justify-center">
            <svg
              viewBox="0 0 1000 500"
              className="w-full h-full"
              style={{ maxHeight: '100%' }}
            >
              {/* Background */}
              <rect x="0" y="0" width="1000" height="500" fill="hsl(var(--secondary))" />
              
              {/* Simplified world map paths */}
              <g fill="hsl(var(--muted))" opacity="0.3">
                {/* North America */}
                <path d="M150,100 Q200,80 250,100 L280,150 Q260,200 220,180 L180,200 Q140,180 130,140 Z" />
                <path d="M180,180 Q220,200 260,220 L280,280 Q220,300 180,280 L140,240 Q150,200 180,180 Z" />
                
                {/* South America */}
                <path d="M220,300 Q260,290 280,320 L300,400 Q280,450 250,440 L220,400 Q200,350 220,300 Z" />
                
                {/* Europe */}
                <path d="M450,100 Q500,80 530,100 L540,150 Q520,170 480,160 L450,140 Q440,120 450,100 Z" />
                
                {/* Africa */}
                <path d="M460,200 Q520,180 560,220 L580,320 Q560,400 500,400 L460,350 Q440,280 460,200 Z" />
                
                {/* Asia */}
                <path d="M560,80 Q650,60 750,100 L800,180 Q780,240 700,220 L600,180 Q550,140 560,80 Z" />
                
                {/* Australia */}
                <path d="M780,340 Q830,320 860,350 L870,400 Q840,420 800,410 L770,380 Q760,360 780,340 Z" />
              </g>

              {/* Grid lines */}
              <g stroke="hsl(var(--border))" strokeWidth="0.5" opacity="0.3">
                <line x1="0" y1="125" x2="1000" y2="125" />
                <line x1="0" y1="250" x2="1000" y2="250" />
                <line x1="0" y1="375" x2="1000" y2="375" />
                <line x1="200" y1="0" x2="200" y2="500" />
                <line x1="400" y1="0" x2="400" y2="500" />
                <line x1="600" y1="0" x2="600" y2="500" />
                <line x1="800" y1="0" x2="800" y2="500" />
              </g>

              {/* Location markers with approximate positions */}
              {/* Ghana - Africa */}
              <g>
                <circle cx="485" cy="260" r="12" fill="hsl(var(--primary))" opacity="0.3">
                  <animate attributeName="r" values="12;18;12" dur="2s" repeatCount="indefinite" />
                </circle>
                <circle cx="485" cy="260" r="6" fill="hsl(var(--primary))" />
                <text x="485" y="285" textAnchor="middle" fill="hsl(var(--foreground))" fontSize="10" fontFamily="var(--font-montserrat)">Ghana</text>
              </g>

              {/* USA - East Coast */}
              <g>
                <circle cx="220" cy="160" r="10" fill="hsl(var(--accent))" opacity="0.3">
                  <animate attributeName="r" values="10;14;10" dur="2.5s" repeatCount="indefinite" />
                </circle>
                <circle cx="220" cy="160" r="5" fill="hsl(var(--accent))" />
                <text x="220" y="145" textAnchor="middle" fill="hsl(var(--foreground))" fontSize="10" fontFamily="var(--font-montserrat)">USA</text>
              </g>

              {/* Panama */}
              <g>
                <circle cx="240" cy="270" r="8" fill="hsl(var(--highlight))" opacity="0.3">
                  <animate attributeName="r" values="8;12;8" dur="2.2s" repeatCount="indefinite" />
                </circle>
                <circle cx="240" cy="270" r="4" fill="hsl(var(--highlight))" />
                <text x="240" y="290" textAnchor="middle" fill="hsl(var(--foreground))" fontSize="9" fontFamily="var(--font-montserrat)">Panama</text>
              </g>

              {/* Colombia */}
              <g>
                <circle cx="260" cy="295" r="6" fill="hsl(var(--primary))" opacity="0.3">
                  <animate attributeName="r" values="6;10;6" dur="2.3s" repeatCount="indefinite" />
                </circle>
                <circle cx="260" cy="295" r="3" fill="hsl(var(--primary))" />
              </g>

              {/* UK */}
              <g>
                <circle cx="460" cy="120" r="7" fill="hsl(var(--accent))" opacity="0.3">
                  <animate attributeName="r" values="7;11;7" dur="2.1s" repeatCount="indefinite" />
                </circle>
                <circle cx="460" cy="120" r="4" fill="hsl(var(--accent))" />
                <text x="460" y="108" textAnchor="middle" fill="hsl(var(--foreground))" fontSize="9" fontFamily="var(--font-montserrat)">UK</text>
              </g>

              {/* Nigeria */}
              <g>
                <circle cx="505" cy="270" r="6" fill="hsl(var(--highlight))" opacity="0.3">
                  <animate attributeName="r" values="6;10;6" dur="2.4s" repeatCount="indefinite" />
                </circle>
                <circle cx="505" cy="270" r="3" fill="hsl(var(--highlight))" />
              </g>

              {/* Connection lines */}
              <g stroke="hsl(var(--primary))" strokeWidth="1" opacity="0.2" fill="none" strokeDasharray="5,5">
                <path d="M220,160 Q350,100 460,120" />
                <path d="M220,160 Q350,250 485,260" />
                <path d="M240,270 Q360,280 485,260" />
                <path d="M460,120 Q470,180 485,260" />
              </g>
            </svg>
          </div>

          {/* Legend */}
          <div className="absolute top-4 left-4 bg-card/90 backdrop-blur-sm border border-border rounded-lg p-3 z-10">
            <p className="font-montserrat text-xs text-muted-foreground mb-2">Our Global Reach</p>
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-primary rounded-full" />
                <span className="font-montserrat text-xs text-foreground">Primary Hub</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-accent rounded-full" />
                <span className="font-montserrat text-xs text-foreground">Partner Cities</span>
              </div>
            </div>
          </div>

          {/* Total impact badge */}
          <div className="absolute bottom-4 right-4 bg-primary text-primary-foreground rounded-xl px-4 py-3 shadow-lg">
            <p className="font-playfair text-2xl font-bold">{totalPrograms}+</p>
            <p className="font-montserrat text-xs uppercase tracking-wider opacity-90">Programs Worldwide</p>
          </div>
        </div>
      </ScrollReveal>

      {/* Location Cards by Country */}
      <ScrollReveal animation="fade-up" delay={200}>
        <div className="mt-8 space-y-6">
          {Object.entries(locationsByCountry).map(([country, locations]) => (
            <div key={country} className="bg-card border border-border rounded-xl p-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Globe className="w-4 h-4 text-primary" />
                </div>
                <h3 className="font-playfair text-lg font-bold text-foreground">{country}</h3>
                <span className="ml-auto font-montserrat text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
                  {locations.length} {locations.length === 1 ? 'city' : 'cities'}
                </span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {locations.map((location) => (
                  <div 
                    key={location.name}
                    className="bg-muted/50 rounded-lg p-3 hover:bg-muted transition-colors"
                  >
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-montserrat text-sm font-medium text-foreground">{location.name}</p>
                        <div className="flex gap-3 mt-1">
                          <span className="font-montserrat text-xs text-muted-foreground">
                            {location.programs} programs
                          </span>
                          <span className="font-montserrat text-xs text-muted-foreground">
                            {location.people.toLocaleString()} impacted
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </div>
  );
};

export default ImpactMap;