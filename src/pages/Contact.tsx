import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';
import GeneralForm from '@/components/GeneralForm';
import { Mail, Phone, MapPin, Instagram } from 'lucide-react';

const Contact = () => (
  <Layout>
    <PageHeader title="Contact Us" subtitle="We'd love to hear from you." />
    <section className="py-20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="font-playfair text-2xl font-bold text-foreground mb-6">Get in Touch</h2>
            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center"><MapPin className="w-5 h-5 text-primary" /></div>
                <div><p className="font-montserrat font-medium text-foreground">Address</p><p className="font-montserrat text-sm text-muted-foreground">Ampomah House 1220, Olusegun Obasanjo Way, Accra, Ghana</p></div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center"><Mail className="w-5 h-5 text-primary" /></div>
                <div><p className="font-montserrat font-medium text-foreground">Email</p><a href="mailto:info@bridgezoneglobal.org" className="font-montserrat text-sm text-primary hover:underline">info@bridgezoneglobal.org</a></div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center"><Phone className="w-5 h-5 text-primary" /></div>
                <div>
                  <p className="font-montserrat font-medium text-foreground">Phone</p>
                  <div className="space-y-1">
                    <div>
                      <span className="font-montserrat text-xs text-muted-foreground">US Numbers:</span>
                      <a href="tel:+14437690162" className="font-montserrat text-sm text-primary hover:underline block">+1 443 769 0162</a>
                      <a href="tel:+12159808982" className="font-montserrat text-sm text-primary hover:underline block">+1 215 980 8982</a>
                    </div>
                    <div>
                      <span className="font-montserrat text-xs text-muted-foreground">Local Ghana:</span>
                      <a href="tel:+233550864556" className="font-montserrat text-sm text-primary hover:underline block">+233 55 086 4556</a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center"><Instagram className="w-5 h-5 text-primary" /></div>
                <div><p className="font-montserrat font-medium text-foreground">Instagram</p><a href="https://www.instagram.com/thebridgezone" target="_blank" rel="noopener noreferrer" className="font-montserrat text-sm text-primary hover:underline">@thebridgezone</a></div>
              </div>
            </div>
          </div>
          <div className="bg-card border border-border rounded-2xl p-8">
            <h2 className="font-playfair text-2xl font-bold text-foreground mb-6">Send a Message</h2>
            <GeneralForm />
          </div>
        </div>
      </div>
    </section>
  </Layout>
);

export default Contact;
