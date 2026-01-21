import { Calendar, Clock, ExternalLink } from 'lucide-react';
import articleSdvoicePrince from '@/assets/article-sdvoice-prince.jpg';
import blogMyjoyHonour from '@/assets/blog-myjoy-honour.png';
import blogAfroRoads from '@/assets/blog-afro-roads.png';
import blogCaliGala from '@/assets/blog-cali-gala.png';
import blogCaracolPrince from '@/assets/blog-caracol-prince.png';
import blogPulseDiaspora from '@/assets/blog-pulse-diaspora.png';
import blogEltiempoPrince from '@/assets/blog-eltiempo-prince.png';
import blogMyjoyBidec from '@/assets/blog-myjoy-bidec.png';
import blogMyjoyTallest from '@/assets/blog-myjoy-tallest.png';
import blogGbnTallest from '@/assets/blog-gbn-tallest.png';

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  readTime: string;
  category: string;
  externalLink: string;
}

const blogPosts: BlogPost[] = [
  {
    id: 0,
    title: 'Ghanaian Royal Prince Anthony Bart-Appiah to Visit the United States for Strategic Dialogue',
    excerpt: 'The Ghanaian royal and cultural steward will travel to the U.S. this January 9-17 for high-level meetings focused on education, heritage, and global partnership.',
    image: articleSdvoicePrince,
    date: '2026-01-07',
    readTime: '4 min read',
    category: 'News',
    externalLink: 'https://sdvoice.info/ghanaian-royal-prince-anthony-bart-appiah-to-visit-the-united-states-in-january-for-strategic-dialogue-on-education-heritage-and-global-partnership/',
  },
  {
    id: 1,
    title: 'TheBridgeZone Global Receives Honour at Black History Festival 2025',
    excerpt: 'Recognition for promoting Pan-African unity and connecting the diaspora through cultural heritage and education.',
    image: blogMyjoyHonour,
    date: '2025-04-15',
    readTime: '4 min read',
    category: 'Awards',
    externalLink: 'https://www.myjoyonline.com/bridgezone-global-receives-honour-at-black-history-festival-2025-for-promoting-pan-african-unity/',
  },
  {
    id: 2,
    title: 'All Roads Lead to Africa: Connecting Culture and Creativity',
    excerpt: 'Exploring how TheBridgeZone Global is fostering creative connections between Africa and its diaspora communities.',
    image: blogAfroRoads,
    date: '2021-12-19',
    readTime: '5 min read',
    category: 'Culture',
    externalLink: 'https://afro.com/all-roads-lead-to-africa-connects-culture-and-creativity-2/',
  },
  {
    id: 3,
    title: "Cali Recognizes 11 Leaders at Gala 'Cali Orgullosamente Afro'",
    excerpt: 'Prince Anthony Bart-Appiah among personalities honored for their leadership in promoting African heritage.',
    image: blogCaliGala,
    date: '2024-12-16',
    readTime: '3 min read',
    category: 'Recognition',
    externalLink: 'https://www.cali.gov.co/bienestar/publicaciones/184125/11-personalidades-fueron-reconocidos-por-su-liderazgo-en-la-gala-cali-orgullosamente-afro/',
  },
  {
    id: 4,
    title: 'Ghanaian Prince Visits Cali to Strengthen Cooperation',
    excerpt: 'Prince Anthony Bart-Appiah arrives in Cali with the objective of building stronger ties between Ghana and Colombia.',
    image: blogCaracolPrince,
    date: '2024-12-15',
    readTime: '4 min read',
    category: 'Diplomacy',
    externalLink: 'https://caracol.com.co/2024/12/15/principe-de-ghana-visita-cali-con-el-objetivo-de-concretar-cooperacion-entre-los-paises/',
  },
  {
    id: 5,
    title: 'The Ghanaian Royal Bridging Africa and Its Diaspora',
    excerpt: 'How Prince Anthony Bart-Appiah is building cultural and economic bridges across continents through TheBridgeZone Global.',
    image: blogPulseDiaspora,
    date: '2024-03-30',
    readTime: '6 min read',
    category: 'Profile',
    externalLink: 'https://www.pulse.com.gh/story/prince-anthony-bart-appiah-the-ghanaian-royal-bridging-africa-and-its-diaspora-2025060118273311885',
  },
  {
    id: 6,
    title: 'A Prince from Another Continent Arrives in Cali',
    excerpt: 'El Tiempo reports on the arrival of Ghanaian royalty to strengthen cultural and economic ties with Colombia.',
    image: blogEltiempoPrince,
    date: '2024-12-16',
    readTime: '3 min read',
    category: 'International',
    externalLink: 'https://www.eltiempo.com/colombia/cali/a-cali-llego-un-principe-proveniente-de-otro-continente-de-quien-se-trata-3409600',
  },
  {
    id: 7,
    title: 'BIDEC and Ghana Dance Association Engage GTA on Dance Tourism',
    excerpt: 'Strategic discussions on leveraging dance as a tourism driver for Ghana and the diaspora community.',
    image: blogMyjoyBidec,
    date: '2025-04-25',
    readTime: '5 min read',
    category: 'Partnership',
    externalLink: 'https://www.myjoyonline.com/bidec-and-ghana-dance-association-engages-ghana-tourism-authority-on-dance-tourism/',
  },
  {
    id: 8,
    title: 'TheBridgeZone Extends Help to the Tallest Man in Volta Region',
    excerpt: 'Joy News reports on how TheBridgeZone Global is making a difference in individual lives through humanitarian outreach.',
    image: blogMyjoyTallest,
    date: '2021-08-02',
    readTime: '3 min read',
    category: 'Humanitarian',
    externalLink: 'https://www.myjoyonline.com/joy-news-gets-results-the-bridge-zone-extends-help-to-the-tallest-man-in-volta-region/',
  },
  {
    id: 9,
    title: 'TheBridgeZone Supports Tallest Man in Volta Region',
    excerpt: 'Ghana Business News covers the charitable support provided by TheBridgeZone to community members in need.',
    image: blogGbnTallest,
    date: '2021-08-02',
    readTime: '4 min read',
    category: 'Community',
    externalLink: 'https://www.ghanabusinessnews.com/2021/08/02/thebridgezone-supports-tallest-man-in-volta-region/',
  },
];

const BlogPosts = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="mb-12 opacity-0 animate-fade-in-up" style={{ animationDelay: '100ms', animationFillMode: 'forwards' }}>
          <span className="font-montserrat text-xs font-semibold text-primary uppercase tracking-widest">
            In The News
          </span>
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mt-2">
            News & Articles
          </h2>
          <p className="font-montserrat text-muted-foreground mt-2 max-w-lg">
            Read the latest news and articles about TheBridgeZone Global and our mission.
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.map((post, index) => (
            <a
              key={post.id}
              href={post.externalLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-card border border-border rounded-xl overflow-hidden hover-lift opacity-0 animate-fade-in-up"
              style={{ animationDelay: `${(index + 1) * 100}ms`, animationFillMode: 'forwards' }}
            >
              {/* Image */}
              <div className="aspect-[16/10] overflow-hidden relative">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3">
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-primary text-primary-foreground text-xs font-montserrat font-medium rounded-full">
                    {post.category}
                  </span>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-5">
                <h3 className="font-playfair text-lg font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2 mb-2">
                  {post.title}
                </h3>
                <p className="font-montserrat text-sm text-muted-foreground line-clamp-2 mb-4">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between text-muted-foreground">
                  <div className="flex items-center gap-3">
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
                  <ExternalLink className="w-4 h-4 text-primary" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogPosts;
