import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';
import { Button } from '@/components/ui/button';
import { Heart, CreditCard, Repeat, Gift } from 'lucide-react';
import { Link } from 'react-router-dom';
import GeneralForm from '@/components/GeneralForm';

const donationTiers = [
  { amount: '$25', impact: 'School supplies for 5 students' },
  { amount: '$50', impact: 'Medical supplies for outreach' },
  { amount: '$100', impact: 'Clean water for a family' },
  { amount: '$500', impact: 'Fund a community project' },
];

const Donate = () => (
  <Layout>
    <PageHeader title="Donate" subtitle="Your generosity creates lasting change in communities." />
    <section className="py-20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="font-playfair text-3xl font-bold text-foreground mb-6">Make an Impact</h2>
            <p className="font-montserrat text-muted-foreground mb-8">Every donation supports education, healthcare, and community development programs across Ghana and the diaspora.</p>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {donationTiers.map((tier) => (
                <div key={tier.amount} className="bg-card border border-border rounded-xl p-4 text-center hover-lift">
                  <p className="font-playfair text-2xl font-bold text-primary">{tier.amount}</p>
                  <p className="font-montserrat text-xs text-muted-foreground">{tier.impact}</p>
                </div>
              ))}
            </div>
            <div className="flex gap-4 flex-wrap">
              <div className="flex items-center gap-2"><CreditCard className="w-5 h-5 text-primary" /><span className="font-montserrat text-sm">Secure Payment</span></div>
              <div className="flex items-center gap-2"><Repeat className="w-5 h-5 text-primary" /><span className="font-montserrat text-sm">Monthly Options</span></div>
              <div className="flex items-center gap-2"><Gift className="w-5 h-5 text-primary" /><span className="font-montserrat text-sm">Tax Deductible</span></div>
            </div>
          </div>
          <div className="bg-card border border-border rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center"><Heart className="w-6 h-6 text-white" /></div>
              <h2 className="font-playfair text-2xl font-bold text-foreground">Donation Inquiry</h2>
            </div>
            <GeneralForm defaultType="donate" />
          </div>
        </div>
      </div>
    </section>
  </Layout>
);

export default Donate;
