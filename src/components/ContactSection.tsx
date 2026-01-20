import { Mail, Phone, MapPin, Clock } from "lucide-react";



const ContactSection = () => {
  const contactInfo = [
    {
      icon: Phone,
      title: "Call Us",
      type: "phone",
      details: ["+91 99871 00770", "+91 92205 21399"],
    },
    {
      icon: Mail,
      title: "Email Us",
      type: "email",
      details: ["prajapatiscienceclasses@gmail.com"],
    },
    {
      icon: MapPin,
      title: "Visit Us(Head Office)",
      type: "text",
      details: [
        "Ground Floor, Jain Plaza, Near Public Bridge, Cabin Road (Bhy-East)",
      ],
    },
    {
      icon: Clock,
      title: "Office Hours",
      type: "text",
      details: [
        "Mon - Sat: 8:00 AM - 8:30 PM",
        "Sunday: 11:00 AM - 6:00 PM",
      ],
    },
  ];

  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-secondary font-semibold text-sm uppercase tracking-wider">
            Contact Us
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-3 mb-6">
            Get In Touch
          </h2>
          <p className="text-lg text-muted-foreground">
            Have questions? We'd love to hear from you.  
            Reach us using the details below.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* LEFT: Contact Info (UNCHANGED) */}
          <div>
            <div className="grid sm:grid-cols-2 gap-6">
              {contactInfo.map((info, index) => (
                <div
                  key={index}
                  className="
                    bg-card rounded-2xl p-6
                    transition-all duration-500 ease-out
                    transform-gpu
                    hover:-translate-y-2
                    hover:scale-[1.02]
                    hover:shadow-2xl hover:shadow-primary/20
                    [perspective:1000px]"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <info.icon className="w-6 h-6 text-primary" />
                  </div>

                  <h3 className="font-display text-lg font-bold text-foreground mb-2">
                    {info.title}
                  </h3>

                  {info.details.map((detail, idx) => {
                    if (info.type === "phone") {
                      const phone = detail.replace(/\s+/g, "");
                      return (
                        <div
                          key={idx}
                          className="flex items-center gap-2 text-sm text-muted-foreground"
                        >
                          <a
                            href={`tel:${phone}`}
                            className="hover:text-primary font-medium"
                          >
                            {detail}
                          </a>
                          <span className="text-primary font-extrabold">
                            ← Click here
                          </span>
                        </div>
                      );
                    }

                    if (info.type === "email") {
                      return (
                        <div
                          key={idx}
                          className="flex items-center gap-2 text-sm text-muted-foreground"
                        >
                          <a
                            href={`mailto:${detail}`}
                            className="hover:text-primary font-medium"
                          >
                            {detail}
                          </a>
                        </div>
                      );
                    }

                    return (
                      <p key={idx} className="text-sm text-muted-foreground">
                        {detail}
                      </p>
                    );
                  })}
                </div>
              ))}
            </div>

            <div className="mt-8 p-6 rounded-2xl hero-gradient text-primary-foreground">
              <h3 className="font-display text-xl font-bold mb-2">
                Join 3000+ Successful Students
              </h3>
              <p className="text-sm opacity-90">
                Take the first step towards academic excellence.  
                Visit us or contact us today!
              </p>
            </div>
          </div>

          {/* RIGHT: IMAGE (ONLY NEW PART) */}
          <div className="flex items-center justify-center mt-10 lg:mt-0">

            <img
                      src="/StudentPhoto/siddhiposter.png"
                      alt="Siddhi Dere Poster"
                      className="
                        rounded-3xl shadow-2xl w-full max-w-md
                        object-contain
                        max-h-[70vh] sm:max-h-[60vh] lg:max-h-none
                      "
                    />

          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
