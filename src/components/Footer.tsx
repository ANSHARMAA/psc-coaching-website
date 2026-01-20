import { GraduationCap, Facebook, Instagram, Youtube, Twitter } from "lucide-react";

const Footer = () => {
  const quickLinks = [
    { name: "About Us", href: "#about" },
    { name: "Our Faculty", href: "#teachers" },
    { name: "Branches", href: "#branches" },
    { name: "Contact", href: "#contact" },
  ];

  const courses = [
    "Class 10th Board",
    "Class 12th Board",
    "IIT-JEE Preparation",
    "NEET Preparation",
    "Foundation Courses",
  ];

  const socials = [
    {
      icon: Facebook,
      href: "https://www.facebook.com/share/17j42AvsdC/",
      label: "Facebook",
    },
    {
      icon: Instagram,
      href: "https://www.instagram.com/prajapatiscienceclasses/",
      label: "Instagram",
    },
    {
      icon: Youtube,
      href: "https://www.youtube.com/@prajapatiscienceclasses",
      label: "YouTube",
    },
  ];

  return (
    <footer className="relative bg-gradient-to-b from-primary to-primary/95 text-primary-foreground">
      {/* subtle top divider */}
      <div className="absolute top-0 left-0 w-full h-px bg-primary-foreground/10" />

      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-primary-foreground/10 flex items-center justify-center">
                <GraduationCap className="w-7 h-7" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold">
                  Prajapati
                </h3>
                <p className="text-xs opacity-80 tracking-wide">
                  Science Classes
                </p>
              </div>
            </div>

            <p className="text-sm opacity-80 leading-relaxed mb-6">
              Empowering students to achieve academic excellence through
              personalized guidance and proven teaching methodologies.
            </p>

            <div className="flex gap-4">
              {socials.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="
                    w-10 h-10 rounded-full
                    bg-primary-foreground/10
                    flex items-center justify-center
                    transition-all duration-300
                    hover:bg-primary-foreground/20
                    hover:scale-110
                  "
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-bold mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="
                      text-sm opacity-80
                      transition-all duration-300
                      hover:opacity-100 hover:translate-x-1
                      inline-block
                    "
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h4 className="font-display text-lg font-bold mb-6">
              Our Courses
            </h4>
            <ul className="space-y-3">
              {courses.map((course, index) => (
                <li key={index} className="text-sm opacity-80">
                  {course}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg font-bold mb-6">
              Contact Info
            </h4>
            <div className="space-y-3 text-sm opacity-80">
              <p>Ground Floor, Jain Plaza</p>
              <p>Near Public Bridge, Cabin Road (Bhy-East)</p>
              <p>
                Phone:{" "}
                <a
                  href="tel:+919987100770"
                  className="hover:opacity-100 transition-opacity"
                >
                  +91 99871 00770
                </a>
              </p>
              <p>
                Email:{" "}
                <a
                  href="mailto:prajapatiscienceclasses@gmail.com"
                  className="hover:opacity-100 transition-opacity"
                >
                  prajapatiscienceclasses@gmail.com
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/10 text-center space-y-3">
          <p className="text-sm opacity-60">
            © {new Date().getFullYear()} Prajapati Science Classes. All rights reserved.
          </p>

          <p className="text-xs opacity-50">
            Designed & Developed by{" "}
            <span className="font-medium opacity-80">Ansh Sharma</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
