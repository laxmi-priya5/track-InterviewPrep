import { Link } from "react-router-dom";
import ProgressBar from "../components/Progressbar";
import { SUBJECTS } from "../utils/subjectsData";

const Dashboard = () => {
  const getProgress = (subject) => {
    const stored = localStorage.getItem(subject);
    if (!stored) {
      return { completed: 0, total: SUBJECTS[subject].length };
    }

    const topics = JSON.parse(stored);
    const completed = topics.filter(t => t.completed).length;
    return { completed, total: topics.length };
  };

  return (
    <>
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {Object.keys(SUBJECTS).map(subject => {
          const { completed, total } = getProgress(subject);

          return (
            <Link
              key={subject}
              to={`/subject/${subject}`}
              className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition"
            >
              <h2 className="text-xl font-semibold capitalize mb-3">
                {subject}
              </h2>

              <ProgressBar completed={completed} total={total} />

              <p className="mt-2 text-sm text-gray-500">
                {completed} / {total} completed
              </p>
            </Link>
          );
        })}
      </div>
    </>
  );
};

export default Dashboard;
