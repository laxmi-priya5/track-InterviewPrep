import { Link, useLocation } from "react-router-dom";
import { SUBJECTS } from "../utils/subjectsData";

const Sidebar = () => {
  const location = useLocation();

  return (
    <aside className="w-64 bg-white shadow-lg min-h-screen p-4">
      <h1 className="text-2xl font-bold mb-6">- InterviewTracker
</h1>

      <nav className="space-y-2">
        <Link
          to="/"
          className={`block px-3 py-2 rounded ${
            location.pathname === "/" ? "bg-gray-200 font-medium" : ""
          }`}
        >
          Dashboard
        </Link>

        {Object.keys(SUBJECTS).map(subject => (
          <Link
            key={subject}
            to={`/subject/${subject}`}
            className={`block px-3 py-2 rounded capitalize ${
              location.pathname.includes(subject)
                ? "bg-gray-200 font-medium"
                : ""
            }`}
          >
            {subject}
          </Link>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
