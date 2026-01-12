import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';
import Gallery from '@/components/Gallery';

const GalleryPage = () => (
  <Layout>
    <PageHeader title="Gallery" subtitle="Moments from our community events and programs." />
    <Gallery />
  </Layout>
);

export default GalleryPage;
