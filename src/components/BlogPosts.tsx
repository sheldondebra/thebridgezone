import { Calendar, Clock, ExternalLink } from 'lucide-react';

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
    id: 1,
    title: 'TheBridgeZone Global Receives Honour at Black History Festival 2025',
    excerpt: 'Recognition for promoting Pan-African unity and connecting the diaspora through cultural heritage and education.',
    image: 'https://www.myjoyonline.com/wp-content/uploads/2025/01/Black-History-Festival-2025.jpg',
    date: '2025-02-15',
    readTime: '4 min read',
    category: 'Awards',
    externalLink: 'https://www.myjoyonline.com/bridgezone-global-receives-honour-at-black-history-festival-2025-for-promoting-pan-african-unity/',
  },
  {
    id: 2,
    title: 'All Roads Lead to Africa: Connecting Culture and Creativity',
    excerpt: 'Exploring how TheBridgeZone Global is fostering creative connections between Africa and its diaspora communities.',
    image: 'https://afro.com/wp-content/uploads/2024/08/All-Roads-Lead-to-Africa.jpg',
    date: '2024-08-20',
    readTime: '5 min read',
    category: 'Culture',
    externalLink: 'https://afro.com/all-roads-lead-to-africa-connects-culture-and-creativity-2/',
  },
  {
    id: 3,
    title: 'Cali Recognizes 11 Leaders at Gala "Cali Orgullosamente Afro"',
    excerpt: 'Prince Anthony Bart-Appiah among personalities honored for their leadership in promoting African heritage.',
    image: 'https://www.cali.gov.co/bienestar/imagenes/noticias/184125/gala-cali-orgullosamente-afro.jpg',
    date: '2024-12-10',
    readTime: '3 min read',
    category: 'Recognition',
    externalLink: 'https://www.cali.gov.co/bienestar/publicaciones/184125/11-personalidades-fueron-reconocidos-por-su-liderazgo-en-la-gala-cali-orgullosamente-afro/',
  },
  {
    id: 4,
    title: 'Ghanaian Prince Visits Cali to Strengthen Cooperation',
    excerpt: 'Prince Anthony Bart-Appiah arrives in Cali with the objective of building stronger ties between Ghana and Colombia.',
    image: 'https://caracol.com.co/resizer/v2/GHANAIAN-PRINCE.jpg',
    date: '2024-12-15',
    readTime: '4 min read',
    category: 'Diplomacy',
    externalLink: 'https://caracol.com.co/2024/12/15/principe-de-ghana-visita-cali-con-el-objetivo-de-concretar-cooperacion-entre-los-paises/?outputType=amp',
  },
  {
    id: 5,
    title: 'The Ghanaian Royal Bridging Africa and Its Diaspora',
    excerpt: 'How Prince Anthony Bart-Appiah is building cultural and economic bridges across continents through TheBridgeZone Global.',
    image: 'https://www.pulse.com.gh/img/incoming/prince-anthony-bart-appiah.jpg',
    date: '2025-06-01',
    readTime: '6 min read',
    category: 'Profile',
    externalLink: 'https://www.pulse.com.gh/story/prince-anthony-bart-appiah-the-ghanaian-royal-bridging-africa-and-its-diaspora-2025060118273311885',
  },
  {
    id: 6,
    title: 'A Prince from Another Continent Arrives in Cali',
    excerpt: 'El Tiempo reports on the arrival of Ghanaian royalty to strengthen cultural and economic ties with Colombia.',
    image: 'https://www.eltiempo.com/uploads/2024/12/principe-ghana-cali.jpg',
    date: '2024-12-16',
    readTime: '3 min read',
    category: 'International',
    externalLink: 'https://www.eltiempo.com/amp/colombia/cali/a-cali-llego-un-principe-proveniente-de-otro-continente-de-quien-se-trata-3409600',
  },
  {
    id: 7,
    title: "Let's Tell the African Story from Our Own Perspectives",
    excerpt: 'Tourism Minister emphasizes the importance of authentic African narratives in global discourse.',
    image: 'https://www.newsghana.com.gh/wp-content/uploads/2024/tourism-minister.jpg',
    date: '2024-09-15',
    readTime: '4 min read',
    category: 'Tourism',
    externalLink: 'https://www.newsghana.com.gh/lets-tell-the-african-story-from-our-own-perspectives-tourism-minister/',
  },
  {
    id: 8,
    title: 'BIDEC and Ghana Dance Association Engage GTA on Dance Tourism',
    excerpt: 'Strategic discussions on leveraging dance as a tourism driver for Ghana and the diaspora community.',
    image: 'https://www.myjoyonline.com/wp-content/uploads/2024/bidec-gta-dance.jpg',
    date: '2024-10-20',
    readTime: '5 min read',
    category: 'Partnership',
    externalLink: 'https://www.myjoyonline.com/bidec-and-ghana-dance-association-engages-ghana-tourism-authority-on-dance-tourism/',
  },
  {
    id: 9,
    title: 'TheBridgeZone Extends Help to the Tallest Man in Volta Region',
    excerpt: 'Joy News reports on how TheBridgeZone Global is making a difference in individual lives through humanitarian outreach.',
    image: 'https://www.myjoyonline.com/wp-content/uploads/2021/08/tallest-man-volta.jpg',
    date: '2021-08-01',
    readTime: '3 min read',
    category: 'Humanitarian',
    externalLink: 'https://www.myjoyonline.com/joy-news-gets-results-the-bridge-zone-extends-help-to-the-tallest-man-in-volta-region/',
  },
  {
    id: 10,
    title: 'TheBridgeZone Supports Tallest Man in Volta Region',
    excerpt: 'Ghana Business News covers the charitable support provided by TheBridgeZone to community members in need.',
    image: 'https://www.ghanabusinessnews.com/wp-content/uploads/2021/08/volta-support.jpg',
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
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&h=400&fit=crop';
                  }}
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
