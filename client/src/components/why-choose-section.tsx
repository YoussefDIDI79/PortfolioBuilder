import { Crown, Zap, Users, Layers, RotateCcw, LifeBuoy } from "lucide-react";

const features = [
  {
    icon: Crown,
    title: "Premium Quality",
    description: "We deliver pixel-perfect designs and code that exceeds industry standards with meticulous attention to detail."
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Our solutions are optimized for speed and performance, ensuring your users have the best experience possible."
  },
  {
    icon: Users,
    title: "Expert Team",
    description: "Our seasoned professionals have years of experience building world-class digital solutions for global brands."
  },
  {
    icon: Layers,
    title: "Full-Stack Solutions",
    description: "From design to deployment, we handle every aspect of your project with comprehensive end-to-end expertise."
  },
  {
    icon: RotateCcw,
    title: "Agile Process",
    description: "We use proven methodologies and maintain transparent communication throughout every project milestone."
  },
  {
    icon: LifeBuoy,
    title: "Long-term Support",
    description: "Our relationship doesn't end at launch. We provide ongoing maintenance and support to ensure continued success."
  }
];

export function WhyChooseSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Why Choose Us</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Expertise that delivers exceptional results
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div 
                key={feature.title}
                className="bg-card p-8 rounded-xl border border-border text-center tech-card" 
                data-aos="fade-up" 
                data-aos-delay={100 * (index + 1)}
                data-testid={`feature-${index}`}
              >
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <IconComponent className="text-primary text-2xl w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-3" data-testid={`feature-title-${index}`}>{feature.title}</h3>
                <p className="text-muted-foreground" data-testid={`feature-description-${index}`}>
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
