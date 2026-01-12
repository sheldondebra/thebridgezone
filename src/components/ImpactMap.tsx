import React, { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { MapPin, Globe, Users, Key } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

// Impact locations data
const impactLocations = [
  { name: 'Accra', country: 'Ghana', coordinates: [-0.187, 5.603] as [number, number], programs: 25, people: 5000 },
  { name: 'Cape Coast', country: 'Ghana', coordinates: [-1.255, 5.106] as [number, number], programs: 15, people: 2500 },
  { name: 'Kumasi', country: 'Ghana', coordinates: [-1.616, 6.693] as [number, number], programs: 12, people: 2000 },
  { name: 'Elmina', country: 'Ghana', coordinates: [-1.349, 5.085] as [number, number], programs: 8, people: 1500 },
  { name: 'Panama City', country: 'Panama', coordinates: [-79.517, 9.082] as [number, number], programs: 10, people: 1800 },
  { name: 'Colón', country: 'Panama', coordinates: [-79.905, 9.359] as [number, number], programs: 6, people: 800 },
  { name: 'Cartagena', country: 'Colombia', coordinates: [-75.515, 10.391] as [number, number], programs: 5, people: 600 },
  { name: 'Washington D.C.', country: 'USA', coordinates: [-77.037, 38.907] as [number, number], programs: 8, people: 3000 },
  { name: 'Atlanta', country: 'USA', coordinates: [-84.388, 33.749] as [number, number], programs: 6, people: 2000 },
  { name: 'New York', country: 'USA', coordinates: [-74.006, 40.713] as [number, number], programs: 7, people: 2500 },
  { name: 'New Orleans', country: 'USA', coordinates: [-90.071, 29.951] as [number, number], programs: 4, people: 1200 },
  { name: 'London', country: 'UK', coordinates: [-0.128, 51.507] as [number, number], programs: 5, people: 1500 },
  { name: 'Nashville', country: 'USA', coordinates: [-86.784, 36.162] as [number, number], programs: 3, people: 800 },
  { name: 'Houston', country: 'USA', coordinates: [-95.370, 29.760] as [number, number], programs: 4, people: 1000 },
  { name: 'Lagos', country: 'Nigeria', coordinates: [3.379, 6.524] as [number, number], programs: 3, people: 500 },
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
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const [mapboxToken, setMapboxToken] = useState<string>('');
  const [isMapLoaded, setIsMapLoaded] = useState(false);
  const [tokenInput, setTokenInput] = useState('');

  const totalPrograms = impactLocations.reduce((sum, loc) => sum + loc.programs, 0);
  const totalPeople = impactLocations.reduce((sum, loc) => sum + loc.people, 0);
  const totalCountries = [...new Set(impactLocations.map(loc => loc.country))].length;

  useEffect(() => {
    // Check localStorage for saved token
    const savedToken = localStorage.getItem('mapbox_token');
    if (savedToken) {
      setMapboxToken(savedToken);
    }
  }, []);

  useEffect(() => {
    if (!mapContainer.current || !mapboxToken) return;

    mapboxgl.accessToken = mapboxToken;

    try {
      map.current = new mapboxgl.Map({
        container: mapContainer.current,
        style: 'mapbox://styles/mapbox/dark-v11',
        projection: 'globe',
        zoom: 1.8,
        center: [-20, 15],
        pitch: 25,
      });

      map.current.addControl(
        new mapboxgl.NavigationControl({
          visualizePitch: true,
        }),
        'top-right'
      );

      map.current.scrollZoom.disable();

      map.current.on('style.load', () => {
        map.current?.setFog({
          color: 'rgb(15, 15, 25)',
          'high-color': 'rgb(30, 30, 50)',
          'horizon-blend': 0.1,
        });

        // Add markers for each location
        impactLocations.forEach((location) => {
          const el = document.createElement('div');
          el.className = 'custom-marker';
          el.style.cssText = `
            width: 16px;
            height: 16px;
            background: radial-gradient(circle, #D4A853 0%, #B8860B 100%);
            border-radius: 50%;
            border: 2px solid rgba(255, 255, 255, 0.8);
            box-shadow: 0 0 20px rgba(212, 168, 83, 0.6);
            cursor: pointer;
            transition: transform 0.2s;
          `;
          el.addEventListener('mouseenter', () => {
            el.style.transform = 'scale(1.5)';
          });
          el.addEventListener('mouseleave', () => {
            el.style.transform = 'scale(1)';
          });

          const popup = new mapboxgl.Popup({ offset: 25, closeButton: false })
            .setHTML(`
              <div style="padding: 8px; font-family: 'Montserrat', sans-serif;">
                <h3 style="font-weight: 600; margin-bottom: 4px; color: #1a1a1a;">${location.name}</h3>
                <p style="font-size: 12px; color: #666; margin-bottom: 8px;">${location.country}</p>
                <div style="font-size: 11px; color: #333;">
                  <p><strong>${location.programs}</strong> programs</p>
                  <p><strong>${location.people.toLocaleString()}</strong> lives impacted</p>
                </div>
              </div>
            `);

          new mapboxgl.Marker(el)
            .setLngLat(location.coordinates)
            .setPopup(popup)
            .addTo(map.current!);
        });

        setIsMapLoaded(true);
      });

      // Slow rotation animation
      const secondsPerRevolution = 180;
      const maxSpinZoom = 5;
      const slowSpinZoom = 3;
      let userInteracting = false;
      let spinEnabled = true;

      function spinGlobe() {
        if (!map.current) return;
        
        const zoom = map.current.getZoom();
        if (spinEnabled && !userInteracting && zoom < maxSpinZoom) {
          let distancePerSecond = 360 / secondsPerRevolution;
          if (zoom > slowSpinZoom) {
            const zoomDif = (maxSpinZoom - zoom) / (maxSpinZoom - slowSpinZoom);
            distancePerSecond *= zoomDif;
          }
          const center = map.current.getCenter();
          center.lng -= distancePerSecond;
          map.current.easeTo({ center, duration: 1000, easing: (n) => n });
        }
      }

      map.current.on('mousedown', () => { userInteracting = true; });
      map.current.on('dragstart', () => { userInteracting = true; });
      map.current.on('mouseup', () => { userInteracting = false; spinGlobe(); });
      map.current.on('touchend', () => { userInteracting = false; spinGlobe(); });
      map.current.on('moveend', () => { spinGlobe(); });

      spinGlobe();

    } catch (error) {
      console.error('Error initializing map:', error);
    }

    return () => {
      map.current?.remove();
    };
  }, [mapboxToken]);

  const handleTokenSubmit = () => {
    if (tokenInput.trim()) {
      localStorage.setItem('mapbox_token', tokenInput.trim());
      setMapboxToken(tokenInput.trim());
    }
  };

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

      {/* 3D Globe Map */}
      <ScrollReveal animation="fade-up" delay={100}>
        <div className="relative rounded-2xl overflow-hidden border border-border shadow-xl bg-secondary" style={{ height: '500px' }}>
          {!mapboxToken ? (
            <div className="absolute inset-0 flex items-center justify-center bg-secondary/90 z-20">
              <div className="bg-card border border-border rounded-xl p-6 max-w-md mx-4 text-center">
                <Key className="w-10 h-10 text-primary mx-auto mb-4" />
                <h3 className="font-playfair text-xl font-bold text-foreground mb-2">Enter Mapbox Token</h3>
                <p className="font-montserrat text-sm text-muted-foreground mb-4">
                  To view our interactive 3D globe, please enter your Mapbox public token. 
                  Get one free at <a href="https://mapbox.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">mapbox.com</a>
                </p>
                <div className="flex gap-2">
                  <Input
                    type="text"
                    placeholder="pk.eyJ1..."
                    value={tokenInput}
                    onChange={(e) => setTokenInput(e.target.value)}
                    className="flex-1"
                  />
                  <Button variant="gold" onClick={handleTokenSubmit}>
                    Load Map
                  </Button>
                </div>
              </div>
            </div>
          ) : null}

          <div ref={mapContainer} className="absolute inset-0" />

          {isMapLoaded && (
            <>
              {/* Legend */}
              <div className="absolute top-4 left-4 bg-card/90 backdrop-blur-sm border border-border rounded-lg p-3 z-10">
                <p className="font-montserrat text-xs text-muted-foreground mb-2">Our Global Reach</p>
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-primary rounded-full shadow-[0_0_10px_rgba(212,168,83,0.5)]" />
                    <span className="font-montserrat text-xs text-foreground">Impact Location</span>
                  </div>
                </div>
              </div>

              {/* Total impact badge */}
              <div className="absolute bottom-4 right-4 bg-primary text-primary-foreground rounded-xl px-4 py-3 shadow-lg z-10">
                <p className="font-playfair text-2xl font-bold">{totalPrograms}+</p>
                <p className="font-montserrat text-xs uppercase tracking-wider opacity-90">Programs Worldwide</p>
              </div>
            </>
          )}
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
