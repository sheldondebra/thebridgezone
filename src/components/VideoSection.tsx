import { Play, ExternalLink } from 'lucide-react';
import videoThumb1 from '@/assets/video-thumb-1.jpg';
import videoThumb2 from '@/assets/video-thumb-2.jpg';
import videoThumb3 from '@/assets/video-thumb-3.jpg';
import videoThumbInstagram from '@/assets/video-thumb-instagram.jpg';

interface VideoItem {
  id: number;
  title: string;
  description: string;
  thumbnailUrl: string;
  videoUrl: string;
  source: string;
}

const videoArticles: VideoItem[] = [
  {
    id: 1,
    title: 'Diaspora Homecoming Experience',
    description: 'Experience the joy and celebration as the diaspora reconnects with their roots in Ghana.',
    thumbnailUrl: videoThumb1,
    videoUrl: '/videos/tbz-video-1.mp4',
    source: 'TBZ',
  },
  {
    id: 2,
    title: 'Village Heritage Tour',
    description: 'Explore the rich cultural heritage and historic villages of Ghana with TheBridgeZone.',
    thumbnailUrl: videoThumb2,
    videoUrl: '/videos/tbz-video-2.mp4',
    source: 'TBZ',
  },
  {
    id: 3,
    title: 'Cultural Reunion Ceremony',
    description: 'Witness the emotional reunions and traditional ceremonies that bring the diaspora home.',
    thumbnailUrl: videoThumb3,
    videoUrl: '/videos/tbz-video-3.mp4',
    source: 'TBZ',
  },
  {
    id: 4,
    title: 'Arrival at Kotoka International',
    description: 'The moment of arrival - touching down in Ghana and beginning the journey home.',
    thumbnailUrl: videoThumbInstagram,
    videoUrl: 'https://www.instagram.com/reel/DTN3v1yjWMr/?igsh=Mzk1OTlyM295Zzh2',
    source: 'Instagram',
  },
];

const VideoSection = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="mb-12 opacity-0 animate-fade-in-up" style={{ animationDelay: '100ms', animationFillMode: 'forwards' }}>
          <span className="font-montserrat text-xs font-semibold text-primary uppercase tracking-widest">
            Watch & Learn
          </span>
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mt-2">
            Featured Videos
          </h2>
          <p className="font-montserrat text-muted-foreground mt-2 max-w-lg">
            Experience our journey through captivating video content from across the diaspora.
          </p>
        </div>

        {/* Video Grid - 2x2 layout for balance */}
        <div className="grid md:grid-cols-2 gap-6">
          {videoArticles.map((video, index) => (
            <a
              key={video.id}
              href={video.videoUrl}
              target={video.source === 'Instagram' ? '_blank' : undefined}
              rel={video.source === 'Instagram' ? 'noopener noreferrer' : undefined}
              className="group relative overflow-hidden rounded-xl bg-card border border-border opacity-0 animate-fade-in-up hover-lift"
              style={{ animationDelay: `${(index + 1) * 150}ms`, animationFillMode: 'forwards' }}
            >
              {/* Thumbnail */}
              <div className="aspect-video overflow-hidden relative bg-muted">
                <img
                  src={video.thumbnailUrl}
                  alt={video.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                
                {/* Dark overlay */}
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors duration-300" />
                
                {/* Play button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    <div className="absolute inset-0 bg-primary/30 rounded-full animate-ping" style={{ animationDuration: '2s' }} />
                    <div className="relative w-14 h-14 bg-primary/90 rounded-full flex items-center justify-center shadow-xl group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                      <Play className="w-6 h-6 text-primary-foreground ml-1" fill="currentColor" />
                    </div>
                  </div>
                </div>
                
                {/* Video badge */}
                <div className="absolute top-3 left-3 bg-red-600 text-white px-2 py-1 rounded-sm text-xs font-montserrat font-bold uppercase tracking-wider flex items-center gap-1">
                  <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                  Video
                </div>
                
                {/* Source badge */}
                <div className="absolute top-3 right-3 bg-black/60 text-white px-2 py-1 rounded text-xs font-montserrat">
                  {video.source}
                </div>
              </div>
              
              {/* Content */}
              <div className="p-5">
                <h3 className="font-playfair text-lg font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2 mb-2">
                  {video.title}
                </h3>
                <p className="font-montserrat text-sm text-muted-foreground line-clamp-2 mb-3">
                  {video.description}
                </p>
                <div className="flex items-center gap-1 text-primary font-montserrat text-sm font-medium">
                  Watch Video
                  <ExternalLink className="w-3.5 h-3.5" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
