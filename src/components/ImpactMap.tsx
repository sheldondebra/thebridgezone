import React, { useState } from 'react';
import { MapPin, Globe, Users } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import RealisticGlobe from '@/components/RealisticGlobe';

// Impact locations data
const impactLocations = [
  { name: 'Accra', country: 'Ghana', region: 'Africa', programs: 25, people: 5000 },
  { name: 'Cape Coast', country: 'Ghana', region: 'Africa', programs: 15, people: 2500 },
  { name: 'Kumasi', country: 'Ghana', region: 'Africa', programs: 12, people: 2000 },
  { name: 'Elmina', country: 'Ghana', region: 'Africa', programs: 8, people: 1500 },
  { name: 'Panama City', country: 'Panama', region: 'Americas', programs: 10, people: 1800 },
  { name: 'Colón', country: 'Panama', region: 'Americas', programs: 6, people: 800 },
  { name: 'Cartagena', country: 'Colombia', region: 'Americas', programs: 5, people: 600 },
  { name: 'Washington D.C.', country: 'USA', region: 'Americas', programs: 8, people: 3000 },
  { name: 'Atlanta', country: 'USA', region: 'Americas', programs: 6, people: 2000 },
  { name: 'New York', country: 'USA', region: 'Americas', programs: 7, people: 2500 },
  { name: 'New Orleans', country: 'USA', region: 'Americas', programs: 4, people: 1200 },
  { name: 'London', country: 'UK', region: 'Europe', programs: 5, people: 1500 },
  { name: 'Nashville', country: 'USA', region: 'Americas', programs: 3, people: 800 },
  { name: 'Houston', country: 'USA', region: 'Americas', programs: 4, people: 1000 },
  { name: 'Lagos', country: 'Nigeria', region: 'Africa', programs: 3, people: 500 },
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
  const [hoveredLocation, setHoveredLocation] = useState<string | null>(null);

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

      {/* 3D Globe Visualization */}
      <ScrollReveal animation="fade-up" delay={100}>
        <div className="relative rounded-2xl overflow-hidden border border-border shadow-xl" style={{ height: '500px' }}>
          {/* 3D Globe */}
          <RealisticGlobe />

          {/* Legend */}
          <div className="absolute top-4 left-4 bg-card/90 backdrop-blur-sm border border-border rounded-lg p-3 z-10">
            <p className="font-montserrat text-xs text-muted-foreground mb-2">Our Global Reach</p>
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-primary rounded-full shadow-[0_0_10px_rgba(212,168,83,0.5)] animate-pulse" />
                <span className="font-montserrat text-xs text-foreground">Ghana (HQ)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-primary/80 rounded-full" />
                <span className="font-montserrat text-xs text-foreground">Diaspora Locations</span>
              </div>
            </div>
          </div>

          {/* Total impact badge */}
          <div className="absolute bottom-4 right-4 bg-primary text-primary-foreground rounded-xl px-4 py-3 shadow-lg z-10">
            <p className="font-playfair text-2xl font-bold">{totalPrograms}+</p>
            <p className="font-montserrat text-xs uppercase tracking-wider opacity-90">Programs Worldwide</p>
          </div>

          {/* Hovering connection text */}
          <div className="absolute bottom-4 left-4 bg-card/80 backdrop-blur-sm border border-border rounded-lg px-3 py-2 z-10">
            <p className="font-montserrat text-xs text-primary font-medium">All Roads Lead to Ghana</p>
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
                    className="bg-muted/50 rounded-lg p-3 hover:bg-muted transition-colors cursor-pointer"
                    onMouseEnter={() => setHoveredLocation(location.name)}
                    onMouseLeave={() => setHoveredLocation(null)}
                  >
                    <div className="flex items-start gap-2">
                      <MapPin className={`w-4 h-4 mt-0.5 flex-shrink-0 transition-colors ${hoveredLocation === location.name ? 'text-primary' : 'text-muted-foreground'}`} />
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
