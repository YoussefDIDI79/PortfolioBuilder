import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    name: "SourireCare",
    category: "HEALTHCARE",
    status: "Live",
    description: "Comprehensive healthcare platform connecting patients with care providers through telemedicine.",
    technologies: ["React", "Node.js", "PostgreSQL"],
    metric: "100%",
    metricLabel: "User Engagement",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=300",
    link: "#"
  },
  {
    name: "PRESTIGIOUS",
    category: "E-COMMERCE",
    status: "Live",
    description: "Luxury accessories e-commerce platform specializing in jewelry, watches, and fashion accessories for men and women in Morocco.",
    technologies: ["React", "Node.js", "MongoDB", "Express"],
    metric: "120%",
    metricLabel: "Revenue Growth",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=300",
    link: "#"
  },
  {
    name: "BOXMEDIA",
    category: "DIGITAL AGENCY",
    status: "Live",
    description: "Full-service digital agency specializing in web development, mobile apps, and digital marketing solutions across Morocco.",
    technologies: ["React", "Node.js", "MongoDB", "Express"],
    metric: "10",
    metricLabel: "Projects Delivered",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=300",
    link: "#"
  }
];

export function ProjectsSection() {
  return (
    <section id="work" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Featured Projects</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Exceptional digital solutions that deliver measurable results
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div 
              key={project.name}
              className="bg-card rounded-xl overflow-hidden border border-border tech-card" 
              data-aos="fade-up" 
              data-aos-delay={100 * (index + 1)}
              data-testid={`project-${index}`}
            >
              <img 
                src={project.image} 
                alt={`${project.name} ${project.category}`}
                className="w-full h-48 object-cover" 
                data-testid={`project-image-${index}`}
              />
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <h3 className="text-xl font-bold" data-testid={`project-name-${index}`}>{project.name}</h3>
                  <Badge variant="secondary" className="bg-chart-3 text-white" data-testid={`project-category-${index}`}>
                    {project.category}
                  </Badge>
                  <Badge variant="secondary" className="bg-primary text-primary-foreground" data-testid={`project-status-${index}`}>
                    {project.status}
                  </Badge>
                </div>
                <p className="text-muted-foreground mb-4" data-testid={`project-description-${index}`}>
                  {project.description}
                </p>
                
                <div className="flex gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <Badge 
                      key={tech}
                      variant="secondary" 
                      className={`text-white ${
                        techIndex === 0 ? 'bg-chart-1' :
                        techIndex === 1 ? 'bg-chart-2' :
                        techIndex === 2 ? 'bg-chart-4' : 'bg-chart-5'
                      }`}
                      data-testid={`project-tech-${index}-${techIndex}`}
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-primary" data-testid={`project-metric-${index}`}>
                      {project.metric}
                    </div>
                    <div className="text-xs text-muted-foreground" data-testid={`project-metric-label-${index}`}>
                      {project.metricLabel}
                    </div>
                  </div>
                  <Button 
                    size="sm"
                    className="bg-primary text-primary-foreground hover:bg-primary/90"
                    data-testid={`project-visit-button-${index}`}
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Visit Website
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
