export function ExpertiseSection() {
  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16" data-aos="fade-up">
          <div className="text-primary text-lg font-semibold mb-2">🚀 Our Expertise</div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">What We Do</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Full-stack development with AI/ML expertise that transforms your digital vision into reality
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-card p-8 rounded-xl border border-border tech-card" data-aos="fade-up" data-aos-delay="100">
            <div className="text-4xl mb-4">💻</div>
            <h3 className="text-xl font-bold mb-3" data-testid="service-web-dev-title">Web Development</h3>
            <p className="text-muted-foreground" data-testid="service-web-dev-description">
              Modern, responsive websites built with React and Node.js
            </p>
          </div>

          <div className="bg-card p-8 rounded-xl border border-border tech-card" data-aos="fade-up" data-aos-delay="200">
            <div className="text-4xl mb-4">🤖</div>
            <h3 className="text-xl font-bold mb-3" data-testid="service-ai-ml-title">AI & Machine Learning</h3>
            <p className="text-muted-foreground" data-testid="service-ai-ml-description">
              Custom AI solutions using Python, TensorFlow, and advanced NLP
            </p>
          </div>

          <div className="bg-card p-8 rounded-xl border border-border tech-card" data-aos="fade-up" data-aos-delay="300">
            <div className="text-4xl mb-4">🔗</div>
            <h3 className="text-xl font-bold mb-3" data-testid="service-api-dev-title">API Development</h3>
            <p className="text-muted-foreground" data-testid="service-api-dev-description">
              RESTful APIs and backend services with Flask and Express.js
            </p>
          </div>

          <div className="bg-card p-8 rounded-xl border border-border tech-card" data-aos="fade-up" data-aos-delay="400">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-bold mb-3" data-testid="service-data-analysis-title">Data Analysis</h3>
            <p className="text-muted-foreground" data-testid="service-data-analysis-description">
              Sentiment analysis, trend prediction, and data visualization
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
