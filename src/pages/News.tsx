import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';
import NewsInsights from '@/components/NewsInsights';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const News = () => (
  <Layout>
    <PageHeader title="News & Insights" subtitle="Stay updated with the latest from TheBridgeZone Global." />
    <NewsInsights />
    <section className="py-16">
      <div className="container mx-auto px-4 text-center">
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="gold" size="lg" asChild><Link to="/news/events">Upcoming Events</Link></Button>
          <Button variant="outline" size="lg" asChild><Link to="/news/blog">Blog Posts</Link></Button>
        </div>
      </div>
    </section>
  </Layout>
);

export default News;
