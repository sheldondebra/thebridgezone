import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';
import FeaturedPosts from '@/components/FeaturedPosts';
import BlogPosts from '@/components/BlogPosts';

const Blog = () => (
  <Layout>
    <PageHeader title="Blog" subtitle="Stories, insights, and updates from our community." />
    <FeaturedPosts />
    <BlogPosts />
  </Layout>
);

export default Blog;
