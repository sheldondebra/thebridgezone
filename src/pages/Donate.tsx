import { useState } from 'react';
import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Heart, CreditCard, Shield, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

const presetAmounts = [25, 50, 100, 250, 500, 1000];

const Donate = () => {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(100);
  const [customAmount, setCustomAmount] = useState('');
  const [isMonthly, setIsMonthly] = useState(false);

  const handleAmountSelect = (amount: number) => {
    setSelectedAmount(amount);
    setCustomAmount('');
  };

  const handleCustomAmountChange = (value: string) => {
    const numericValue = value.replace(/[^0-9]/g, '');
    setCustomAmount(numericValue);
    setSelectedAmount(null);
  };

  const currentAmount = selectedAmount || (customAmount ? parseInt(customAmount) : 0);

  return (
    <Layout>
      <PageHeader title="Donate" subtitle="Your generosity creates lasting change in communities." />
      
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            {/* Left Column - Message */}
            <div className="lg:sticky lg:top-32">
              <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-6">
                Donate Now to Support Our Mission Across Africa & the Diaspora
              </h2>
              <p className="font-montserrat text-lg text-muted-foreground italic leading-relaxed mb-8">
                Help us continue to serve communities through education, healthcare, 
                cultural preservation, and economic empowerment. Every contribution 
                makes a meaningful difference in the lives of those we serve.
              </p>
              
              <div className="space-y-4 text-muted-foreground">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="font-montserrat">100% of donations go directly to programs</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="font-montserrat">Tax-deductible contributions</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="font-montserrat">Transparent impact reporting</span>
                </div>
              </div>
            </div>

            {/* Right Column - Donation Form */}
            <div className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-lg">
              {/* Amount Selection */}
              <div className="mb-8">
                <h3 className="font-playfair text-xl font-semibold text-foreground mb-2">
                  Choose an amount:
                </h3>
                <p className="font-montserrat text-sm text-muted-foreground mb-4">
                  Your contribution will support our programs.
                </p>
                
                <div className="grid grid-cols-3 gap-3 mb-4">
                  {presetAmounts.map((amount) => (
                    <button
                      key={amount}
                      onClick={() => handleAmountSelect(amount)}
                      className={cn(
                        "py-4 px-2 rounded-lg border-2 font-montserrat font-semibold text-lg transition-all duration-200",
                        selectedAmount === amount
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border bg-background text-foreground hover:border-primary/50"
                      )}
                    >
                      ${amount}
                    </button>
                  ))}
                </div>

                {/* Custom Amount */}
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-semibold">$</span>
                  <Input
                    type="text"
                    value={customAmount}
                    onChange={(e) => handleCustomAmountChange(e.target.value)}
                    placeholder="Other amount"
                    className={cn(
                      "pl-8 py-6 text-lg font-montserrat border-2 transition-all",
                      customAmount ? "border-primary bg-primary/10" : "border-border"
                    )}
                  />
                </div>
              </div>

              {/* Monthly Toggle */}
              <div className="mb-8">
                <h3 className="font-playfair text-xl font-semibold text-foreground mb-4">
                  Make it monthly!
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setIsMonthly(true)}
                    className={cn(
                      "py-4 px-4 rounded-lg border-2 font-montserrat font-medium transition-all duration-200 flex items-center justify-center gap-2",
                      isMonthly
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background text-foreground hover:border-primary/50"
                    )}
                  >
                    Yes, count me in!
                  </button>
                  <button
                    onClick={() => setIsMonthly(false)}
                    className={cn(
                      "py-4 px-4 rounded-lg border-2 font-montserrat font-medium transition-all duration-200 flex items-center justify-center gap-2",
                      !isMonthly
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background text-foreground hover:border-primary/50"
                    )}
                  >
                    <CheckCircle className={cn("w-4 h-4", !isMonthly ? "block" : "hidden")} />
                    No, donate once
                  </button>
                </div>
              </div>

              {/* Checkout Section */}
              <div className="space-y-4">
                <h3 className="font-playfair text-xl font-semibold text-foreground">
                  Checkout
                </h3>
                
                <Button
                  variant="gold"
                  size="xl"
                  className="w-full text-lg"
                  disabled={!currentAmount}
                  onClick={() => {
                    // For now, scroll to contact or open modal
                    window.location.href = `/contact?type=donate&amount=${currentAmount}&monthly=${isMonthly}`;
                  }}
                >
                  <CreditCard className="w-5 h-5 mr-2" />
                  Donate ${currentAmount || 0} {isMonthly ? 'Monthly' : 'Once'}
                </Button>

                <div className="flex items-center justify-center gap-2 text-muted-foreground pt-2">
                  <Shield className="w-4 h-4" />
                  <span className="font-montserrat text-sm">Secure & encrypted donation</span>
                </div>
              </div>

              {/* Impact Info */}
              <div className="mt-8 pt-6 border-t border-border">
                <h4 className="font-montserrat text-sm font-semibold text-foreground mb-3">
                  Your impact:
                </h4>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="bg-muted/50 rounded-lg p-3">
                    <p className="font-playfair text-lg font-bold text-primary">$25</p>
                    <p className="font-montserrat text-muted-foreground text-xs">School supplies for 5 students</p>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-3">
                    <p className="font-playfair text-lg font-bold text-primary">$100</p>
                    <p className="font-montserrat text-muted-foreground text-xs">Clean water for a family</p>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-3">
                    <p className="font-playfair text-lg font-bold text-primary">$250</p>
                    <p className="font-montserrat text-muted-foreground text-xs">Medical supplies for outreach</p>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-3">
                    <p className="font-playfair text-lg font-bold text-primary">$500+</p>
                    <p className="font-montserrat text-muted-foreground text-xs">Fund a community project</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Donate;
