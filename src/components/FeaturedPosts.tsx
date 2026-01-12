import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import ghanaVillage from '@/assets/ghana-village.png';
import communityMeeting from '@/assets/community-meeting.png';
import gallery1 from '@/assets/gallery-1.png';

const featuredPosts = [
  {
    id: 1,
    title: 'Year of Return: Reconnecting the African Diaspora',
    excerpt: 'Discover how our heritage tours are helping diaspora communities reconnect with their roots in Ghana.',
    image: ghanaVillage,
    date: '2024-01-15',
    readTime: '5 min read',
    category: 'Heritage',
    featured: true,
  },
  {
    id: 2,
    title: 'Building Bridges Between Ghana and Panama',
    excerpt: 'The historic Ghana-Panama Parliamentary Friendship Agreement marks a new era of cooperation.',
    image: communityMeeting,
    date: '2024-01-10',
    readTime: '4 min read',
    category: 'Partnerships',
    featured: false,
  },
  {
    id: 3,
    title: 'Empowering Youth Through Education',
    excerpt: 'Our creative education programs are transforming lives in communities across Ghana.',
    image: gallery1,
    date: '2024-01-05',
    readTime: '3 min read',
    category: 'Education',
    featured: false,
  },
];

const FeaturedPosts = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <span className="font-montserrat text-xs font-semibold text-primary uppercase tracking-widest">
              Latest Stories
            </span>
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mt-2">
              Featured Posts
            </h2>
          </div>
          <Link to="/news/blog">
            <Button variant="outline" className="group">
              View All Posts
              <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>

        {/* Posts Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Featured Post */}
          {featuredPosts
            .filter((post) => post.featured)
            .map((post) => (
              <Link
                key={post.id}
                to="/news/blog"
                className="group relative overflow-hidden rounded-2xl bg-card border border-border hover-lift"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-xs font-montserrat font-medium rounded-full mb-3 animate-float">
                    {post.category}
                  </span>
                  <h3 className="font-playfair text-2xl md:text-3xl font-bold text-secondary-foreground mb-2 group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="font-montserrat text-sm text-secondary-foreground/80 mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center gap-4 text-secondary-foreground/60">
                    <span className="flex items-center gap-1 font-montserrat text-xs">
                      <Calendar className="w-3 h-3" />
                      {new Date(post.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </span>
                    <span className="flex items-center gap-1 font-montserrat text-xs">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </span>
                  </div>
                </div>
              </Link>
            ))}

          {/* Secondary Posts */}
          <div className="flex flex-col gap-6">
            {featuredPosts
              .filter((post) => !post.featured)
              .map((post, index) => (
                <Link
                  key={post.id}
                  to="/news/blog"
                  className="group flex gap-4 bg-card border border-border rounded-xl overflow-hidden hover-lift opacity-0 animate-fade-in-up"
                  style={{ animationDelay: `${(index + 1) * 100}ms`, animationFillMode: 'forwards' }}
                >
                  <div className="w-32 md:w-40 flex-shrink-0 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-col justify-center py-4 pr-4">
                    <span className="font-montserrat text-[10px] font-semibold text-primary uppercase tracking-wider mb-1">
                      {post.category}
                    </span>
                    <h4 className="font-playfair text-base md:text-lg font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2 mb-2">
                      {post.title}
                    </h4>
                    <div className="flex items-center gap-3 text-muted-foreground">
                      <span className="flex items-center gap-1 font-montserrat text-xs">
                        <Calendar className="w-3 h-3" />
                        {new Date(post.date).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                        })}
                      </span>
                      <span className="flex items-center gap-1 font-montserrat text-xs">
                        <Clock className="w-3 h-3" />
                        {post.readTime}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedPosts;
