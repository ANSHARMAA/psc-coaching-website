import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import TeachersSection from "@/components/TeachersSection";
import BeyondBooksSection from "@/components/BeyondBooksSection";
import OurGemsSection from "@/components/OurGemsSection";
import BranchesSection from "@/components/BranchesSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main>
        <HeroSection />          {/* Home */}
        <AboutSection />
        <TeachersSection />

        <BeyondBooksSection />  {/* PSC's Gallery */}
        <OurGemsSection />      {/* ✅ FIX: Gallery ke turant baad */}

        <BranchesSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
};

export default Index;
