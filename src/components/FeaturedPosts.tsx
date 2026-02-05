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
  return (
    <section className="py-20 bg-muted">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <div>
            <p className="font-inter text-xs font-semibold text-primary uppercase tracking-widest">
              Latest Stories
            </p>
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mt-2">
              Featured Posts
            </h2>
            <p className="font-inter text-muted-foreground mt-2 max-w-lg">
              Stay updated with the latest news about our mission to reconnect the African diaspora.
            </p>
          </div>
        </div>

        {/* Posts Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Featured Post */}
          {featuredPosts
            .filter((post) => post.featured)
            .map((post) => (
              <a
                key={post.id}
                href={post.externalLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden rounded bg-card border border-border hover:shadow-sm transition-shadow duration-200"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-102"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-primary text-primary-foreground text-xs font-inter font-medium rounded mb-3">
                    {post.category}
                    <ExternalLink className="w-3 h-3" />
                  </span>
                  <h3 className="font-playfair text-2xl md:text-3xl font-bold text-secondary-foreground mb-2">
                    {post.title}
                  </h3>
                  <p className="font-inter text-sm text-secondary-foreground/80 mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center gap-4 text-secondary-foreground/60">
                    <span className="flex items-center gap-1 font-inter text-xs">
                      <Calendar className="w-3 h-3" />
                      {new Date(post.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </span>
                    <span className="flex items-center gap-1 font-inter text-xs">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </span>
                  </div>
                </div>
              </a>
            ))}

          {/* Secondary Posts */}
          <div className="flex flex-col gap-6">
            {featuredPosts
              .filter((post) => !post.featured)
              .map((post) => (
                <a
                  key={post.id}
                  href={post.externalLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex gap-4 bg-card border border-border rounded overflow-hidden hover:shadow-sm transition-shadow duration-200"
                >
                  <div className="w-32 md:w-40 flex-shrink-0 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col justify-center py-4 pr-4">
                    <span className="inline-flex items-center gap-1 font-inter text-[10px] font-semibold text-primary uppercase tracking-wider mb-1">
                      {post.category}
                      <ExternalLink className="w-2.5 h-2.5" />
                    </span>
                    <h4 className="font-playfair text-base md:text-lg font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2 mb-2">
                      {post.title}
                    </h4>
                    <div className="flex items-center gap-3 text-muted-foreground">
                      <span className="flex items-center gap-1 font-inter text-xs">
                        <Calendar className="w-3 h-3" />
                        {new Date(post.date).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                        })}
                      </span>
                      <span className="flex items-center gap-1 font-inter text-xs">
                        <Clock className="w-3 h-3" />
                        {post.readTime}
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            
            {/* View More Link */}
            <Link
              to="/news/blog"
              className="group flex items-center justify-center gap-2 py-4 bg-card border border-border rounded hover:border-primary transition-colors duration-200"
            >
              <span className="font-inter text-sm font-medium text-foreground group-hover:text-primary transition-colors">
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
