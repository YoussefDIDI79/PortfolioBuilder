import { Linkedin, Github, Twitter } from "lucide-react";

export function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="text-2xl font-bold text-primary mb-4" data-testid="footer-logo">SparkBubble</div>
            <p className="text-muted-foreground mb-4" data-testid="footer-description">
              Excellence in Digital Solutions. We create intelligent digital experiences that drive business growth.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="text-muted-foreground hover:text-primary transition-colors"
                data-testid="footer-linkedin"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="text-muted-foreground hover:text-primary transition-colors"
                data-testid="footer-github"
              >
                <Github className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="text-muted-foreground hover:text-primary transition-colors"
                data-testid="footer-twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors" data-testid="footer-service-web">Web Development</a></li>
              <li><a href="#" className="hover:text-primary transition-colors" data-testid="footer-service-ai">AI & Machine Learning</a></li>
              <li><a href="#" className="hover:text-primary transition-colors" data-testid="footer-service-api">API Development</a></li>
              <li><a href="#" className="hover:text-primary transition-colors" data-testid="footer-service-data">Data Analysis</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <button 
                  onClick={() => scrollToSection("about")} 
                  className="hover:text-primary transition-colors"
                  data-testid="footer-nav-about"
                >
                  About
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("team")} 
                  className="hover:text-primary transition-colors"
                  data-testid="footer-nav-team"
                >
                  Team
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("work")} 
                  className="hover:text-primary transition-colors"
                  data-testid="footer-nav-work"
                >
                  Work
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("contact")} 
                  className="hover:text-primary transition-colors"
                  data-testid="footer-nav-contact"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li data-testid="footer-contact-email">hello@sparkbubble.com</li>
              <li data-testid="footer-contact-phone">+212 XXX XXX XXX</li>
              <li data-testid="footer-contact-location">Morocco</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
          <p data-testid="footer-copyright">&copy; 2024 SparkBubble. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
