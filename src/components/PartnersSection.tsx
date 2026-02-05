import partnerGTA from '@/assets/partner-gta.png';
import partnerMorehouse from '@/assets/partner-morehouse.png';
import partnerBidec from '@/assets/partner-bidec.png';
import partnerAgazy from '@/assets/partner-agazy.png';

const partners = [
  {
    name: 'Ghana Tourism Authority',
    logo: partnerGTA,
  },
  {
    name: 'Morehouse College',
    logo: partnerMorehouse,
  },
  {
    name: 'BIDEC INC',
    logo: partnerBidec,
  },
  {
    name: 'Agazy Homes',
    logo: partnerAgazy,
  },
];

const PartnersSection = () => {
  return (
    <section className="py-16 bg-background border-y border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <p className="font-inter text-xs font-semibold text-primary uppercase tracking-widest">
            Trusted Partners
          </p>
          <h2 className="font-playfair text-2xl md:text-3xl font-bold text-foreground mt-2">
            Organizations We Work With
          </h2>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 lg:gap-16">
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="group"
            >
              <div className="w-28 h-28 md:w-32 md:h-32 lg:w-36 lg:h-36 flex items-center justify-center p-4 bg-card rounded border border-border">
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="max-w-full max-h-full object-contain grayscale hover:grayscale-0 transition-all duration-200"
                />
              </div>
              <p className="font-inter text-xs text-muted-foreground text-center mt-3">
                {partner.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
