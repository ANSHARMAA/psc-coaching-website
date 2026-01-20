import { CheckCircle, Target, Heart, Lightbulb } from "lucide-react";
import { useState } from "react";


const AboutSection = () => {
  const values = [
    {
      icon: Target,
      title: "Our Mission",
      description: "To provide quality education that transforms students into confident, capable individuals ready to excel in competitive exams and beyond.",
    },
    {
      icon: Heart,
      title: "Our Values",
      description: "We believe in integrity, dedication, and nurturing each student's unique potential through personalized attention and care.",
    },
    {
      icon: Lightbulb,
      title: "Our Approach",
      description: "Combining traditional teaching wisdom with modern methodologies to create an engaging and effective learning environment.",
    },
  ];

  const highlights = [
    "Personalized attention with small batch sizes",
    "Regular assessments and progress tracking",
    "Comprehensive study materials provided",
    "Doubt clearing sessions available daily",
    "Parent-teacher meetings for updates",
    "Scholarship programs for meritorious students",
  ];

  return (
    <section id="about" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-secondary font-semibold text-sm uppercase tracking-wider">About Us</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-3 mb-6">
            Building Bright Futures Since 2014
          </h2>
          <p className="text-lg text-muted-foreground">
            Prajapati Science Classes has been a trusted name in education, 
            helping thousands of students achieve their academic dreams through 
            dedicated teaching and unwavering commitment to excellence.
          </p>
        </div>

                    {/* Values Grid – CLICK FLIP CARDS */}
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {values.map((value, index) => {
                const [flipped, setFlipped] = useState(false);

                return (
                  <div key={index} className="perspective">
                    <div
                      onClick={() => setFlipped(!flipped)}
                      className={`
                        relative h-[300px] cursor-pointer
                        transition-transform duration-700
                        [transform-style:preserve-3d]
                        ${flipped ? "rotate-y-180" : ""}
                      `}
                    >
                      {/* FRONT */}
                      <div
                        className="
                          absolute inset-0 backface-hidden
                          bg-card rounded-2xl p-8
                          card-shadow
                          flex flex-col
                        "
                      >
                        <div className="w-14 h-14 rounded-xl gold-gradient flex items-center justify-center mb-6">
                          <value.icon className="w-7 h-7 text-secondary-foreground" />
                        </div>

                        <h3 className="font-display text-2xl font-bold text-foreground mb-3">
                          {value.title}
                        </h3>

                        <p className="text-sm text-muted-foreground leading-relaxed mb-6 line-clamp-3">
                          {value.description}
                        </p>

                        <span className="mt-auto text-sm font-medium text-primary">
                          Click to read more →
                        </span>
                      </div>

                      {/* BACK */}
                      <div
                        className="
                          absolute inset-0 backface-hidden rotate-y-180
                          bg-primary text-primary-foreground
                          rounded-2xl p-8
                          flex flex-col
                        "
                      >
                        <h3 className="font-display text-2xl font-bold mb-4">
                          {value.title}
                        </h3>

                        <p className="text-sm leading-relaxed opacity-95 mb-6">
                          {value.description}
                        </p>

                        <span className="mt-auto text-sm opacity-80">
                          Click to go back ←
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>



        {/* Why Choose Us */}
        <div className="bg-card rounded-3xl p-8 md:p-12 card-shadow">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="font-display text-3xl font-bold text-foreground mb-6">
                Why Choose Prajapati Science Classes?
              </h3>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                With over 15 years of experience in education, we have developed a 
                unique teaching methodology that focuses on conceptual clarity and 
                practical application. Our dedicated team ensures every student 
                receives the attention they deserve.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {highlights.map((highlight, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-foreground">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl hero-gradient flex items-center justify-center">
                <div className="text-center text-primary-foreground p-8">
                  <p className="font-display text-6xl font-bold mb-2">15+</p>
                  <p className="text-xl opacity-90">Years of Excellence</p>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-xl gold-gradient flex items-center justify-center">
                <div className="text-center text-secondary-foreground">
                  <p className="font-display text-2xl font-bold">100%</p>
                  <p className="text-xs">Success Rate</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
