import ProgressBar from "./Progressbar";


const TopicCard = ({ topic }) => {
  return (
    <div className="border rounded-lg p-4 shadow-sm hover:shadow-md transition">
      <h3 className="text-lg font-semibold mb-2">{topic.name}</h3>

      <p className="text-sm text-gray-500 mb-3">
        {topic.completed} / {topic.total} completed
      </p>

      <ProgressBar
        completed={topic.completed}
        total={topic.total}
      />

    </div>
  );
};

export default TopicCard;
