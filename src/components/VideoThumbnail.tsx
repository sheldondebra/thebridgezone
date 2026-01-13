import { Play } from 'lucide-react';

interface VideoThumbnailProps {
  thumbnailUrl: string;
  videoUrl: string;
  title: string;
  duration?: string;
  className?: string;
}

const VideoThumbnail = ({ thumbnailUrl, videoUrl, title, duration, className = '' }: VideoThumbnailProps) => {
  return (
    <a
      href={videoUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative block overflow-hidden rounded-xl ${className}`}
    >
      {/* Thumbnail Image */}
      <img
        src={thumbnailUrl}
        alt={title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors duration-300" />
      
      {/* Play button */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative">
          {/* Pulsing ring */}
          <div className="absolute inset-0 bg-primary/30 rounded-full animate-ping" style={{ animationDuration: '2s' }} />
          {/* Main button */}
          <div className="relative w-16 h-16 md:w-20 md:h-20 bg-primary/90 rounded-full flex items-center justify-center shadow-xl group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
            <Play className="w-6 h-6 md:w-8 md:h-8 text-primary-foreground ml-1" fill="currentColor" />
          </div>
        </div>
      </div>
      
      {/* Duration badge */}
      {duration && (
        <div className="absolute bottom-3 right-3 bg-black/80 text-white px-2 py-1 rounded text-xs font-montserrat font-medium">
          {duration}
        </div>
      )}
      
      {/* Video indicator */}
      <div className="absolute top-3 left-3 bg-red-600 text-white px-2 py-1 rounded-sm text-xs font-montserrat font-bold uppercase tracking-wider flex items-center gap-1">
        <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
        Video
      </div>
      
      {/* Hover effect - gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </a>
  );
};

export default VideoThumbnail;
