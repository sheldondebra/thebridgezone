import React, { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { MapPin, Globe, Users } from 'lucide-react';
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

interface ImpactMapProps {
  mapboxToken?: string;
}

const ImpactMap: React.FC<ImpactMapProps> = ({ mapboxToken }) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<typeof impactLocations[0] | null>(null);
  const [token, setToken] = useState(mapboxToken || '');
  const [isMapReady, setIsMapReady] = useState(false);
  const [showTokenInput, setShowTokenInput] = useState(!mapboxToken);

  const totalPrograms = impactLocations.reduce((sum, loc) => sum + loc.programs, 0);
  const totalPeople = impactLocations.reduce((sum, loc) => sum + loc.people, 0);
  const totalCountries = [...new Set(impactLocations.map(loc => loc.country))].length;

  useEffect(() => {
    if (!mapContainer.current || !token) return;

    try {
      mapboxgl.accessToken = token;
      
      map.current = new mapboxgl.Map({
        container: mapContainer.current,
        style: 'mapbox://styles/mapbox/dark-v11',
        projection: 'globe',
        zoom: 1.8,
        center: [-20, 15],
        pitch: 30,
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
          color: 'rgb(20, 20, 30)',
          'high-color': 'rgb(40, 40, 60)',
          'horizon-blend': 0.3,
        });
        setIsMapReady(true);
      });

      // Add markers for each location
      map.current.on('load', () => {
        impactLocations.forEach((location) => {
          const el = document.createElement('div');
          el.className = 'impact-marker';
          el.innerHTML = `
            <div class="w-4 h-4 bg-primary rounded-full border-2 border-white shadow-lg cursor-pointer hover:scale-125 transition-transform animate-pulse"></div>
          `;
          
          el.addEventListener('click', () => {
            setSelectedLocation(location);
            map.current?.flyTo({
              center: location.coordinates as [number, number],
              zoom: 5,
              duration: 1500,
            });
          });

          new mapboxgl.Marker(el)
            .setLngLat(location.coordinates as [number, number])
            .addTo(map.current!);
        });
      });

      // Rotation animation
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
      console.error('Map initialization error:', error);
      setShowTokenInput(true);
    }

    return () => {
      map.current?.remove();
    };
  }, [token]);

  const handleTokenSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (token.trim()) {
      setShowTokenInput(false);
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

      {/* Map Container */}
      <div className="relative rounded-2xl overflow-hidden border border-border shadow-xl bg-secondary/50" style={{ height: '500px' }}>
        {showTokenInput ? (
          <div className="absolute inset-0 flex items-center justify-center bg-secondary/90 backdrop-blur-sm z-20">
            <div className="bg-card border border-border rounded-2xl p-8 max-w-md mx-4 text-center">
              <Globe className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="font-playfair text-xl font-bold text-foreground mb-2">Interactive Globe Map</h3>
              <p className="font-montserrat text-sm text-muted-foreground mb-6">
                To view our interactive impact map, please enter your Mapbox public token. 
                Get one free at <a href="https://mapbox.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">mapbox.com</a>
              </p>
              <form onSubmit={handleTokenSubmit} className="space-y-4">
                <input
                  type="text"
                  value={token}
                  onChange={(e) => setToken(e.target.value)}
                  placeholder="pk.eyJ1Ijoi..."
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground font-montserrat text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg font-montserrat font-semibold hover:bg-primary/90 transition-colors"
                >
                  Load Map
                </button>
              </form>
            </div>
          </div>
        ) : (
          <>
            <div ref={mapContainer} className="absolute inset-0" />
            
            {/* Selected Location Info */}
            {selectedLocation && (
              <div className="absolute bottom-4 left-4 bg-card/95 backdrop-blur-sm border border-border rounded-xl p-4 max-w-xs z-10 animate-fade-in">
                <button 
                  onClick={() => {
                    setSelectedLocation(null);
                    map.current?.flyTo({ center: [-20, 15], zoom: 1.8, duration: 1500 });
                  }}
                  className="absolute top-2 right-2 text-muted-foreground hover:text-foreground"
                >
                  ×
                </button>
                <h4 className="font-playfair text-lg font-bold text-foreground">
                  {selectedLocation.name}
                </h4>
                <p className="font-montserrat text-xs text-primary uppercase tracking-wider mb-3">
                  {selectedLocation.country}
                </p>
                <div className="flex gap-4">
                  <div>
                    <p className="font-playfair text-xl font-bold text-foreground">{selectedLocation.programs}</p>
                    <p className="font-montserrat text-xs text-muted-foreground">Programs</p>
                  </div>
                  <div>
                    <p className="font-playfair text-xl font-bold text-foreground">{selectedLocation.people.toLocaleString()}</p>
                    <p className="font-montserrat text-xs text-muted-foreground">People Impacted</p>
                  </div>
                </div>
              </div>
            )}

            {/* Legend */}
            <div className="absolute top-4 left-4 bg-card/90 backdrop-blur-sm border border-border rounded-lg p-3 z-10">
              <p className="font-montserrat text-xs text-muted-foreground mb-2">Click markers to explore</p>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-primary rounded-full animate-pulse" />
                <span className="font-montserrat text-xs text-foreground">Impact Location</span>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Location List */}
      <ScrollReveal animation="fade-up" delay={200}>
        <div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {impactLocations.slice(0, 10).map((location) => (
            <div 
              key={location.name}
              className="bg-card border border-border rounded-lg p-3 text-center hover:border-primary/30 transition-colors cursor-pointer hover-lift"
              onClick={() => {
                setSelectedLocation(location);
                if (map.current) {
                  map.current.flyTo({
                    center: location.coordinates as [number, number],
                    zoom: 5,
                    duration: 1500,
                  });
                }
              }}
            >
              <p className="font-montserrat text-sm font-medium text-foreground">{location.name}</p>
              <p className="font-montserrat text-xs text-muted-foreground">{location.country}</p>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </div>
  );
};

export default ImpactMap;
