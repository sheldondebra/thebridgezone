import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';
import Events from '@/components/Events';

const UpcomingEvents = () => (
  <Layout>
    <PageHeader title="Upcoming Events" subtitle="Join us at our upcoming programs and gatherings." />
    <Events />
  </Layout>
);

export default UpcomingEvents;
