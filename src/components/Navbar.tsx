import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import EnrollFormDialog from "@/components/EnrollFormDialog";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [enrollOpen, setEnrollOpen] = useState(false);

  const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Teachers", href: "#teachers" },

  // 👇 Teacher ke baad
  { label: "PSC's Gallery", href: "#beyond-books" },
  { label: "Our Result", href: "#gems" },
  { label: "Branches", href: "#branches" },
  { label: "Contact", href: "#contact" },
];



  return (
    <>
      <nav
        className="
          fixed top-0 left-0 right-0 z-50
          bg-white/60
          backdrop-blur-lg
          border-b border-black/5
          shadow-[0_8px_30px_rgba(0,0,0,0.08)]
        "
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">

            {/* Logo */}
            <a href="#home" className="flex items-center gap-3">
              <img
                src="/logo.png"
                alt="Prajapati Science Classes Logo"
                className="w-12 h-12 object-contain"
              />
              <div>
                <h1 className="font-brand text-xl font-extrabold text-primary uppercase tracking-wide">
                  PRAJAPATI
                </h1>
                <p className="font-brand text-xs text-muted-foreground uppercase tracking-widest">
                  SCIENCE CLASSES
                </p>
              </div>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="
                    relative text-sm font-medium
                    text-muted-foreground
                    hover:text-primary
                    transition-colors duration-300
                    group
                  "
                >
                  {link.label}

                  {/* smooth sliding underline */}
                  <span
                    className="
                      pointer-events-none
                      absolute left-0 -bottom-1 h-[2px] w-full
                      bg-primary rounded-full
                      scale-x-0 opacity-0
                      transition-all duration-300 ease-out
                      origin-left
                      group-hover:scale-x-100
                      group-hover:opacity-100
                    "
                  />
                </a>
              ))}

              {/* Enroll Button */}
              <Button
                onClick={() => setEnrollOpen(true)}
                className="hero-gradient hover:opacity-90 transition-opacity"
              >
                Enroll Now
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-foreground"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isOpen && (
            <div className="md:hidden py-4 border-t border-border animate-fade-in">
              <div className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors py-2"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </a>
                ))}

                <Button
                  onClick={() => {
                    setEnrollOpen(true);
                    setIsOpen(false);
                  }}
                  className="hero-gradient hover:opacity-90 transition-opacity w-full mt-2"
                >
                  Enroll Now
                </Button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Enroll Dialog */}
      <EnrollFormDialog
        open={enrollOpen}
        setOpen={setEnrollOpen}
        source="navbar"
      />
    </>
  );
};

export default Navbar;
