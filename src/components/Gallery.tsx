import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Dialog, DialogContent } from '@/components/ui/dialog';

// Original gallery images
import gallery1 from '@/assets/gallery-1.png';
import gallery2 from '@/assets/gallery-2.png';
import gallery3 from '@/assets/gallery-3.png';
import gallery4 from '@/assets/gallery-4.png';
import gallery5 from '@/assets/gallery-5.png';
import gallery6 from '@/assets/gallery-6.png';
import gallery7 from '@/assets/gallery-7.png';

// New event images - Batch 1
import eventDiasporaDinner from '@/assets/event-diaspora-dinner.jpg';
import eventGroupNetworking from '@/assets/event-group-networking.jpg';
import eventKenteCouple from '@/assets/event-kente-couple.jpg';
import eventMusicaLaunch from '@/assets/event-musica-launch.jpg';
import eventTeamMeeting from '@/assets/event-team-meeting.jpg';
import eventTraditionalDance from '@/assets/event-traditional-dance.jpg';
import eventAkwaabaGroup from '@/assets/event-akwaaba-group.jpg';
import eventLeadersFist from '@/assets/event-leaders-fist.jpg';
import eventHolidayGroup from '@/assets/event-holiday-group.jpg';
import eventAirportWelcome from '@/assets/event-airport-welcome.jpg';

// New event images - Batch 2
import eventSmileSuit from '@/assets/event-smile-suit.jpg';
import eventOfficeMeeting from '@/assets/event-office-meeting.jpg';
import eventRestaurantMeeting from '@/assets/event-restaurant-meeting.jpg';
import eventGalaSelfie from '@/assets/event-gala-selfie.jpg';
import eventGalaHandshake from '@/assets/event-gala-handshake.jpg';
import eventConferenceVip from '@/assets/event-conference-vip.jpg';
import eventBeachPalms from '@/assets/event-beach-palms.jpg';
import eventWhiteParty from '@/assets/event-white-party.jpg';
import eventLobbyGreeting from '@/assets/event-lobby-greeting.jpg';
import eventParkingChat from '@/assets/event-parking-chat.jpg';

// New event images - Batch 3
import eventCoupleOutdoor from '@/assets/event-couple-outdoor.jpg';
import eventTourismAwards from '@/assets/event-tourism-awards.jpg';
import eventMissGhana from '@/assets/event-miss-ghana.jpg';
import eventUsbankKente from '@/assets/event-usbank-kente.jpg';
import eventUsbankDuo from '@/assets/event-usbank-duo.jpg';
import eventUsbankPartners from '@/assets/event-usbank-partners.jpg';
import eventPinningCeremony from '@/assets/event-pinning-ceremony.jpg';
import eventPinningMoment from '@/assets/event-pinning-moment.jpg';
import eventLtsMeeting from '@/assets/event-lts-meeting.jpg';
import eventForbesSummit from '@/assets/event-forbes-summit.jpg';

// New event images - Batch 4
import eventYellowSweater from '@/assets/event-yellow-sweater.jpg';
import eventLobbyGroup from '@/assets/event-lobby-group.jpg';
import eventMissUniverseGroup from '@/assets/event-miss-universe-group.jpg';
import eventForbesBackdrop from '@/assets/event-forbes-backdrop.jpg';
import eventGhanaVillage from '@/assets/event-ghana-village.jpg';
import eventDinnerDiasporaBlue from '@/assets/event-dinner-diaspora-blue.jpg';
import eventGroupFour from '@/assets/event-group-four.jpg';
import eventKenteDress from '@/assets/event-kente-dress.jpg';
import eventHighlifeLaunch from '@/assets/event-highlife-launch.jpg';
import eventTeamSeven from '@/assets/event-team-seven.jpg';

// New event images - Batch 5
import eventAirportDance from '@/assets/event-airport-dance.jpg';
import eventAirportCrowd from '@/assets/event-airport-crowd.jpg';
import eventBlueSuitHandshake from '@/assets/event-blue-suit-handshake.jpg';
import eventAkwaabaLarge from '@/assets/event-akwaaba-large.jpg';
import eventFistPump from '@/assets/event-fist-pump.jpg';
import eventHolidayTree from '@/assets/event-holiday-tree.jpg';
import eventAirportKenteDance from '@/assets/event-airport-kente-dance.jpg';
import eventBeardedSmile from '@/assets/event-bearded-smile.jpg';
import eventWelcomeHug from '@/assets/event-welcome-hug.jpg';
import eventOfficeDuo from '@/assets/event-office-duo.jpg';

// New event images - Batch 6
import eventGtaHandshake from '@/assets/event-gta-handshake.jpg';
import eventRestaurantDuo from '@/assets/event-restaurant-duo.jpg';
import eventGalaTrio from '@/assets/event-gala-trio.jpg';
import eventNightFormal from '@/assets/event-night-formal.jpg';
import eventConferenceFour from '@/assets/event-conference-four.jpg';
import eventPalmTreeChat from '@/assets/event-palm-tree-chat.jpg';
import eventWhiteGallery from '@/assets/event-white-gallery.jpg';
import eventLobbyElder from '@/assets/event-lobby-elder.jpg';
import eventStreetTrio from '@/assets/event-street-trio.jpg';
import eventOutdoorCouple from '@/assets/event-outdoor-couple.jpg';

const images = [
  { src: eventDiasporaDinner, alt: 'Dinner with Diaspora event' },
  { src: eventGroupNetworking, alt: 'Group networking at cultural event' },
  { src: eventKenteCouple, alt: 'Guests in traditional Kente attire' },
  { src: eventMusicaLaunch, alt: 'Musica Highlife launch event' },
  { src: eventTeamMeeting, alt: 'Team meeting with delegates' },
  { src: eventTraditionalDance, alt: 'Traditional Ghanaian dance welcome' },
  { src: eventAkwaabaGroup, alt: 'Akwaaba welcome group at airport' },
  { src: eventLeadersFist, alt: 'Leaders unity gesture' },
  { src: eventHolidayGroup, alt: 'Holiday gathering with partners' },
  { src: eventAirportWelcome, alt: 'Airport welcome ceremony' },
  // Batch 2
  { src: eventSmileSuit, alt: 'Smiling guest in formal attire' },
  { src: eventOfficeMeeting, alt: 'Office meeting with international partner' },
  { src: eventRestaurantMeeting, alt: 'Restaurant meeting with delegate' },
  { src: eventGalaSelfie, alt: 'Gala event selfie' },
  { src: eventGalaHandshake, alt: 'Formal handshake at gala' },
  { src: eventConferenceVip, alt: 'VIP delegates at conference' },
  { src: eventBeachPalms, alt: 'Beach gathering under palm trees' },
  { src: eventWhiteParty, alt: 'White party celebration' },
  { src: eventLobbyGreeting, alt: 'Lobby greeting with community elder' },
  { src: eventParkingChat, alt: 'Casual conversation with partners' },
  // Batch 3
  { src: eventCoupleOutdoor, alt: 'Couple at outdoor venue' },
  { src: eventTourismAwards, alt: 'National Tourism Awards ceremony' },
  { src: eventMissGhana, alt: 'Miss Universe Ghana with founder' },
  { src: eventUsbankKente, alt: 'US Bank meeting in Kente attire' },
  { src: eventUsbankDuo, alt: 'Partnership celebration at US Bank' },
  { src: eventUsbankPartners, alt: 'Business partners at US Bank' },
  { src: eventPinningCeremony, alt: 'Special pinning ceremony' },
  { src: eventPinningMoment, alt: 'Pinning ceremony moment' },
  { src: eventLtsMeeting, alt: 'LTS business meeting with Ghana delegates' },
  { src: eventForbesSummit, alt: 'ForbesBLK Summit networking' },
  // Batch 4
  { src: eventYellowSweater, alt: 'Casual networking event' },
  { src: eventLobbyGroup, alt: 'Lobby discussion with delegates' },
  { src: eventMissUniverseGroup, alt: 'Miss Universe Ghana group photo' },
  { src: eventForbesBackdrop, alt: 'ForbesBLK Summit photo opportunity' },
  { src: eventGhanaVillage, alt: 'Village visit in Ghana' },
  { src: eventDinnerDiasporaBlue, alt: 'Dinner with Diaspora gala' },
  { src: eventGroupFour, alt: 'Group of four at cultural event' },
  { src: eventKenteDress, alt: 'Elegant Kente dress at event' },
  { src: eventHighlifeLaunch, alt: 'Highlife music launch' },
  { src: eventTeamSeven, alt: 'Team photo with officials' },
  // Batch 5
  { src: eventAirportDance, alt: 'Traditional dance welcome at airport' },
  { src: eventAirportCrowd, alt: 'Airport reception with delegates' },
  { src: eventBlueSuitHandshake, alt: 'Formal greeting between leaders' },
  { src: eventAkwaabaLarge, alt: 'Large group at Akwaaba welcome sign' },
  { src: eventFistPump, alt: 'Fist pump celebration with partner' },
  { src: eventHolidayTree, alt: 'Holiday gathering with Christmas tree' },
  { src: eventAirportKenteDance, alt: 'Kente dancers welcoming at airport' },
  { src: eventBeardedSmile, alt: 'Smiling professional at event' },
  { src: eventWelcomeHug, alt: 'Warm welcome embrace at airport' },
  { src: eventOfficeDuo, alt: 'Office meeting with international partner' },
  // Batch 6
  { src: eventGtaHandshake, alt: 'Ghana Tourism Authority handshake' },
  { src: eventRestaurantDuo, alt: 'Restaurant meeting with partner' },
  { src: eventGalaTrio, alt: 'Gala event with entrepreneurs' },
  { src: eventNightFormal, alt: 'Formal night event' },
  { src: eventConferenceFour, alt: 'Conference with international guests' },
  { src: eventPalmTreeChat, alt: 'Outdoor conversation under palm trees' },
  { src: eventWhiteGallery, alt: 'White party at art gallery' },
  { src: eventLobbyElder, alt: 'Lobby meeting with community elder' },
  { src: eventStreetTrio, alt: 'Street conversation with partners' },
  { src: eventOutdoorCouple, alt: 'Outdoor couple portrait' },
  // Original gallery
  { src: gallery1, alt: 'Community meeting with leaders' },
  { src: gallery2, alt: 'Cultural exchange event' },
  { src: gallery3, alt: 'Award ceremony' },
  { src: gallery4, alt: 'Group photo at event' },
  { src: gallery5, alt: 'Formal handshake' },
  { src: gallery6, alt: 'Youth education program' },
  { src: gallery7, alt: 'Community outreach' },
];

const Gallery = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const openLightbox = (index: number) => {
    setSelectedIndex(index);
    setIsOpen(true);
  };

  const closeLightbox = () => {
    setIsOpen(false);
    setSelectedIndex(null);
  };

  const goToPrevious = () => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex - 1 + images.length) % images.length);
    }
  };

  const goToNext = () => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex + 1) % images.length);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') goToPrevious();
    if (e.key === 'ArrowRight') goToNext();
    if (e.key === 'Escape') closeLightbox();
  };

  return (
    <section id="gallery" className="py-16 bg-background">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-10">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mb-3">
            Our Community in Action
          </h2>
          <p className="font-montserrat text-muted-foreground mb-4">
            Click any image to view the full gallery slideshow
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-ghana-red via-ghana-gold to-ghana-green mx-auto" />
        </div>

        {/* Masonry-style Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {images.map((image, index) => (
            <div
              key={index}
              onClick={() => openLightbox(index)}
              className={`group relative overflow-hidden rounded-xl cursor-pointer transition-all duration-300 hover:shadow-2xl hover:scale-[1.02] ${
                index % 5 === 0 ? 'row-span-2 aspect-[3/4]' : 'aspect-square'
              }`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="font-montserrat text-xs text-white truncate">{image.alt}</p>
              </div>
              {/* Click indicator */}
              <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                </svg>
              </div>
            </div>
          ))}
        </div>

        {/* Instagram Link */}
        <div className="text-center mt-8">
          <a
            href="https://www.instagram.com/thebridgezone/?igsh=emN2NXBlNDN0c2Nm"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-montserrat text-sm text-muted-foreground hover:text-primary transition-colors duration-300"
          >
            <span>See more on Instagram</span>
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
          </a>
        </div>
      </div>

      {/* Lightbox Modal */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent 
          className="max-w-[95vw] max-h-[95vh] p-0 bg-black/95 border-none"
          onKeyDown={handleKeyDown}
        >
          {selectedIndex !== null && (
            <div className="relative flex items-center justify-center h-[90vh]">
              {/* Close Button */}
              <button
                onClick={closeLightbox}
                className="absolute top-4 right-4 z-50 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                aria-label="Close gallery"
              >
                <X className="w-6 h-6 text-white" />
              </button>

              {/* Previous Button */}
              <button
                onClick={goToPrevious}
                className="absolute left-4 z-50 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-8 h-8 text-white" />
              </button>

              {/* Image */}
              <div className="flex flex-col items-center max-w-full max-h-full px-16">
                <img
                  src={images[selectedIndex].src}
                  alt={images[selectedIndex].alt}
                  className="max-h-[80vh] max-w-full object-contain rounded-lg"
                />
                <p className="mt-4 font-montserrat text-white/80 text-center">
                  {images[selectedIndex].alt}
                </p>
                <p className="mt-2 font-montserrat text-white/50 text-sm">
                  {selectedIndex + 1} of {images.length}
                </p>
              </div>

              {/* Next Button */}
              <button
                onClick={goToNext}
                className="absolute right-4 z-50 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                aria-label="Next image"
              >
                <ChevronRight className="w-8 h-8 text-white" />
              </button>

              {/* Thumbnail Strip */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 overflow-x-auto max-w-[80vw] p-2 bg-black/50 rounded-lg">
                {images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedIndex(index)}
                    className={`flex-shrink-0 w-12 h-12 rounded overflow-hidden transition-all ${
                      index === selectedIndex ? 'ring-2 ring-primary scale-110' : 'opacity-50 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Gallery;
