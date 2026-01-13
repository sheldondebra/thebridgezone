import { ArrowRight, Calendar, ExternalLink, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import articleNdgVisit from '@/assets/article-ndg-visit.jpg';
import articleMyjoyTourism from '@/assets/article-myjoy-tourism.jpg';
import articleGhanawebDiaspora from '@/assets/article-ghanaweb-diaspora.jpg';
import articlePulseDiaspora from '@/assets/article-pulse-diaspora.jpg';

interface Article {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  image: string;
  link: string;
  isVideo?: boolean;
}

const articles: Article[] = [
  {
    id: 1,
    title: 'Prince Anthony Bart-Appiah to Visit the United States for Strategic Dialogue on Education, Heritage, and Global Partnership',
    excerpt: 'The Ghanaian royal and cultural steward will travel to the U.S. this January 9-17 for high-level meetings and public engagements focused on Africa\'s role in shaping a shared global future.',
    date: 'January 7, 2026',
    category: 'News',
    image: articleNdgVisit,
    link: 'https://northdallasgazette.com/2026/01/07/ghanaian-royal-prince-anthony-bart-appiah-to-visit-the-united-states-in-january-for-strategic-dialogue-on-education-heritage-and-global-partnership/',
    isVideo: false,
  },
  {
    id: 2,
    title: "How Ghana's Prince Anthony is Transforming Diaspora Tourism in Africa",
    excerpt: 'Ghanaian royal Prince Anthony Bart-Appiah is on a mission to elevate tourism—believing it should heal hearts and reconnect souls through TheBridgeZone Global.',
    date: 'June 2, 2025',
    category: 'Tourism',
    image: articleMyjoyTourism,
    link: 'https://www.myjoyonline.com/how-ghanas-prince-anthony-is-transforming-diaspora-tourism-in-africa/',
    isVideo: false,
  },
  {
    id: 3,
    title: "Reconnecting the Diaspora: Prince Anthony Bart-Appiah's Tourism Mission Gains Global Attention",
    excerpt: 'Tourism should go beyond sightseeing—it\'s a tool to reconnect Africa with its global diaspora and facilitate emotional healing through shared heritage.',
    date: 'June 1, 2025',
    category: 'Heritage',
    image: articleGhanawebDiaspora,
    link: 'https://www.ghanaweb.com/GhanaHomePage/entertainment/Reconnecting-the-Diaspora-Prince-Anthony-Bart-Appiah-s-tourism-mission-gains-global-attention-1986272',
    isVideo: false,
  },
  {
    id: 4,
    title: "The Ghanaian Royal Bridging Africa and Its Diaspora",
    excerpt: 'Prince Anthony Bart-Appiah is quietly becoming one of the most influential cultural diplomats—building powerful bridges through storytelling, partnerships, and policy diplomacy.',
    date: 'March 30, 2024',
    category: 'Culture',
    image: articlePulseDiaspora,
    link: 'https://www.pulse.com.gh/story/prince-anthony-bart-appiah-the-ghanaian-royal-bridging-africa-and-its-diaspora-2025060118273311885',
    isVideo: false,
  },
];

const VideoIndicator = ({ size = 'large' }: { size?: 'large' | 'small' }) => (
  <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors duration-300">
    <div className="relative">
      <div className="absolute inset-0 bg-primary/30 rounded-full animate-ping" style={{ animationDuration: '2s' }} />
      <div className={`relative ${size === 'large' ? 'w-16 h-16' : 'w-12 h-12'} bg-primary/90 rounded-full flex items-center justify-center shadow-xl group-hover:bg-primary group-hover:scale-110 transition-all duration-300`}>
        <Play className={`${size === 'large' ? 'w-6 h-6' : 'w-4 h-4'} text-primary-foreground ml-0.5`} fill="currentColor" />
      </div>
    </div>
    <div className="absolute top-3 left-3 bg-red-600 text-white px-2 py-1 rounded-sm text-xs font-montserrat font-bold uppercase tracking-wider flex items-center gap-1">
      <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
      Video
    </div>
  </div>
);

const NewsInsights = () => {
  return (
    <section id="news" className="py-24 bg-secondary">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-montserrat text-sm uppercase tracking-[0.2em] text-primary mb-3 animate-float">
              News & Insights
            </p>
            <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-secondary-foreground mb-4">
              Stories That Inspire
            </h2>
            <p className="font-montserrat text-secondary-foreground/70 text-lg max-w-xl">
              Read the latest press coverage and updates about our mission to reconnect the African diaspora with their heritage.
            </p>
          </div>
          <Button variant="heroOutline" size="lg" asChild className="self-start lg:self-auto">
            <Link to="/news" className="flex items-center gap-2">
              View All Articles
              <ArrowRight className="w-4 h-4" />
            </Link>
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
              className="group block h-full bg-secondary-foreground/5 rounded-2xl overflow-hidden border border-secondary-foreground/10 hover:border-primary/50 transition-all duration-300 hover-lift"
            >
              <div className="relative h-64 lg:h-80 overflow-hidden">
                <img
                  src={articles[0].image}
                  alt={articles[0].title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {articles[0].isVideo && <VideoIndicator size="large" />}
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent" />
                <span className="absolute top-4 left-4 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary text-primary-foreground font-montserrat text-xs font-medium uppercase tracking-wider animate-pulse-glow">
                  {articles[0].category}
                  {articles[0].isVideo ? <Play className="w-3 h-3" /> : <ExternalLink className="w-3 h-3" />}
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
                  {articles[0].isVideo ? 'Watch Video' : 'Read Article'} <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </a>
          </div>

          {/* Side Articles */}
          {articles.slice(1).map((article, index) => (
            <a
              key={article.id}
              href={article.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-secondary-foreground/5 rounded-2xl overflow-hidden border border-secondary-foreground/10 hover:border-primary/50 transition-all duration-300 hover-lift opacity-0 animate-fade-in-up"
              style={{ animationDelay: `${(index + 1) * 150}ms`, animationFillMode: 'forwards' }}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {article.isVideo && <VideoIndicator size="small" />}
                <span className="absolute top-4 left-4 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary text-primary-foreground font-montserrat text-xs font-medium uppercase tracking-wider">
                  {article.category}
                  {article.isVideo ? <Play className="w-3 h-3" /> : <ExternalLink className="w-3 h-3" />}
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
