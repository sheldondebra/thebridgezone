import { useState, useEffect, useRef } from 'react';
import { Play } from 'lucide-react';
import VideoModal from './VideoModal';
import videoThumbInstagram from '@/assets/video-thumb-instagram.jpg';

interface VideoItem {
  id: number;
  title: string;
  description: string;
  videoUrl: string;
  source: 'local' | 'instagram';
  thumbnailUrl?: string;
}

const videoArticles: VideoItem[] = [
  {
    id: 1,
    title: 'Diaspora Homecoming Celebration',
    description: 'Experience the joy and celebration as the diaspora reconnects with their roots in Ghana.',
    videoUrl: '/videos/tbz-video-1.mp4',
    source: 'local',
  },
  {
    id: 2,
    title: 'NeNe Leakes in Ghana',
    description: 'From global screens to the Motherland. NeNe Leakes experiences Ghana beyond the spotlight—culture, history, spirit, and connection.',
    videoUrl: '/videos/tbz-video-2.mp4',
    source: 'local',
  },
  {
    id: 3,
    title: 'Cultural Heritage Tour',
    description: 'Explore the rich cultural heritage and historic villages of Ghana with TheBridgeZone.',
    videoUrl: '/videos/tbz-video-3.mp4',
    source: 'local',
  },
  {
    id: 4,
    title: 'Kotoka Airport Arrival',
    description: 'The moment of arrival - touching down in Ghana and beginning the journey home.',
    videoUrl: 'https://www.instagram.com/reel/DTN3v1yjWMr/?igsh=Mzk1OTlyM295Zzh2',
    source: 'instagram',
    thumbnailUrl: videoThumbInstagram,
  },
  {
    id: 5,
    title: 'Community Gathering',
    description: 'Join the community as we come together to celebrate our shared heritage and future.',
    videoUrl: '/videos/tbz-video-7.mp4',
    source: 'local',
  },
  {
    id: 6,
    title: 'Assin Manso Slave Market',
    description: 'At this sacred ground, footsteps once marked the final stop before the long road into bondage. Assin Manso is not just a place—it is a witness. Here, names were stripped, families were broken, and humanity was tested. Today, we return not as captives, but as descendants—remembering, honoring, and reclaiming our story.',
    videoUrl: '/videos/tbz-video-8.mp4',
    source: 'local',
  },
  {
    id: 7,
    title: 'Reunion Ceremony',
    description: 'Witness the emotional reunions and traditional ceremonies that bring the diaspora home.',
    videoUrl: '/videos/tbz-video-9.mov',
    source: 'local',
  },
  {
    id: 8,
    title: 'Cultural Exchange',
    description: 'Experience the beautiful cultural exchange between the diaspora and local communities.',
    videoUrl: '/videos/tbz-video-10.mp4',
    source: 'local',
  },
];

const VideoSection = () => {
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleVideoClick = (video: VideoItem, e: React.MouseEvent) => {
    if (video.source === 'instagram') {
      return;
    }
    e.preventDefault();
    setSelectedVideo(video);
  };

  return (
    <section ref={sectionRef} className="py-10 sm:py-20 bg-muted">
      <div className="container mx-auto px-3 sm:px-4 lg:px-8">
        {/* Header */}
        <div 
          className="mb-6 sm:mb-12 transition-all duration-700"
          style={{ 
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(20px)'
          }}
        >
          <p className="font-inter text-xs font-semibold text-primary uppercase tracking-widest">
            Watch & Learn
          </p>
          <h2 className="font-playfair text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mt-1 sm:mt-2">
            Featured Videos
          </h2>
          <p className="font-inter text-sm sm:text-base text-muted-foreground mt-1 sm:mt-2 max-w-lg leading-relaxed">
            Experience our journey through captivating video content from across the diaspora.
          </p>
        </div>

        {/* Video Grid - Responsive layout */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {videoArticles.map((video, index) => (
            <a
              key={video.id}
              href={video.source === 'instagram' ? video.videoUrl : '#'}
              target={video.source === 'instagram' ? '_blank' : undefined}
              rel={video.source === 'instagram' ? 'noopener noreferrer' : undefined}
              onClick={(e) => handleVideoClick(video, e)}
              className="group relative overflow-hidden rounded-xl bg-card border border-border hover:shadow-lg hover:border-primary/30 transition-all duration-300 cursor-pointer"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                transition: 'opacity 500ms ease-out, transform 500ms ease-out, box-shadow 300ms ease-out, border-color 300ms ease-out',
                transitionDelay: `${(index % 4) * 100 + 200}ms`,
              }}
            >
              <div className="aspect-video overflow-hidden relative bg-muted rounded-t-lg sm:rounded-t-xl">
                {video.source === 'instagram' && video.thumbnailUrl ? (
                  <img
                    src={video.thumbnailUrl}
                    alt={video.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                ) : (
                  <video
                    src={video.videoUrl}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    muted
                    playsInline
                    preload="metadata"
                    onLoadedMetadata={(e) => {
                      const videoEl = e.currentTarget;
                      videoEl.currentTime = 1;
                    }}
                  />
                )}
                
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors duration-300" />
                
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-8 h-8 sm:w-12 sm:h-12 bg-primary rounded-full flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110">
                    <Play className="w-3 h-3 sm:w-5 sm:h-5 text-primary-foreground ml-0.5" fill="currentColor" />
                  </div>
                </div>
                
                <div className="absolute top-1 right-1 sm:top-2 sm:right-2 bg-black/60 text-white px-1.5 sm:px-2 py-0.5 rounded text-[8px] sm:text-[10px] font-inter">
                  {video.source === 'instagram' ? 'Instagram' : 'TBZ'}
                </div>
              </div>
              
              <div className="p-2 sm:p-4">
                <h3 className="font-playfair text-xs sm:text-sm font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2 mb-0.5 sm:mb-1">
                  {video.title}
                </h3>
                <p className="font-inter text-[10px] sm:text-xs text-muted-foreground line-clamp-2 mb-1 sm:mb-2 hidden sm:block">
                  {video.description}
                </p>
                <p className="text-primary font-inter text-[10px] sm:text-xs font-medium">
                  Watch Video
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>

      {selectedVideo && (
        <VideoModal
          isOpen={!!selectedVideo}
          onClose={() => setSelectedVideo(null)}
          videoUrl={selectedVideo.videoUrl}
          title={selectedVideo.title}
        />
      )}
    </section>
  );
};

export default VideoSection;
