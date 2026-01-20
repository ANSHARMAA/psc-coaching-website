import { GraduationCap, Award, BookOpen } from "lucide-react";

const TeachersSection = () => {
  const teachers = [
    {
      name: "Prof. Anil Prajapati",
      role: "Founder & Director",
      subject: "Mathematics",
      experience: "15+ years",
      description: "B Tech in Electronics And Telecommunications  with a passion for making complex concepts simple.",
      badge: "Founder",
      image: "/Teachers/anil.png",
    },
    {
      name: "Prof. Dharmesh Prajapati",
      role: "Founder & Director",
      subject: "Science",
      experience: "9+ years",
      description: "B-Tech Engineering in Mechanicals And Teaching Physics With Clarity And Confidence.",
      badge: "Founder",
      image: "/Teachers/dharmesh.png"
    },
    {
      name: "Prof. Ssammer Kashmiri",
      role: "Senior Faculty",
      subject: "Hindi",
      experience: "30+ years",
      description: "Masters in Hindi and  excellence in teaching.",
      image: "/Teachers/smeer.png"
    },
    {
      name: "Prof. Maya B.",
      role: " Senior Faculty",
      subject: "Marathi",
      experience: "24+ years",
      description: "Masters in Marathi and  Marathi Literature.",
      image: "/Teachers/maya.png"
    },
    {
      name: "Prof. Yogesh Rathod",
      role: "Senior Faculty",
      subject: "English and Grammar",
      experience: "23+ years",
      description: "Masters in English and Literature , And Elite In Grammar",
      image: "/Teachers/yogesh.png"
    },
    {
      name: "Prof. Nikhil Daga",
      role: " Senior Faculty",
      subject: "Biology",
      experience: "18+ years",
      description: "BDS Doctor & Smart  In Making Complex Concepts Simple",
      image: "/Teachers/nikhil.png"
    },
    {
      name: "Prof. Meenu B.",
      role: " Senior Faculty",
      subject: "Social Science  ",
      experience: "21+ years",
      description: "Masters in Ancient literature & Current Affairs.",
      image: "/Teachers/meenu.png",
    },
    {
      name: "Prof. Poonam P.",
      role: "Faculty",
      subject: "English & SS",
      experience: "12+ years",
      description: "Masters in English  And Grammar , M.Comm & B.Ed, Ace in Social Science.",
      image: "/Teachers/poonam.png"
    },
    {
      name: "Prof. Nafisa R.",
      role: "Faculty",
      subject: "Science",
      experience: "8+ years",
      description: "Done Masters In Biology And Psychology.",
      image: "/Teachers/nafisa.png"
    },
    {
      name: "Prof. Dimple S.",
      role: "Faculty",
      subject: "Hindi",
      experience: "25+ years",
      description: "Masters in Hindi and B.Ed Graduated",
      image: "/Teachers/dimple.png"
    },
    

  ];

  return (
    <section id="teachers" className="py-24">
      <div className="container mx-auto px-4">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-secondary font-semibold text-sm uppercase tracking-wider">
            Our Team
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-3 mb-6">
            Meet Our Expert Faculty
          </h2>
          <p className="text-lg text-muted-foreground">
            Our dedicated team of experienced educators brings passion, expertise,
            and commitment to every classroom, ensuring your success.
          </p>
        </div>

        {/* Teachers Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teachers.map((teacher, index) => (
            <div
              key={index}
              className="relative group bg-card rounded-2xl p-6 card-shadow hover:elevated-shadow transition-all duration-300 hover:-translate-y-1"
            >

              {/* 🔥 BADGE ADDED (ONLY NEW PART) */}
              {teacher.badge && (
                <span className="absolute top-4 left-4 bg-secondary text-secondary-foreground 
                                 text-xs font-semibold px-4 py-1.5 rounded-full shadow-sm">
                  {teacher.badge}
                </span>
              )}

              {/* Avatar */}
              <div className="w-20 h-20 rounded-full overflow-hidden mb-6 mx-auto 
                group-hover:scale-105 transition-transform ring-2 ring-secondary">
                <img
                  src={teacher.image}
                  alt={teacher.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src = "/teachers/default.jpg";
                  }}
                />
              </div>


              {/* Info */}
              <div className="text-center">
                <h3 className="font-display text-xl font-bold text-foreground mb-1">
                  {teacher.name}
                </h3>
                <p className="text-secondary font-medium text-sm mb-4">
                  {teacher.role}
                </p>

                <div className="flex items-center justify-center gap-4 mb-4">
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <BookOpen className="w-4 h-4" />
                    {teacher.subject}
                  </div>
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Award className="w-4 h-4" />
                    {teacher.experience}
                  </div>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  {teacher.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Staff Note */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-4 rounded-2xl bg-muted">
            <GraduationCap className="w-6 h-6 text-primary" />
            <p className="text-muted-foreground">
              <span className="font-semibold text-foreground">
                30+ dedicated staff members
              </span>{" "}
              including administrative, support, and housekeeping personnel ensure smooth operations.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default TeachersSection;
