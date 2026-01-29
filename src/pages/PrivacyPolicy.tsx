import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';

const PrivacyPolicy = () => {
  return (
    <Layout>
      <PageHeader
        title="Privacy Policy"
        subtitle="How TheBridgeZone Global protects your information"
      />
      
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <div className="prose prose-lg max-w-none font-montserrat text-foreground/80">
            <p className="text-sm text-muted-foreground mb-8">
              Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </p>

            <h2 className="font-playfair text-2xl font-bold text-foreground mt-8 mb-4">1. Introduction</h2>
            <p>
              TheBridgeZone Global ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or interact with our services.
            </p>

            <h2 className="font-playfair text-2xl font-bold text-foreground mt-8 mb-4">2. Information We Collect</h2>
            <h3 className="font-playfair text-xl font-semibold text-foreground mt-6 mb-3">Personal Information</h3>
            <p>We may collect personal information that you voluntarily provide to us, including:</p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>Name and contact information (email address, phone number)</li>
              <li>Mailing address</li>
              <li>Information provided through contact forms or inquiries</li>
              <li>Newsletter subscription preferences</li>
              <li>Donation and payment information (processed securely through third-party providers)</li>
            </ul>

            <h3 className="font-playfair text-xl font-semibold text-foreground mt-6 mb-3">Automatically Collected Information</h3>
            <p>When you visit our website, we may automatically collect:</p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>Device and browser information</li>
              <li>IP address and location data</li>
              <li>Pages visited and time spent on our site</li>
              <li>Referring website addresses</li>
            </ul>

            <h2 className="font-playfair text-2xl font-bold text-foreground mt-8 mb-4">3. How We Use Your Information</h2>
            <p>We use the information we collect to:</p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>Respond to your inquiries and provide customer support</li>
              <li>Send newsletters and updates about our programs and events</li>
              <li>Process donations and maintain donor records</li>
              <li>Improve our website and services</li>
              <li>Comply with legal obligations</li>
              <li>Communicate about our mission, programs, and impact</li>
            </ul>

            <h2 className="font-playfair text-2xl font-bold text-foreground mt-8 mb-4">4. Information Sharing</h2>
            <p>
              We do not sell, trade, or rent your personal information to third parties. We may share your information with:
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>Service providers who assist in our operations (payment processors, email services)</li>
              <li>Partner organizations when you participate in joint programs (with your consent)</li>
              <li>Legal authorities when required by law</li>
            </ul>

            <h2 className="font-playfair text-2xl font-bold text-foreground mt-8 mb-4">5. Data Security</h2>
            <p>
              We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet is 100% secure.
            </p>

            <h2 className="font-playfair text-2xl font-bold text-foreground mt-8 mb-4">6. Your Rights</h2>
            <p>You have the right to:</p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>Access the personal information we hold about you</li>
              <li>Request correction of inaccurate information</li>
              <li>Request deletion of your personal information</li>
              <li>Opt-out of marketing communications</li>
              <li>Withdraw consent where applicable</li>
            </ul>

            <h2 className="font-playfair text-2xl font-bold text-foreground mt-8 mb-4">7. Cookies</h2>
            <p>
              Our website may use cookies and similar tracking technologies to enhance your browsing experience. You can control cookie preferences through your browser settings.
            </p>

            <h2 className="font-playfair text-2xl font-bold text-foreground mt-8 mb-4">8. Third-Party Links</h2>
            <p>
              Our website may contain links to third-party websites. We are not responsible for the privacy practices of these external sites and encourage you to review their privacy policies.
            </p>

            <h2 className="font-playfair text-2xl font-bold text-foreground mt-8 mb-4">9. Children's Privacy</h2>
            <p>
              Our website is not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13.
            </p>

            <h2 className="font-playfair text-2xl font-bold text-foreground mt-8 mb-4">10. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date.
            </p>

            <h2 className="font-playfair text-2xl font-bold text-foreground mt-8 mb-4">11. Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy or our data practices, please contact us at:
            </p>
            <div className="bg-muted/50 p-6 rounded-xl mt-4">
              <p className="font-semibold text-foreground">TheBridgeZone Global</p>
              <p>Ampomah House 1220</p>
              <p>Olusegun Obasanjo Way</p>
              <p>Accra, Ghana</p>
              <p className="mt-2">
                Email: <a href="mailto:info@bridgezoneglobal.org" className="text-primary hover:underline">info@bridgezoneglobal.org</a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default PrivacyPolicy;
