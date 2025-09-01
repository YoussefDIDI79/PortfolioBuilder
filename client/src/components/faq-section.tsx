import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const faqs = [
  {
    question: "How long does a typical project take?",
    answer: "Project timelines vary based on complexity and scope. Small to medium websites typically take 2-4 weeks, while complex applications with AI/ML integration can take 2-6 months. We provide detailed timelines during our initial consultation."
  },
  {
    question: "What's included in your development service?",
    answer: "Our full-service offering includes project planning, UI/UX design, frontend and backend development, database design, API development, testing, deployment, and post-launch support. We also provide documentation and training for your team."
  },
  {
    question: "Do you work with startups or only established companies?",
    answer: "We work with businesses of all sizes, from early-stage startups to established enterprises. We understand the unique challenges each faces and tailor our approach accordingly, offering flexible pricing and scalable solutions."
  },
  {
    question: "Can you help with AI and machine learning projects?",
    answer: "Absolutely! AI and ML are core specialties of our team. We develop custom AI solutions, implement machine learning models, create intelligent automation systems, and integrate AI capabilities into existing applications using cutting-edge technologies."
  },
  {
    question: "What happens after my project is completed?",
    answer: "We provide ongoing support and maintenance packages to ensure your solution continues to perform optimally. This includes bug fixes, security updates, performance monitoring, feature enhancements, and technical support as needed."
  },
  {
    question: "How do you ensure project quality and timely delivery?",
    answer: "We follow agile development methodologies with regular check-ins, use automated testing and code reviews, maintain transparent communication through project management tools, and conduct thorough quality assurance before each milestone delivery."
  }
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Frequently Asked Questions</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Everything you need to know about working with us
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="bg-card rounded-xl border border-border overflow-hidden" 
              data-aos="fade-up" 
              data-aos-delay={100 * (index + 1)}
              data-testid={`faq-${index}`}
            >
              <button 
                onClick={() => toggleFAQ(index)}
                className="w-full p-6 text-left flex items-center justify-between hover:bg-accent/50 transition-colors"
                data-testid={`faq-question-${index}`}
              >
                <span className="font-semibold">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="text-muted-foreground w-5 h-5" />
                ) : (
                  <ChevronDown className="text-muted-foreground w-5 h-5" />
                )}
              </button>
              {openIndex === index && (
                <div className="px-6 pb-6" data-testid={`faq-answer-${index}`}>
                  <p className="text-muted-foreground">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
