
import { useEffect, useState } from "react";
import {
  BookOpen,
  Search,
  ChevronDown,
  ChevronUp,
  LoaderCircle,
  MessageSquare
} from "lucide-react";

import API from "../services/api";

function InterviewPreparation() {
  const [questions, setQuestions] = useState([]);
  const [category, setCategory] = useState("All");
  const [difficulty, setDifficulty] = useState("All");
  const [search, setSearch] = useState("");
  const [answers, setAnswers] = useState({});
  const [expandedId, setExpandedId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchQuestions();
  }, [category, difficulty]);

  const fetchQuestions = async () => {
    try {
      setLoading(true);
      setError("");

      const params = {};

      if (category !== "All") {
        params.category = category;
      }

      if (difficulty !== "All") {
        params.difficulty = difficulty;
      }

      const response = await API.get("/interview/questions", {
        params
      });

      setQuestions(response.data.questions || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load interview questions."
      );
    } finally {
      setLoading(false);
    }
  };

  const toggleAnswer = async (questionId) => {
    if (expandedId === questionId) {
      setExpandedId(null);
      return;
    }

    setExpandedId(questionId);

    if (answers[questionId]) {
      return;
    }

    try {
      const response = await API.get(
        `/interview/questions/${questionId}/answer`
      );

      setAnswers((previous) => ({
        ...previous,
        [questionId]: response.data.answer
      }));
    } catch (err) {
      setAnswers((previous) => ({
        ...previous,
        [questionId]: "Unable to load the suggested answer. Please try again."
      }));
    }
  };

  const filteredQuestions = questions.filter((item) => {
    const searchText = search.toLowerCase();

    return (
      item.question.toLowerCase().includes(searchText) ||
      item.topic.toLowerCase().includes(searchText)
    );
  });

  const technicalCount = questions.filter(
    (item) => item.category === "Technical"
  ).length;

  const hrCount = questions.filter(
    (item) => item.category === "HR"
  ).length;

  return (
    <div className="interview-page">

      <div className="interview-header">
        <div>
          <span className="interview-eyebrow">
            PLACEMENT PREPARATION
          </span>

          <h1>Interview Preparation</h1>

          <p>
            Practice technical and HR questions to prepare for your next interview.
          </p>
        </div>

        <div className="interview-header-icon">
          <BookOpen size={38} />
        </div>
      </div>

      <div className="interview-stats">

        <div className="interview-stat-card">
          <div className="interview-stat-icon">
            <BookOpen size={22} />
          </div>
          <div>
            <h2>{questions.length}</h2>
            <p>Available Questions</p>
          </div>
        </div>

        <div className="interview-stat-card">
          <div className="interview-stat-icon technical-icon">
            <MessageSquare size={22} />
          </div>
          <div>
            <h2>{technicalCount}</h2>
            <p>Technical Questions</p>
          </div>
        </div>

        <div className="interview-stat-card">
          <div className="interview-stat-icon hr-icon">
            <MessageSquare size={22} />
          </div>
          <div>
            <h2>{hrCount}</h2>
            <p>HR Questions</p>
          </div>
        </div>

      </div>

      <div className="interview-controls">

        <div className="interview-search">
          <Search size={19} />
          <input
            type="text"
            placeholder="Search questions or topics..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Technical">Technical</option>
          <option value="HR">HR</option>
        </select>

        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
        >
          <option value="All">All Difficulties</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>

      </div>

      {loading ? (
        <div className="interview-message">
          <LoaderCircle className="interview-spinner" size={28} />
          <p>Loading interview questions...</p>
        </div>
      ) : error ? (
        <div className="interview-error">
          {error}
          <button onClick={fetchQuestions}>Try Again</button>
        </div>
      ) : filteredQuestions.length === 0 ? (
        <div className="interview-empty">
          <BookOpen size={35} />
          <h3>No questions found</h3>
          <p>Try changing your search or filters.</p>
        </div>
      ) : (
        <div className="interview-question-list">

          {filteredQuestions.map((item, index) => (
            <div className="interview-question-card" key={item._id}>

              <div className="interview-question-top">

                <div className="interview-question-number">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="interview-question-content">

                  <div className="interview-tags">
                    <span className={`interview-category ${item.category.toLowerCase()}`}>
                      {item.category}
                    </span>

                    <span className={`interview-difficulty ${item.difficulty.toLowerCase()}`}>
                      {item.difficulty}
                    </span>

                    <span className="interview-topic">
                      {item.topic}
                    </span>
                  </div>

                  <h3>{item.question}</h3>

                  <button
                    className="interview-answer-button"
                    onClick={() => toggleAnswer(item._id)}
                  >
                    {expandedId === item._id
                      ? "Hide Suggested Answer"
                      : "View Suggested Answer"}

                    {expandedId === item._id
                      ? <ChevronUp size={17} />
                      : <ChevronDown size={17} />}
                  </button>

                </div>

              </div>

              {expandedId === item._id && (
                <div className="interview-answer">

                  <h4>Suggested Answer</h4>

                  {answers[item._id] ? (
                    <p>{answers[item._id]}</p>
                  ) : (
                    <p>Loading answer...</p>
                  )}

                </div>
              )}

            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default InterviewPreparation;
