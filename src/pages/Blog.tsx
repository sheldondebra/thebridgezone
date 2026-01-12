import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';
import FeaturedPosts from '@/components/FeaturedPosts';

const Blog = () => (
  <Layout>
    <PageHeader title="Blog" subtitle="Stories, insights, and updates from our community." />
    <FeaturedPosts />
  </Layout>
);

export default Blog;
