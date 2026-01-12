import Layout from '@/components/Layout';
import Hero from '@/components/Hero';
import ImpactStats from '@/components/ImpactStats';
import Services from '@/components/Services';
import FeaturedPosts from '@/components/FeaturedPosts';
import Testimonials from '@/components/Testimonials';
import CTA from '@/components/CTA';

const Index = () => {
  return (
    <Layout>
      <Hero />
      <ImpactStats />
      <Services />
      <FeaturedPosts />
      <Testimonials />
      <CTA />
    </Layout>
  );
};

export default Index;
