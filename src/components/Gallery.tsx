import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Dialog, DialogContent } from '@/components/ui/dialog';

// Event images - All unique photos
import eventDiasporaDinner from '@/assets/event-diaspora-dinner.jpg';
import eventGroupNetworking from '@/assets/event-group-networking.jpg';
import eventMusicaLaunch from '@/assets/event-musica-launch.jpg';
import eventTeamMeeting from '@/assets/event-team-meeting.jpg';
import eventTraditionalDance from '@/assets/event-traditional-dance.jpg';
import eventAkwaabaGroup from '@/assets/event-akwaaba-group.jpg';
import eventLeadersFist from '@/assets/event-leaders-fist.jpg';
import eventHolidayGroup from '@/assets/event-holiday-group.jpg';
import eventAirportWelcome from '@/assets/event-airport-welcome.jpg';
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
// Batch 7
import eventTourismCouple from '@/assets/event-tourism-couple.jpg';
import eventStairwayHandshake from '@/assets/event-stairway-handshake.jpg';
import eventNightGarden from '@/assets/event-night-garden.jpg';
import eventMissGhanaFlag from '@/assets/event-miss-ghana-flag.jpg';
import eventStreetFestival from '@/assets/event-street-festival.jpg';
import eventUsbankLady from '@/assets/event-usbank-lady.jpg';
import eventUsbankFriends from '@/assets/event-usbank-friends.jpg';
import eventOfficeGroupFive from '@/assets/event-office-group-five.jpg';
import eventOfficeGroupWide from '@/assets/event-office-group-wide.jpg';
// Batch 8
import eventKinSummit from '@/assets/event-kin-summit.jpg';
import eventBackstageTrio from '@/assets/event-backstage-trio.jpg';
import eventBackstageDuo from '@/assets/event-backstage-duo.jpg';
import eventHallwayPair from '@/assets/event-hallway-pair.jpg';
import eventForbesSign from '@/assets/event-forbes-sign.jpg';
// Batch 9
import eventEmbassyDuo from '@/assets/event-embassy-duo.jpg';
import eventEmbassyGroup from '@/assets/event-embassy-group.jpg';
import eventHotelLobby from '@/assets/event-hotel-lobby.jpg';
import eventAirportArrivals from '@/assets/event-airport-arrivals.jpg';
import eventRestaurantGroup from '@/assets/event-restaurant-group.jpg';
import eventAkwaabaNight from '@/assets/event-akwaaba-night.jpg';
import eventLibraryVisit from '@/assets/event-library-visit.jpg';
import eventTogaHandshake from '@/assets/event-toga-handshake.jpg';
import eventKenteCasual from '@/assets/event-kente-casual.jpg';
import eventKenteSelfie from '@/assets/event-kente-selfie.jpg';
// Batch 10
import eventHatDuo from '@/assets/event-hat-duo.jpg';
import eventAwardSelfie from '@/assets/event-award-selfie.jpg';
import eventBlueSuitPhone from '@/assets/event-blue-suit-phone.jpg';
import eventDenimKente from '@/assets/event-denim-kente.jpg';
import eventDenimShake from '@/assets/event-denim-shake.jpg';
import eventYearReturn from '@/assets/event-year-return.jpg';
import eventPanafest from '@/assets/event-panafest.jpg';
import eventDignitaries from '@/assets/event-dignitaries.jpg';
import eventChiefGreeting from '@/assets/event-chief-greeting.jpg';
import eventWhiteFormal from '@/assets/event-white-formal.jpg';
// Batch 11
import eventGalaDuo from '@/assets/event-gala-duo.jpg';
import eventGalaThree from '@/assets/event-gala-three.jpg';
import eventWakandaGroup from '@/assets/event-wakanda-group.jpg';
import eventKenteBlue from '@/assets/event-kente-blue.jpg';
import eventAirportDashiki from '@/assets/event-airport-dashiki.jpg';
import eventCommunityKids from '@/assets/event-community-kids.jpg';
// Batch 12
import eventUbuntuClass from '@/assets/event-ubuntu-class.jpg';
import eventFormalDinner from '@/assets/event-formal-dinner.jpg';
import eventCommunityOutreach from '@/assets/event-community-outreach.jpg';
import eventMayorHandshake from '@/assets/event-mayor-handshake.jpg';
import eventUrbanLeague from '@/assets/event-urban-league.jpg';
import eventDinnerGroup from '@/assets/event-dinner-group.jpg';
import eventConferenceDuo from '@/assets/event-conference-duo.jpg';
import eventConferenceChat from '@/assets/event-conference-chat.jpg';
import eventFoodService from '@/assets/event-food-service.jpg';
import eventRelaxGroup from '@/assets/event-relax-group.jpg';
// Batch 13
import eventLobbyTrio from '@/assets/event-lobby-trio.jpg';
import eventNightGala from '@/assets/event-night-gala.jpg';
import eventRadioInterview from '@/assets/event-radio-interview.jpg';
import eventPanamaChat from '@/assets/event-panama-chat.jpg';
import eventKenteHandshake from '@/assets/event-kente-handshake.jpg';
import eventClubDuo from '@/assets/event-club-duo.jpg';
import eventPanamaDancers from '@/assets/event-panama-dancers.jpg';
import eventBeyondReturnTeam from '@/assets/event-beyond-return-team.jpg';
import eventEmotionalMoment from '@/assets/event-emotional-moment.jpg';

type Category = 'all' | 'dinners' | 'ceremonies' | 'conferences' | 'cultural' | 'networking' | 'community';

interface GalleryImage {
  src: string;
  category: Category[];
}

const categories: { id: Category; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'dinners', label: 'Dinners & Galas' },
  { id: 'ceremonies', label: 'Ceremonies' },
  { id: 'conferences', label: 'Conferences' },
  { id: 'cultural', label: 'Cultural Events' },
  { id: 'networking', label: 'Networking' },
  { id: 'community', label: 'Community' },
];

const galleryImages: GalleryImage[] = [
  // Dinners & Galas
  { src: eventDiasporaDinner, category: ['dinners'] },
  { src: eventFormalDinner, category: ['dinners'] },
  { src: eventDinnerGroup, category: ['dinners'] },
  { src: eventDinnerDiasporaBlue, category: ['dinners'] },
  { src: eventGalaSelfie, category: ['dinners'] },
  { src: eventGalaHandshake, category: ['dinners'] },
  { src: eventGalaTrio, category: ['dinners'] },
  { src: eventGalaDuo, category: ['dinners'] },
  { src: eventGalaThree, category: ['dinners'] },
  { src: eventNightFormal, category: ['dinners'] },
  { src: eventNightGala, category: ['dinners'] },
  { src: eventWhiteParty, category: ['dinners', 'cultural'] },
  { src: eventNightGarden, category: ['dinners'] },
  { src: eventRestaurantMeeting, category: ['dinners', 'networking'] },
  { src: eventRestaurantDuo, category: ['dinners', 'networking'] },
  { src: eventRestaurantGroup, category: ['dinners'] },
  
  // Ceremonies
  { src: eventPinningCeremony, category: ['ceremonies'] },
  { src: eventPinningMoment, category: ['ceremonies'] },
  { src: eventTourismAwards, category: ['ceremonies'] },
  { src: eventAwardSelfie, category: ['ceremonies'] },
  { src: eventMissGhana, category: ['ceremonies', 'cultural'] },
  { src: eventMissGhanaFlag, category: ['ceremonies', 'cultural'] },
  { src: eventMissUniverseGroup, category: ['ceremonies'] },
  { src: eventChiefGreeting, category: ['ceremonies', 'cultural'] },
  { src: eventDignitaries, category: ['ceremonies'] },
  { src: eventTogaHandshake, category: ['ceremonies'] },
  { src: eventEmotionalMoment, category: ['ceremonies'] },
  
  // Conferences
  { src: eventConferenceVip, category: ['conferences'] },
  { src: eventConferenceFour, category: ['conferences'] },
  { src: eventConferenceDuo, category: ['conferences'] },
  { src: eventConferenceChat, category: ['conferences'] },
  { src: eventForbesSummit, category: ['conferences'] },
  { src: eventForbesBackdrop, category: ['conferences'] },
  { src: eventForbesSign, category: ['conferences'] },
  { src: eventKinSummit, category: ['conferences'] },
  { src: eventLtsMeeting, category: ['conferences', 'networking'] },
  { src: eventRadioInterview, category: ['conferences'] },
  { src: eventUrbanLeague, category: ['conferences'] },
  
  // Cultural Events
  { src: eventTraditionalDance, category: ['cultural'] },
  { src: eventAirportKenteDance, category: ['cultural'] },
  { src: eventAirportDance, category: ['cultural'] },
  { src: eventPanamaDancers, category: ['cultural'] },
  { src: eventPanafest, category: ['cultural'] },
  { src: eventYearReturn, category: ['cultural'] },
  { src: eventStreetFestival, category: ['cultural'] },
  { src: eventKenteDress, category: ['cultural'] },
  { src: eventKenteBlue, category: ['cultural'] },
  { src: eventKenteCasual, category: ['cultural'] },
  { src: eventKenteSelfie, category: ['cultural'] },
  { src: eventKenteHandshake, category: ['cultural', 'networking'] },
  { src: eventDenimKente, category: ['cultural'] },
  { src: eventWakandaGroup, category: ['cultural'] },
  { src: eventHighlifeLaunch, category: ['cultural'] },
  { src: eventMusicaLaunch, category: ['cultural'] },
  { src: eventClubDuo, category: ['cultural'] },
  { src: eventGhanaVillage, category: ['cultural', 'community'] },
  
  // Networking
  { src: eventGroupNetworking, category: ['networking'] },
  { src: eventTeamMeeting, category: ['networking'] },
  { src: eventOfficeMeeting, category: ['networking'] },
  { src: eventOfficeDuo, category: ['networking'] },
  { src: eventOfficeGroupFive, category: ['networking'] },
  { src: eventOfficeGroupWide, category: ['networking'] },
  { src: eventLobbyGreeting, category: ['networking'] },
  { src: eventLobbyGroup, category: ['networking'] },
  { src: eventLobbyElder, category: ['networking'] },
  { src: eventLobbyTrio, category: ['networking'] },
  { src: eventHotelLobby, category: ['networking'] },
  { src: eventHallwayPair, category: ['networking'] },
  { src: eventParkingChat, category: ['networking'] },
  { src: eventPalmTreeChat, category: ['networking'] },
  { src: eventStairwayHandshake, category: ['networking'] },
  { src: eventBlueSuitHandshake, category: ['networking'] },
  { src: eventGtaHandshake, category: ['networking'] },
  { src: eventMayorHandshake, category: ['networking'] },
  { src: eventDenimShake, category: ['networking'] },
  { src: eventSmileSuit, category: ['networking'] },
  { src: eventBeardedSmile, category: ['networking'] },
  { src: eventBlueSuitPhone, category: ['networking'] },
  { src: eventYellowSweater, category: ['networking'] },
  { src: eventGroupFour, category: ['networking'] },
  { src: eventTeamSeven, category: ['networking'] },
  { src: eventBackstageTrio, category: ['networking'] },
  { src: eventBackstageDuo, category: ['networking'] },
  { src: eventUsbankKente, category: ['networking'] },
  { src: eventUsbankDuo, category: ['networking'] },
  { src: eventUsbankPartners, category: ['networking'] },
  { src: eventUsbankLady, category: ['networking'] },
  { src: eventUsbankFriends, category: ['networking'] },
  { src: eventEmbassyDuo, category: ['networking'] },
  { src: eventEmbassyGroup, category: ['networking'] },
  { src: eventHatDuo, category: ['networking'] },
  { src: eventPanamaChat, category: ['networking'] },
  { src: eventStreetTrio, category: ['networking'] },
  { src: eventWhiteFormal, category: ['networking'] },
  { src: eventWhiteGallery, category: ['networking'] },
  
  // Community
  { src: eventAkwaabaGroup, category: ['community'] },
  { src: eventAkwaabaLarge, category: ['community'] },
  { src: eventAkwaabaNight, category: ['community'] },
  { src: eventLeadersFist, category: ['community'] },
  { src: eventFistPump, category: ['community'] },
  { src: eventHolidayGroup, category: ['community', 'cultural'] },
  { src: eventHolidayTree, category: ['community'] },
  { src: eventAirportWelcome, category: ['community'] },
  { src: eventAirportCrowd, category: ['community'] },
  { src: eventAirportArrivals, category: ['community'] },
  { src: eventAirportDashiki, category: ['community', 'cultural'] },
  { src: eventWelcomeHug, category: ['community'] },
  { src: eventCoupleOutdoor, category: ['community'] },
  { src: eventOutdoorCouple, category: ['community'] },
  { src: eventTourismCouple, category: ['community'] },
  { src: eventBeachPalms, category: ['community'] },
  { src: eventCommunityKids, category: ['community'] },
  { src: eventCommunityOutreach, category: ['community'] },
  { src: eventUbuntuClass, category: ['community'] },
  { src: eventLibraryVisit, category: ['community'] },
  { src: eventFoodService, category: ['community'] },
  { src: eventRelaxGroup, category: ['community'] },
  { src: eventBeyondReturnTeam, category: ['community'] },
];

const Gallery = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<Category>('all');

  const filteredImages = activeCategory === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category.includes(activeCategory));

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
      setSelectedIndex((selectedIndex - 1 + filteredImages.length) % filteredImages.length);
    }
  };

  const goToNext = () => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex + 1) % filteredImages.length);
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
        <div className="text-center mb-8">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mb-3">
            Our Community in Action
          </h2>
          <p className="font-montserrat text-muted-foreground mb-4">
            Click any image to view the full gallery slideshow
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-ghana-red via-ghana-gold to-ghana-green mx-auto" />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full font-montserrat text-sm font-medium transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-primary text-primary-foreground shadow-md'
                  : 'bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground'
              }`}
            >
              {cat.label}
              <span className="ml-2 text-xs opacity-75">
                ({cat.id === 'all' 
                  ? galleryImages.length 
                  : galleryImages.filter(img => img.category.includes(cat.id)).length})
              </span>
            </button>
          ))}
        </div>

        {/* Masonry-style Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {filteredImages.map((image, index) => (
            <div
              key={index}
              onClick={() => openLightbox(index)}
              className={`group relative overflow-hidden rounded-xl cursor-pointer transition-all duration-300 hover:shadow-2xl hover:scale-[1.02] ${
                index % 5 === 0 ? 'row-span-2 aspect-[3/4]' : 'aspect-square'
              }`}
            >
              <img
                src={image.src}
                alt="Bridge Zone Global community event"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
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
                  src={filteredImages[selectedIndex].src}
                  alt="Bridge Zone Global community event"
                  className="max-h-[80vh] max-w-full object-contain rounded-lg"
                />
                <p className="mt-4 font-montserrat text-white/50 text-sm">
                  {selectedIndex + 1} of {filteredImages.length}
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
                {filteredImages.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedIndex(index)}
                    className={`flex-shrink-0 w-12 h-12 rounded overflow-hidden transition-all ${
                      index === selectedIndex ? 'ring-2 ring-primary scale-110' : 'opacity-50 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={image.src}
                      alt=""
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
