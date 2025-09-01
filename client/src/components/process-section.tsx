const processSteps = [
  {
    number: "01",
    title: "Discovery & Analysis",
    description: "We dive deep into your business goals, target audience, and technical requirements. Through comprehensive research and stakeholder interviews, we understand your vision and define project scope.",
    features: ["Requirements Gathering", "Market Research", "Technical Assessment"],
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&h=300",
    direction: "right"
  },
  {
    number: "02",
    title: "Strategy & Architecture",
    description: "We develop a comprehensive technical strategy and system architecture. This includes technology stack selection, database design, API planning, and creating a detailed development roadmap.",
    features: ["System Architecture", "Technology Stack", "Development Roadmap"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&h=300",
    direction: "left"
  },
  {
    number: "03",
    title: "Design & Prototyping",
    description: "We create beautiful, functional user experiences with modern UI/UX design principles. From wireframes to high-fidelity prototypes, we ensure every interaction is intuitive and engaging.",
    features: ["UI/UX Design", "Interactive Prototypes", "Design Systems"],
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&h=300",
    direction: "right"
  }
];

export function ProcessSection() {
  return (
    <section id="services" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16" data-aos="fade-up">
          <div className="text-primary text-lg font-semibold mb-2">⚡ Our Methodology</div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Process</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            How we bring your digital vision to life through our proven methodology
          </p>
        </div>

        <div className="space-y-12">
          {processSteps.map((step, index) => (
            <div 
              key={step.number}
              className={`grid md:grid-cols-2 gap-12 items-center ${
                step.direction === "left" && index % 2 === 1 ? "md:flex-row-reverse" : ""
              }`} 
              data-aos={`fade-${step.direction}`}
              data-testid={`process-step-${index}`}
            >
              <div className={step.direction === "left" && index % 2 === 1 ? "order-2 md:order-1" : ""}>
                <div className="flex items-center gap-4 mb-6">
                  <div className="bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl">
                    {step.number}
                  </div>
                  <h3 className="text-2xl font-bold" data-testid={`process-title-${index}`}>{step.title}</h3>
                </div>
                <p className="text-muted-foreground mb-6" data-testid={`process-description-${index}`}>
                  {step.description}
                </p>
                <div className="grid grid-cols-3 gap-4">
                  {step.features.map((feature, featureIndex) => (
                    <div 
                      key={feature}
                      className="bg-card p-4 rounded-lg border border-border text-center"
                      data-testid={`process-feature-${index}-${featureIndex}`}
                    >
                      <div className="text-primary font-semibold">{feature.split(" ")[0]}</div>
                      <div className="text-sm text-muted-foreground">{feature.split(" ").slice(1).join(" ")}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className={step.direction === "left" && index % 2 === 1 ? "order-1 md:order-2" : ""}>
                <div className="bg-card p-8 rounded-2xl border border-border">
                  <img 
                    src={step.image} 
                    alt={`${step.title} process`}
                    className="w-full h-48 object-cover rounded-lg" 
                    data-testid={`process-image-${index}`}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
