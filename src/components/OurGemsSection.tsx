import { Trophy, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";

/* 🔵 Reusable Blue Header Bar */
const SectionStrip = ({ title }: { title: string }) => (
  <div className="flex justify-center my-16">
    <div className="h-12 min-w-[360px] md:min-w-[520px] flex items-center justify-center rounded-full bg-gradient-to-r from-primary via-primary/90 to-primary/80 text-primary-foreground font-semibold tracking-widest shadow-lg">
      {title}
    </div>
  </div>
);

/* 🎴 Playing Cards Animation */
const cardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 80,
    rotate: -4,
    scale: 0.95,
  },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    rotate: 0,
    scale: 1,
    transition: {
      delay: i * 0.08,
      duration: 0.45,
      ease: "easeOut",
    },
  }),
  exit: {
    opacity: 0,
    y: 80,
    rotate: 4,
    scale: 0.95,
    transition: {
      duration: 0.35,
      ease: "easeIn",
    },
  },
};

const OurGemsSection = () => {
  const [showSchoolMore, setShowSchoolMore] = useState(false);
  const [showScienceMore, setShowScienceMore] = useState(false);

  /* 🏫 SCHOOL */
  const SchoolGems = [
    { name: "Siddhi Dere", rank: "97.80%", subject: "10th SSC Board(2023)", description: "1st in Entire Bhayander.", image: "/StudentPhoto/siddhi.png" },
    { name: "Nihal Poojary", rank: "96.20%", subject: "10th SSC Board(2025)", description: "1st in St. Francis", image: "/StudentPhoto/nihal.png" },
    { name: "Dev Chauhan", rank: "94.60%", subject: "10th SSC Board", description: "Ace in Maths And Science", image: "/StudentPhoto/dev.png" },
  ];

  const SchoolMoreGems = [ 
      { name: "Mahi Soni", rank: "94.20%", subject: "10th SSC Board", description: "Strong in Chemisry and Hindi", image: "/otherStudentPhoto/mahi.png", },
      { name: "Yashashvi Tripathi", rank: "94.00%", subject: "10th SSC Board", description: "Strong conceptual clarity.", image: "/otherStudentPhoto/yashashvi.png", },
      { name: "Rakshit Shetty", rank: "93.60%", subject: "10th SSC Board", description: "Excellent academic consistency.", image: "/otherStudentPhoto/rakshit.png", },
      { name: "Angel Pal", rank: "93.40%", subject: "10th SSC Board", description: "Strong conceptual clarity.", image: "/otherStudentPhoto/angel.png", },
      { name: "Deepak Kumawat", rank: "92.20%", subject: "10th SSC Board(2025)", description: "1st in School(RAHUL)", image: "/otherStudentPhoto/deepak.png", },
      { name: "Viraj Bhere", rank: "90.40%", subject: "10th SSC Board(2025)", description: "1st in School(Blossom)", image: "/otherStudentPhoto/viraj.png", },
      { name: "Naman Naik", rank: "90.40%", subject: "10th SSC Board(2025)", description: "1st in School(BHS)", image: "/otherStudentPhoto/naman.png", },
      { name: "Jayesh Yadav", rank: "90.40%", subject: "10th SSC Board", description: "Strong conceptual clarity.", image: "/otherStudentPhoto/jayesh.png", },
      { name: "Sonam Purohit", rank: "90.40%", subject: "10th SSC Board", description: "3rd in School", image: "/otherStudentPhoto/sonam.png", },
      { name: "Kaushal Gawde", rank: "90.20%", subject: "10th SSC Board", description: "Strong conceptual clarity.", image: "/otherStudentPhoto/kaushal.png", },
      { name: "Swarit Kumar", rank: "90.00%", subject: "10th SSC Board", description: "Strong in languages.", image: "/otherStudentPhoto/swarit.png", },
      { name: "Naitik Keyal", rank: "90.00%", subject: "10th SSC Board", description: "Strong conceptual clarity", image: "/otherStudentPhoto/naitik.png", },
      { name: "Shreya Mishra", rank: "90.00%", subject: "10th SSC Board", description: "Strong conceptual clarity.", image: "/otherStudentPhoto/shreya.png", },
      { name: "Tanu Kumavat", rank: "93.20%", subject: "10th SSC Board(2025)", description: "1st in School(Pious Buds)", image: "/otherStudentPhoto/tanu.png", },
      { name: "Ishu Jaiswal", rank: "91.40%", subject: "10th SSC Board(2024)", description: "1st in School(Trinity)", image: "/otherStudentPhoto/ishu.png", },
      { name: "Nishit Surekha", rank: "93.40%", subject: "10th SSC Board(2023)", description: "1st in School(Blossom)", image: "/otherStudentPhoto/nishit.png", },
      { name: "Soumya Bafna", rank: "92.20%", subject: "10th SSC Board(2023)", description: "1st in School(S.M Public)", image: "/otherStudentPhoto/soumya.png", },
      { name: "Nupur Parmar", rank: "90.40%", subject: "10th SSC Board(2023)", description: "1st in School(BHS)", image: "/otherStudentPhoto/nupur.png", },
    ];

  /* 🧪 SCIENCE */
  const ScienceGems = [
    { name: "Tuhin Jalui", rank: "98.19%ile(MHT-CET)  91.20%ile(JEE-Mains)", subject: "JEE Mains", description: "PSC topper.", image: "/StudentPhoto/tuhin.png" },
    { name: "Aditya Yadav", rank: "91.59%ile(JEE-Mains) 97.37%ile(MHT-CET)", subject: "JEE Mains", description: "Topper in Maths & Physics.", image: "/StudentPhoto/aditya.png" },
    { name: "Tithi Solanki", rank: "98.24%ile", subject: "MHT-CET", description: "Topper.", image: "/StudentPhoto/tithi.png" },
  ];

  const ScienceMoreGems = [
    {name: "Rahul Mehta"},
    {rank: "99.10%ile"},
    {subject: "JEE Advanced"},
    {description: "Deep conceptual clarity."},
    {image: "/placeholder.svg"},
]

  /* 🎓 Student Card */
  const StudentCard = ({ gem, isStudent = false }: any) => (
  <div
    className={`rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all bg-card
      ${isStudent ? "!bg-[#F0F6FF]" : ""}
    `}
  >
    <div className="w-20 h-20 rounded-full overflow-hidden mx-auto mb-6 border-4 border-primary/20">
      <img src={gem.image} alt={gem.name} className="w-full h-full object-cover" />
    </div>

    <div className="text-center">
      <h3 className="text-xl font-bold">{gem.name}</h3>
      <p className="text-lg font-bold  text-orange-600  mb-2">{gem.rank}</p>

      <div className="flex justify-center gap-2 text-sm text-muted-foreground mb-3">
        <BookOpen size={16} /> {gem.subject}
      </div>

      <p className="text-sm text-muted-foreground font-extrabold ">{gem.description}</p>
    </div>
  </div>
);

  return (
    <section id="gems" className="py-24">
      <div className="container mx-auto px-4">
      {/* 🔹 MAIN HEADING */}
        <div className="text-center mb-10 relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold">
            Our <span className="text-primary">Results</span>
          </h2>
          <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
            Celebrating Our Students Outstanding Achievements
          </p>
        </div>

        {/* 🏫 SCHOOL */}
        <SectionStrip title="School Section" />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SchoolGems.map((g, i) => (
            <StudentCard key={i} gem={g} isStudent />
          ))}
        </div>


        <div className="flex justify-end mt-6">
          <Button onClick={() => setShowSchoolMore(p => !p)}>
            {showSchoolMore ? "Hide Students ↑" : "Other Students →"}
          </Button>
        </div>

        <AnimatePresence>
          {showSchoolMore && (
            <motion.div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
              {SchoolMoreGems.map((g, i) => (
                <motion.div
                  key={i}
                  custom={i}
                  variants={cardVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                >
                  <StudentCard gem={g}  isStudent/>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* 🧪 SCIENCE */}
        <SectionStrip title="Science Section" />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ScienceGems.map((g, i) => (
              <StudentCard key={i} gem={g} isStudent />
            ))}
          </div>
      </div>
    </section>
  );
};

export default OurGemsSection;
