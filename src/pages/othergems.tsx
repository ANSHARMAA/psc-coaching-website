import StudentBar from "@/components/ui/studentbar";

const students = [
  {
    name: "Nihal Poojary",
    percentage: "96.20%",
    board: "10th SSC Board",
    rankHolder: true,
    image: "/placeholder.svg",
  },
  {
    name: "Dev Chauhan",
    percentage: "94.60%",
    board: "10th SSC Board",
    rankHolder: true,
    image: "/placeholder.svg",
  },
  {
    name: "Ayaan Khan",
    percentage: "92.40%",
    board: "10th SSC Board",
    image: "/placeholder.svg",
  },
];

const MoreGems = () => {
  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">
      
      {/* Heading */}
      <h1 className="text-3xl font-bold text-center text-blue-900 mb-10">
        💎 More Gems
      </h1>

      {/* List */}
      <div className="max-w-4xl mx-auto space-y-4">
        {students.map((student, index) => (
          <StudentBar key={index} student={student} />
        ))}
      </div>
    </div>
  );
};

export default MoreGems;
