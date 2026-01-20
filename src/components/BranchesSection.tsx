import { MapPin, Phone, Clock, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";

const BranchesSection = () => {
  const branches = [
    {
      name: "Main Branch - Cabin Road",
      address: "Ground Floor , Jain Plaza, Near Public Bridge , Cabin Road(Bhy-East)",
      phone: "+91 99871 00770",
      timing: "8:00 AM - 8:30 PM",
      isMain: true,
      mapLink: "https://maps.app.goo.gl/R3qNtfJdcXh1Ge1M6?g_st=aw",
    },
    {
      name: "Branch - Navghar Road",
      address: "Ground Floor ,Mathura Niwas , Opp Shani Mandir , Navghar road (Bhy-East)",
      phone: "+91 82916 21399",
      timing: "8:00 AM - 8:30 PM",
      isMain: false,
      mapLink: "https://maps.app.goo.gl/4x2V7L4CEiMxuazP7?g_st=aw",
    },
    {
      name: "Branch  - Indralok ",
      address: "1st Floor , Opp S.K High School , Durga Residency , Indralok Phase-4(Bhy-East)",
      phone: "+91 92205 21399",
      timing: "8:00 AM - 8:00 PM",
      isMain: false,
      mapLink: "https://maps.app.goo.gl/JZMApb2pzVcGy3wF9?g_st=aw",
    },
    
  ];

  return (
    <section id="branches" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-secondary font-semibold text-sm uppercase tracking-wider">Our Locations</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-3 mb-6">
            Find Us Near You
          </h2>
          <p className="text-lg text-muted-foreground">
            With multiple branches across the city, quality education is always within your reach. 
            Visit the branch closest to you for a free counseling session.
          </p>
        </div>

        {/* 🗺️ INTERACTIVE MAP SECTION */}
              <div className="my-12">
                <div className="relative w-full h-[320px] rounded-2xl overflow-hidden bg-gradient-to-br from-primary/90 to-primary flex items-center justify-center text-center">
                  <div className="text-primary-foreground">
                    <div className="flex justify-center mb-4">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="48"
                        height="48"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 21s8-4.5 8-10a8 8 0 1 0-16 0c0 5.5 8 10 8 10z" />
                        <circle cx="12" cy="11" r="3" />
                      </svg>
                    </div>

                    <h3 className="text-2xl font-bold mb-2">
                      Interactive Map
                    </h3>

                    <p className="text-sm opacity-90">
                      Visit any branch for a free counseling session
                    </p>
                  </div>
                </div>
              </div>


        {/* Branches Grid */}
        {/* ROW 1 — First & Second Branch */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {branches.slice(0, 2).map((branch, index) => (
              <div
                key={index}
                className="relative bg-card rounded-2xl p-8 card-shadow hover:elevated-shadow 
                  transition-all duration-300 flex flex-col h-full"
                  >
                {branch.isMain && (
                  <div className="absolute -top-3 left-6 px-4 py-1 gold-gradient rounded-full">
                    <span className="text-xs font-semibold text-secondary-foreground">
                      Main Branch
                    </span>
                  </div>
                )}

                <h3 className="font-display text-xl font-bold mb-6">
                  {branch.name}
                </h3>

                <div className="space-y-4 mb-6">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-secondary mt-1" />
                    <span>{branch.address}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-secondary" />
                    <span>{branch.phone}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-secondary" />
                    <span>{branch.timing}</span>
                  </div>
                </div>

                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => window.open(branch.mapLink, "_blank")}
                >
                  <Navigation className="w-4 h-4 mr-2" />
                  Get Directions
                </Button>
              </div>
            ))}
          </div>

          {/* ROW 2 — Third Branch (CENTERED) */}
          <div className="flex justify-center">
            <div className="w-full md:w-2/3 lg:w-1/2">
              {branches.slice(2, 3).map((branch, index) => (
                <div
                  key={index}
                  className="relative bg-card rounded-2xl p-8 card-shadow hover:elevated-shadow 
                  transition-all duration-300 flex flex-col h-full"
                    >
                  <h3 className="font-display text-xl font-bold mb-6">
                    {branch.name}
                  </h3>

                  <div className="space-y-4 mb-6">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-secondary mt-1" />
                      <span>{branch.address}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-secondary" />
                      <span>{branch.phone}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-secondary" />
                      <span>{branch.timing}</span>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => window.open(branch.mapLink, "_blank")}
                  >
                    <Navigation className="w-4 h-4 mr-2" />
                    Get Directions
                  </Button>
                </div>
              ))}
            </div>
          </div>

        {/* Map Placeholder */}
        
      </div>
    </section>
  );
};

export default BranchesSection;
