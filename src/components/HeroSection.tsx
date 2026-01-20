import { ArrowRight, BookOpen, Users, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import Counter from "@/components/ui/Counter";
import { useState } from "react";
import EnrollFormDialog from "@/components/EnrollFormDialog";

const HeroSection = () => {
  const [open, setOpen] = useState(false);

  const stats = [
    { icon: Users, end: 3000, suffix: "+", label: "Students" },
    { icon: BookOpen, end: 15, suffix: "+", label: "Years Experience" },
    { icon: Award, end: 100, suffix: "%", label: "Success Rate" },
  ];

  return (
    <section
              className="relative min-h-screen pt-20"
              id="home"
            >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/home/classroom.jpg')" }}
      />

      {/* 🔹 Dark Overlay */}
      <div className="absolute inset-0 bg-black/55 pointer-events-none" />

      {/* 🔹 Content */}
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">

          {/* Badge */}
          <div className="relative inline-flex items-center gap-3 px-6 py-3 rounded-full glass-badge overflow-hidden">
            <span className="absolute inset-0 liquid-shine" />
            <span className="relative w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
            <span className="relative text-sm font-semibold tracking-wide text-white">
              Admissions Open for 2025–26
            </span>
          </div>

          {/* Heading */}
          <h1 className="font-display text-5xl md:text-7xl font-bold text-white mb-6">
            Shape Your Future with{" "}
            <span className="text-gradient">Prajapati</span> Science Classes
          </h1>

          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10">
            Empowering students to achieve academic excellence through personalized guidance,
            experienced faculty, and proven teaching methodologies since 2014.
          </p>

          {/* CTA */}
          <div className="flex justify-center mb-16">
            <Button
              size="lg"
              onClick={() => setOpen(true)}
              className="
                text-lg px-8 py-6
                bg-gray-800 text-white
                border border-gray-600
                hover:bg-gray-700
                active:bg-gray-300 active:text-gray-900
                transition-colors
              "
            >
              Get Started Today
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-3">
                  <stat.icon className="w-7 h-7 text-white" />
                </div>
                <p className="font-display text-3xl font-bold text-white">
                  <Counter end={stat.end} />
                  {stat.suffix}
                </p>
                <p className="text-sm text-white/70">{stat.label}</p>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* Enroll Dialog */}
      <EnrollFormDialog open={open} setOpen={setOpen} source="hero" />
    </section>
  );
};

export default HeroSection;
