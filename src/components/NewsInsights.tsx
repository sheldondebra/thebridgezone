import { ArrowRight, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';

const articles = [
  {
    id: 1,
    title: 'Bridging Generations: The Power of Cultural Exchange',
    excerpt: 'How our homecoming programs are creating lasting bonds between diaspora youth and their ancestral communities.',
    date: 'January 8, 2025',
    category: 'Culture',
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&h=400&fit=crop',
    link: 'https://share.google/AwiSNkhKWQ0inETfI',
  },
  {
    id: 2,
    title: 'Economic Empowerment: Success Stories from Ghana',
    excerpt: 'Meet the entrepreneurs building thriving businesses through our partnership programs.',
    date: 'January 3, 2025',
    category: 'Business',
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&h=400&fit=crop',
    link: 'https://share.google/B3UqRnoWQigu2nqAv',
  },
  {
    id: 3,
    title: 'Year of Return 2025: What to Expect',
    excerpt: 'A preview of the upcoming celebrations and how you can be part of this historic moment.',
    date: 'December 28, 2024',
    category: 'Events',
    image: 'https://images.unsplash.com/photo-1523365280197-f1783db9fe62?w=600&h=400&fit=crop',
    link: '#',
  },
];

const NewsInsights = () => {
  return (
    <section id="news" className="py-24 bg-secondary">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-montserrat text-sm uppercase tracking-[0.2em] text-primary mb-3">News & Insights</p>
            <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-secondary-foreground mb-4">
              Stories That Inspire
            </h2>
            <p className="font-montserrat text-secondary-foreground/70 text-lg max-w-xl">
              Discover the latest updates, success stories, and insights from our global community.
            </p>
          </div>
          <Button variant="heroOutline" size="lg" asChild className="self-start lg:self-auto">
            <a href="#" className="flex items-center gap-2">
              View All Articles
              <ArrowRight className="w-4 h-4" />
            </a>
          </Button>
        </div>

        {/* Articles Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Featured Article */}
          <div className="lg:col-span-2 lg:row-span-2">
            <a 
              href={articles[0].link}
              target="_blank"
              rel="noopener noreferrer"
              className="group block h-full bg-secondary-foreground/5 rounded-2xl overflow-hidden border border-secondary-foreground/10 hover:border-primary/50 transition-all duration-300"
            >
              <div className="relative h-64 lg:h-80 overflow-hidden">
                <img
                  src={articles[0].image}
                  alt={articles[0].title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent" />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-primary text-primary-foreground font-montserrat text-xs font-medium uppercase tracking-wider">
                  {articles[0].category}
                </span>
              </div>
              <div className="p-6 lg:p-8">
                <div className="flex items-center gap-2 text-sm text-secondary-foreground/60 mb-3">
                  <Calendar className="w-4 h-4" />
                  <span className="font-montserrat">{articles[0].date}</span>
                </div>
                <h3 className="font-playfair text-2xl lg:text-3xl font-bold text-secondary-foreground mb-3 group-hover:text-primary transition-colors">
                  {articles[0].title}
                </h3>
                <p className="font-montserrat text-secondary-foreground/70 leading-relaxed mb-4">
                  {articles[0].excerpt}
                </p>
                <span className="inline-flex items-center gap-2 font-montserrat text-sm font-medium text-primary group-hover:gap-3 transition-all">
                  Read Article <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </a>
          </div>

          {/* Side Articles */}
          {articles.slice(1).map((article) => (
            <a
              key={article.id}
              href={article.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-secondary-foreground/5 rounded-2xl overflow-hidden border border-secondary-foreground/10 hover:border-primary/50 transition-all duration-300"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-primary text-primary-foreground font-montserrat text-xs font-medium uppercase tracking-wider">
                  {article.category}
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 text-sm text-secondary-foreground/60 mb-2">
                  <Calendar className="w-3.5 h-3.5" />
                  <span className="font-montserrat text-xs">{article.date}</span>
                </div>
                <h3 className="font-playfair text-lg font-bold text-secondary-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                  {article.title}
                </h3>
                <p className="font-montserrat text-sm text-secondary-foreground/70 line-clamp-2">
                  {article.excerpt}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsInsights;
