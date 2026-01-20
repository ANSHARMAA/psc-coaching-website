import { Trophy, BookOpen } from "lucide-react";

interface Student {
  name: string;
  percentage: string;
  board: string;
  rankHolder?: boolean;
  image: string;
}

interface Props {
  student: Student;
}

const StudentBar = ({ student }: Props) => {
  return (
    <div className="flex items-center gap-4 bg-white rounded-xl p-4 shadow-sm">
      
      {/* Profile Image */}
      <img
        src={student.image}
        alt={student.name}
        className="w-14 h-14 rounded-full object-cover border"
      />

      {/* Details */}
      <div className="flex-1">
        <h3 className="text-lg font-semibold text-gray-900">
          {student.name}
        </h3>

        <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
          <span className="flex items-center gap-1">
            <BookOpen size={16} />
            {student.board}
          </span>

          {student.rankHolder && (
            <span className="flex items-center gap-1 text-blue-700 font-medium">
              <Trophy size={16} />
              Rank Holder
            </span>
          )}
        </div>
      </div>

      {/* Percentage */}
      <div className="text-xl font-bold text-orange-500">
        {student.percentage}
      </div>
    </div>
  );
};

export default StudentBar;
