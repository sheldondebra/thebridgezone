import { useState, useEffect, useRef } from 'react';
import { Calendar, Clock, ExternalLink, Play, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import articleNdgVisit from '@/assets/article-ndg-visit.jpg';
import articleMyjoyTourism from '@/assets/article-myjoy-tourism.jpg';
import articleGhanawebDiaspora from '@/assets/article-ghanaweb-diaspora.jpg';

interface Post {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  readTime: string;
  category: string;
  featured: boolean;
  externalLink: string;
  isVideo?: boolean;
}

const featuredPosts: Post[] = [
  {
    id: 1,
    title: 'Prince Anthony Bart-Appiah to Visit the United States for Strategic Dialogue',
    excerpt: 'The Ghanaian royal and cultural steward will travel to the U.S. for high-level meetings focused on education, heritage, and global partnership.',
    image: articleNdgVisit,
    date: '2026-01-07',
    readTime: '4 min read',
    category: 'News',
    featured: true,
    externalLink: 'https://northdallasgazette.com/2026/01/07/ghanaian-royal-prince-anthony-bart-appiah-to-visit-the-united-states-in-january-for-strategic-dialogue-on-education-heritage-and-global-partnership/',
    isVideo: false,
  },
  {
    id: 2,
    title: "How Ghana's Prince Anthony is Transforming Diaspora Tourism",
    excerpt: 'Ghanaian royal Prince Anthony Bart-Appiah is on a mission to elevate tourism by reconnecting souls and healing hearts through heritage.',
    image: articleMyjoyTourism,
    date: '2025-06-02',
    readTime: '5 min read',
    category: 'Tourism',
    featured: false,
    externalLink: 'https://www.myjoyonline.com/how-ghanas-prince-anthony-is-transforming-diaspora-tourism-in-africa/',
    isVideo: false,
  },
  {
    id: 3,
    title: "Reconnecting the Diaspora: Tourism Mission Gains Global Attention",
    excerpt: 'Through TheBridgeZone Global, Prince Anthony is reshaping how visitors experience Ghana with authentic cultural immersion.',
    image: articleGhanawebDiaspora,
    date: '2025-06-01',
    readTime: '4 min read',
    category: 'Heritage',
    featured: false,
    externalLink: 'https://www.ghanaweb.com/GhanaHomePage/entertainment/Reconnecting-the-Diaspora-Prince-Anthony-Bart-Appiah-s-tourism-mission-gains-global-attention-1986272',
    isVideo: false,
  },
];

const FeaturedPosts = () => {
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
          <div>
            <p className="font-inter text-xs font-semibold text-primary uppercase tracking-widest">
              Latest Stories
            </p>
            <h2 className="font-playfair text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mt-1 sm:mt-2">
              Featured Posts
            </h2>
            <p className="font-inter text-sm sm:text-base text-muted-foreground mt-1 sm:mt-2 max-w-lg leading-relaxed">
              Stay updated with the latest news about our mission to reconnect the African diaspora.
            </p>
          </div>
        </div>

        {/* Posts Grid */}
        <div className="grid lg:grid-cols-2 gap-4 sm:gap-8">
          {/* Featured Post */}
          <div
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
              transition: 'all 600ms ease-out',
              transitionDelay: '200ms',
            }}
          >
            {featuredPosts
            .filter((post) => post.featured)
            .map((post) => (
              <a
                key={post.id}
                href={post.externalLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden rounded-xl bg-card border border-border hover:shadow-lg transition-all duration-300 block"
              >
                <div className="aspect-[16/10] sm:aspect-[4/3] overflow-hidden relative">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 md:p-8">
                  <span className="inline-flex items-center gap-1 px-2 sm:px-3 py-0.5 sm:py-1 bg-primary text-primary-foreground text-[10px] sm:text-xs font-inter font-medium rounded mb-2 sm:mb-3">
                    {post.category}
                    <ExternalLink className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                  </span>
                  <h3 className="font-playfair text-lg sm:text-2xl md:text-3xl font-bold text-secondary-foreground mb-1 sm:mb-2 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="font-inter text-xs sm:text-sm text-secondary-foreground/80 mb-2 sm:mb-4 line-clamp-2 hidden sm:block">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center gap-4 text-secondary-foreground/60">
                    <span className="flex items-center gap-1 font-inter text-[10px] sm:text-xs">
                      <Calendar className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                      {new Date(post.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </span>
                    <span className="flex items-center gap-1 font-inter text-[10px] sm:text-xs hidden sm:flex">
                      <Clock className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                      {post.readTime}
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>

          {/* Secondary Posts */}
          <div 
            className="flex flex-col gap-3 sm:gap-6"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
              transition: 'all 600ms ease-out',
              transitionDelay: '400ms',
            }}
          >
            {featuredPosts
              .filter((post) => !post.featured)
              .map((post, index) => (
                <a
                  key={post.id}
                  href={post.externalLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex gap-3 sm:gap-4 bg-card border border-border rounded-lg overflow-hidden hover:shadow-md hover:border-primary/20 transition-all duration-300"
                >
                  <div className="w-24 sm:w-32 md:w-40 flex-shrink-0 overflow-hidden relative">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-col justify-center py-2 sm:py-4 pr-2 sm:pr-4">
                    <span className="inline-flex items-center gap-1 font-inter text-[9px] sm:text-[10px] font-semibold text-primary uppercase tracking-wider mb-0.5 sm:mb-1">
                      {post.category}
                      <ExternalLink className="w-2.5 h-2.5" />
                    </span>
                    <h4 className="font-playfair text-sm sm:text-base md:text-lg font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2 mb-1 sm:mb-2">
                      {post.title}
                    </h4>
                    <div className="flex items-center gap-2 sm:gap-3 text-muted-foreground">
                      <span className="flex items-center gap-1 font-inter text-[10px] sm:text-xs">
                        <Calendar className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                        {new Date(post.date).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                        })}
                      </span>
                      <span className="flex items-center gap-1 font-inter text-[10px] sm:text-xs hidden sm:flex">
                        <Clock className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                        {post.readTime}
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            
            {/* View More Link */}
            <Link
              to="/news/blog"
              className="group flex items-center justify-center gap-2 py-3 sm:py-4 bg-card border border-border rounded-lg hover:border-primary hover:shadow-sm transition-all duration-300"
            >
              <span className="font-inter text-xs sm:text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                View All Articles
              </span>
              <ArrowRight className="w-4 h-4 text-primary" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedPosts;
