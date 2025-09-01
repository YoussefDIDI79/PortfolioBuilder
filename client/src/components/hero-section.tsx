import { Button } from "@/components/ui/button";

export function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center relative overflow-hidden pt-20">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover opacity-40"
          onLoadStart={() => console.log('Video loading...')}
          onError={(e) => console.log('Video not found at /ss.mp4, add your video file to public folder')}
          poster="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Crect width='100' height='100' fill='%23000'/%3E%3C/svg%3E"
        >
          <source src="/ss.mp4" type="video/mp4" />
          <source src="./ss.mp4" type="video/mp4" />
          <source src="../ss.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-br from-background/60 via-transparent to-background/60"></div>
        <div className="absolute inset-0 bg-black/20"></div>
      </div>
      <div className="container mx-auto px-6 relative z-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div data-aos="fade-right" data-aos-duration="1000">
            <h1 className="text-6xl md:text-7xl font-bold mb-6 hero-text leading-tight">
              Excellence<br/>
              <span className="text-primary">in Digital</span><br/>
              Solutions
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              We are a team of AI & Full-Stack developers passionate about innovation. Specializing in AI, Machine Learning, and modern web technologies to create intelligent digital solutions.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button 
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 transform hover:scale-105 transition-all"
                onClick={() => scrollToSection("contact")}
                data-testid="button-get-started"
              >
                Get Started
              </Button>
              <Button 
                variant="outline"
                size="lg"
                className="hover:bg-accent hover:text-accent-foreground transition-all"
                onClick={() => scrollToSection("work")}
                data-testid="button-view-demo"
              >
                View Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center" data-aos="fade-up" data-aos-delay="200">
                <div className="text-3xl font-bold text-primary mb-1" data-testid="stat-uptime">100%</div>
                <div className="text-sm text-muted-foreground">UPTIME</div>
              </div>
              <div className="text-center" data-aos="fade-up" data-aos-delay="300">
                <div className="text-3xl font-bold text-primary mb-1" data-testid="stat-products">10</div>
                <div className="text-sm text-muted-foreground">PRODUCTS</div>
              </div>
              <div className="text-center" data-aos="fade-up" data-aos-delay="400">
                <div className="text-3xl font-bold text-primary mb-1" data-testid="stat-support">7/7</div>
                <div className="text-sm text-muted-foreground">SUPPORT</div>
              </div>
            </div>
          </div>

          <div className="relative" data-aos="fade-left" data-aos-duration="1000">
            <div className="bg-card rounded-2xl p-6 border border-border">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-3 h-3 bg-destructive rounded-full"></div>
                <div className="w-3 h-3 bg-chart-3 rounded-full"></div>
                <div className="w-3 h-3 bg-chart-2 rounded-full"></div>
                <span className="text-muted-foreground text-sm ml-2">StockTrack.jsx</span>
              </div>
              <div className="font-mono text-sm space-y-2">
                <div className="flex">
                  <span className="text-muted-foreground w-6">1</span>
                  <span className="text-chart-1">&lt;div </span>
                  <span className="text-chart-3">className=</span>
                  <span className="text-chart-2">"inventory"</span>
                  <span className="text-chart-1">&gt;</span>
                </div>
                <div className="flex">
                  <span className="text-muted-foreground w-6">2</span>
                  <span className="text-chart-4">const </span>
                  <span className="text-foreground">trackStock = () =&gt; {'{'}</span>
                </div>
                <div className="flex">
                  <span className="text-muted-foreground w-6">3</span>
                  <span className="text-chart-4 ml-4">return </span>
                  <span className="text-foreground">innovation.active</span>
                </div>
                <div className="flex">
                  <span className="text-muted-foreground w-6">4</span>
                  <span className="text-foreground">{'}'}</span>
                </div>
              </div>
              <div className="flex gap-2 mt-6">
                <span className="bg-chart-1 text-white px-3 py-1 rounded-full text-xs">React</span>
                <span className="bg-chart-2 text-white px-3 py-1 rounded-full text-xs">Node.js</span>
                <span className="bg-chart-4 text-white px-3 py-1 rounded-full text-xs">MongoDB</span>
                <span className="bg-chart-3 text-white px-3 py-1 rounded-full text-xs">TypeScript</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
