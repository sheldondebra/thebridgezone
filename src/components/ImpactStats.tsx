import { Users, Globe, Heart, Award } from 'lucide-react';

const stats = [
  {
    icon: Users,
    value: '10,000+',
    label: 'Lives Impacted',
    description: 'Across communities worldwide',
  },
  {
    icon: Globe,
    value: '15+',
    label: 'Countries Reached',
    description: 'Global diaspora network',
  },
  {
    icon: Heart,
    value: '50+',
    label: 'Programs Launched',
    description: 'Cultural & educational initiatives',
  },
  {
    icon: Award,
    value: '25+',
    label: 'Partnerships',
    description: 'Collaborative organizations',
  },
];

const ImpactStats = () => {
  return (
    <section className="py-20 bg-secondary">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <p className="font-inter text-sm uppercase tracking-[0.2em] text-primary mb-3">Our Impact</p>
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-secondary-foreground">
            Making A Global Difference
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="text-center p-6 lg:p-8 rounded bg-secondary-foreground/5 border border-secondary-foreground/10"
            >
              <div className="w-14 h-14 rounded bg-primary/20 flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-7 h-7 text-primary" />
              </div>
              <p className="font-playfair text-4xl lg:text-5xl font-bold text-secondary-foreground mb-2">
                {stat.value}
              </p>
              <p className="font-inter font-semibold text-secondary-foreground mb-1">
                {stat.label}
              </p>
              <p className="font-inter text-sm text-secondary-foreground/60">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImpactStats;
