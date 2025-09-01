import { Progress } from "@/components/ui/progress";

const technologies = [
  { name: "React", icon: "⚛️", percentage: 95 },
  { name: "Node.js", icon: "🟢", percentage: 90 },
  { name: "Express.js", icon: "🚂", percentage: 85 },
  { name: "Tailwind CSS", icon: "💨", percentage: 80 },
  { name: "NoSQL", icon: "🗄️", percentage: 80 },
  { name: "Docker", icon: "🐳", percentage: 75 },
  { name: "TypeScript", icon: "📘", percentage: 85 },
  { name: "UI/UX Design", icon: "🎨", percentage: 80 }
];

export function TechnologiesSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Technologies We Use</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our expertise in modern technologies drives exceptional results
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {technologies.map((tech, index) => (
            <div 
              key={tech.name}
              className="bg-card p-6 rounded-xl border border-border text-center tech-card" 
              data-aos="fade-up" 
              data-aos-delay={100 * (index + 1)}
              data-testid={`technology-${index}`}
            >
              <div className="text-4xl mb-3">{tech.icon}</div>
              <h3 className="font-bold mb-2" data-testid={`technology-name-${index}`}>{tech.name}</h3>
              <div className="text-2xl font-bold text-primary mb-1" data-testid={`technology-percentage-${index}`}>
                {tech.percentage}%
              </div>
              <Progress value={tech.percentage} className="h-2" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
