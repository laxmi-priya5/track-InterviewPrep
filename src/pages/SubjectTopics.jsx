


import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import TopicItem from "../components/TopicItem";
import { SUBJECTS } from "../utils/subjectsData";

const SubjectTopics = () => {
  const { name } = useParams();

  // ✅ initialize properly based on localStorage or SUBJECTS
  const [topics, setTopics] = useState(() => {
    const stored = localStorage.getItem(name);
    return stored
      ? JSON.parse(stored)
      : SUBJECTS[name].map((title, index) => ({
          id: index,
          title,
          completed: false,
        }));
  });

  useEffect(() => {
    const stored = localStorage.getItem(name);
    const newTopics = stored
      ? JSON.parse(stored)
      : SUBJECTS[name].map((title, index) => ({
          id: index,
          title,
          completed: false,
        }));

    setTopics(newTopics);
  }, [name]);

  useEffect(() => {
    localStorage.setItem(name, JSON.stringify(topics));
  }, [topics, name]);

  const toggleTopic = (id) => {
    setTopics((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  return (
    <>
      <h1 className="text-2xl font-bold capitalize mb-4">
        {name} Topics
      </h1>

      <div className="bg-white rounded-xl shadow p-4 space-y-3">
        {topics.map((topic) => (
          <TopicItem
            key={topic.id}
            topic={topic}
            onToggle={toggleTopic}
          />
        ))}
      </div>
    </>
  );
};

export default SubjectTopics;
