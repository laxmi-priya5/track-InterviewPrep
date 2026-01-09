const TopicItem = ({ topic, onToggle }) => {
  return (
    <div className="flex items-center justify-between border-b pb-2 last:border-none">
      <span
        className={`text-lg ${
          topic.completed ? "line-through text-gray-400" : ""
        }`}
      >
        {topic.title}
      </span>

      <input
        type="checkbox"
        checked={topic.completed}
        onChange={() => onToggle(topic.id)}
        className="w-5 h-5 accent-green-600"
      />
    </div>
  );
};

export default TopicItem;
