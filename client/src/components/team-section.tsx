import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const teamMembers = [
  {
    name: "Youssef Didi",
    role: "System Administrator & Network Engineer | AI Integration Specialist",
    description: "Expert in system administration, network infrastructure, and AI-powered solutions. Building robust, scalable systems for modern enterprises.",
    skill: "SYSTEM ADMINISTRATION",
    skillPercentage: 95,
    experience: "3+",
    projects: "20+",
    technologies: "12+",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=400"
  },
  {
    name: "Taha Elatoui",
    role: "Full Stack JavaScript Developer | Backend Architecture Expert | AI Engineer",
    description: "Specialized in building scalable web applications, robust backend systems, and AI-powered solutions. Expert in performance optimization and system architecture.",
    skill: "JAVASCRIPT/NODE.JS",
    skillPercentage: 98,
    experience: "4+",
    projects: "35+",
    technologies: "18+",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=400"
  },
  {
    name: "Abdelmoiz Azlani",
    role: "Data Engineering Specialist | Machine Learning Engineer | AI Integration Expert",
    description: "Transforming raw data into actionable insights through advanced ML algorithms and AI solutions. Building intelligent systems that drive business value.",
    skill: "DATA ENGINEERING",
    skillPercentage: 92,
    experience: "4+",
    projects: "20+",
    technologies: "14+",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=400"
  },
  {
    name: "Ilias Naoui",
    role: "Data Engineering Enthusiast | ETL Specialist | Big Data & Cloud Solutions Developer",
    description: "Passionate about data engineering, implementing efficient ETL processes, and leveraging Big Data technologies with cloud-native solutions for scalable data pipelines.",
    skill: "ETL & DATA PIPELINES",
    skillPercentage: 88,
    experience: "3+",
    projects: "18+",
    technologies: "16+",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=400"
  }
];

export function TeamSection() {
  return (
    <section id="team" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Meet Our Team</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Experts in AI, Machine Learning, and Full-Stack Development
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div 
              key={member.name}
              className="bg-card rounded-xl overflow-hidden border border-border tech-card" 
              data-aos="fade-up" 
              data-aos-delay={100 * (index + 1)}
              data-testid={`team-member-${index}`}
            >
              <img 
                src={member.image} 
                alt={`${member.name} - ${member.role.split('|')[0].trim()}`}
                className="w-full h-64 object-cover" 
                data-testid={`team-member-image-${index}`}
              />
              <div className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-xl font-bold" data-testid={`team-member-name-${index}`}>{member.name}</h3>
                  <Badge variant="secondary" className="bg-chart-2 text-white">AVAILABLE</Badge>
                </div>
                <p className="text-sm text-primary mb-3" data-testid={`team-member-role-${index}`}>{member.role}</p>
                <p className="text-muted-foreground text-sm mb-4" data-testid={`team-member-description-${index}`}>
                  {member.description}
                </p>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-xs">
                    <span>{member.skill}</span>
                    <span>{member.skillPercentage}%</span>
                  </div>
                  <Progress value={member.skillPercentage} className="h-1" />
                </div>

                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div>
                    <div className="font-bold text-primary" data-testid={`team-member-experience-${index}`}>{member.experience}</div>
                    <div className="text-muted-foreground">YEARS</div>
                  </div>
                  <div>
                    <div className="font-bold text-primary" data-testid={`team-member-projects-${index}`}>{member.projects}</div>
                    <div className="text-muted-foreground">PROJECTS</div>
                  </div>
                  <div>
                    <div className="font-bold text-primary" data-testid={`team-member-technologies-${index}`}>{member.technologies}</div>
                    <div className="text-muted-foreground">TECH</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
