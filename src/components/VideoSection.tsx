import { Play, ExternalLink } from 'lucide-react';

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
    title: 'Year of Return Experience in Ghana',
    description: 'Another great experience in Ghana courtesy of TheBridgeZone who took these travelers on an unforgettable journey.',
    thumbnailUrl: 'https://scontent.facc6-1.fna.fbcdn.net/v/t15.5256-10/69953916_508017389729127_2652408614700834816_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=df419e&_nc_ohc=GqgONqaP2bkQ7kNvgGTwQWM&_nc_zt=23&_nc_ht=scontent.facc6-1.fna',
    videoUrl: 'https://www.facebook.com/yearofreturn/videos/141430231180908/',
    source: 'Facebook',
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

        {/* Video Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videoArticles.map((video, index) => (
            <a
              key={video.id}
              href={video.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden rounded-xl bg-card border border-border opacity-0 animate-fade-in-up hover-lift"
              style={{ animationDelay: `${(index + 1) * 150}ms`, animationFillMode: 'forwards' }}
            >
              {/* Thumbnail */}
              <div className="aspect-video overflow-hidden relative bg-muted">
                <img
                  src={video.thumbnailUrl}
                  alt={video.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600&h=400&fit=crop';
                  }}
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
