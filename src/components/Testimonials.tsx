import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "The Homecoming Tour was a transformative experience. Reconnecting with my roots in Ghana gave me a new sense of purpose and identity. Bridge Zone truly builds bridges.",
    author: "Amara Johnson",
    role: "Diaspora Member, USA",
    image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=100&h=100&fit=crop&crop=face",
  },
  {
    quote: "Through the scholarship program, I was able to complete my education and now give back to my community. This organization changed the trajectory of my life.",
    author: "Kwame Asante",
    role: "Scholar & Educator, Ghana",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
  },
  {
    quote: "As a partner organization, we've seen firsthand the impact of their community programs. Their commitment to sustainable development is unmatched.",
    author: "Dr. Fatima Diallo",
    role: "NGO Director, Senegal",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop&crop=face",
  },
  {
    quote: "The cultural preservation work being done is vital for future generations. My children now understand and appreciate their heritage like never before.",
    author: "Marcus Thompson",
    role: "Community Leader, UK",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
  },
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-24 bg-muted/50 overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="font-montserrat text-sm uppercase tracking-[0.2em] text-primary mb-3">Testimonials</p>
          <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Voices From Our Community
          </h2>
          <p className="font-montserrat text-muted-foreground text-lg">
            Hear from the people whose lives have been touched by our mission.
          </p>
        </div>

        {/* Testimonial Carousel */}
        <div className="max-w-4xl mx-auto relative">
          {/* Quote Icon */}
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center z-10">
            <Quote className="w-8 h-8 text-primary" />
          </div>

          {/* Testimonial Card */}
          <div className="bg-card rounded-3xl p-8 md:p-12 shadow-lg border border-border relative overflow-hidden">
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            
            <div className="relative z-10">
              <p className="font-playfair text-xl md:text-2xl lg:text-3xl text-foreground leading-relaxed text-center mb-8">
                "{testimonials[currentIndex].quote}"
              </p>
              
              <div className="flex flex-col items-center">
                <img
                  src={testimonials[currentIndex].image}
                  alt={testimonials[currentIndex].author}
                  className="w-16 h-16 rounded-full object-cover mb-4 ring-4 ring-primary/20"
                />
                <p className="font-playfair text-lg font-bold text-foreground">
                  {testimonials[currentIndex].author}
                </p>
                <p className="font-montserrat text-sm text-muted-foreground">
                  {testimonials[currentIndex].role}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full border border-border bg-background hover:bg-primary hover:border-primary hover:text-primary-foreground transition-all duration-200 flex items-center justify-center"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            
            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-200 ${
                    index === currentIndex 
                      ? 'bg-primary w-6' 
                      : 'bg-border hover:bg-primary/50'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
            
            <button
              onClick={next}
              className="w-12 h-12 rounded-full border border-border bg-background hover:bg-primary hover:border-primary hover:text-primary-foreground transition-all duration-200 flex items-center justify-center"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
