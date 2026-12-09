
import { useState } from "react";
import {
  Sparkles,
  MessageSquare,
  Send,
  LoaderCircle,
  ClipboardCheck
} from "lucide-react";

import API from "../services/api";

function AIInterviewPreparation() {
  const [category, setCategory] = useState("Technical");
  const [difficulty, setDifficulty] = useState("Beginner");
  const [topic, setTopic] = useState("");

  const [questions, setQuestions] = useState("");
  const [generating, setGenerating] = useState(false);
  const [generateError, setGenerateError] = useState("");

  const [selectedQuestion, setSelectedQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState("");
  const [evaluating, setEvaluating] = useState(false);
  const [evaluationError, setEvaluationError] = useState("");

  const handleGenerate = async () => {
    try {
      setGenerating(true);
      setGenerateError("");
      setQuestions("");
      setFeedback("");
      setSelectedQuestion("");
      setAnswer("");

      const response = await API.post("/ai-interview/generate", {
        category,
        difficulty,
        topic
      });

      setQuestions(response.data.questions);
    } catch (error) {
      setGenerateError(
        error.response?.data?.message ||
        "Unable to generate interview questions. Please try again."
      );
    } finally {
      setGenerating(false);
    }
  };

  const handleEvaluate = async () => {
    if (!selectedQuestion.trim() || !answer.trim()) {
      setEvaluationError("Please enter a question and your answer.");
      return;
    }

    try {
      setEvaluating(true);
      setEvaluationError("");
      setFeedback("");

      const response = await API.post("/ai-interview/evaluate", {
        question: selectedQuestion,
        answer
      });

      setFeedback(response.data.feedback);
    } catch (error) {
      setEvaluationError(
        error.response?.data?.message ||
        "Unable to evaluate your answer. Please try again."
      );
    } finally {
      setEvaluating(false);
    }
  };

  return (
    <div className="ai-interview-page">

      <div className="ai-interview-header">
        <div>
          <h1>AI Interview Preparation</h1>
          <p>
            Practice placement interviews with personalized questions
            and AI-powered feedback.
          </p>
        </div>

        <Sparkles size={42} />
      </div>

      <div className="ai-interview-card">

        <h2>
          <MessageSquare size={22} />
          Generate Interview Questions
        </h2>

        <div className="ai-interview-form">

          <div className="ai-interview-field">
            <label>Interview Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="Technical">Technical</option>
              <option value="HR">HR</option>
              <option value="Mixed">Mixed</option>
            </select>
          </div>

          <div className="ai-interview-field">
            <label>Difficulty Level</label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
            >
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>

          <div className="ai-interview-field">
            <label>Topic (Optional)</label>
            <input
              type="text"
              placeholder="Example: JavaScript, React, DBMS..."
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            />
          </div>

        </div>

        <button
          className="ai-interview-button"
          onClick={handleGenerate}
          disabled={generating}
        >
          {generating ? (
            <>
              <LoaderCircle className="ai-interview-spinner" size={18} />
              Generating Questions...
            </>
          ) : (
            <>
              <Sparkles size={18} />
              Generate AI Questions
            </>
          )}
        </button>

        {generateError && (
          <div className="ai-interview-error">
            {generateError}
          </div>
        )}

      </div>

      {questions && (
        <div className="ai-interview-card ai-interview-results">

          <h2>
            <ClipboardCheck size={22} />
            Your AI-Generated Questions
          </h2>

          <div className="ai-interview-question-text">
            {questions}
          </div>

        </div>
      )}

      <div className="ai-interview-card">

        <h2>
          <Send size={22} />
          Evaluate Your Interview Answer
        </h2>

        <p className="ai-interview-description">
          Enter an interview question and your answer. Gemini will
          evaluate your response and suggest improvements.
        </p>

        <div className="ai-interview-field">
          <label>Interview Question</label>
          <textarea
            rows="3"
            placeholder="Enter the interview question here..."
            value={selectedQuestion}
            onChange={(e) => setSelectedQuestion(e.target.value)}
          />
        </div>

        <div className="ai-interview-field">
          <label>Your Answer</label>
          <textarea
            rows="6"
            placeholder="Write your answer here..."
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
          />
        </div>

        <button
          className="ai-interview-button"
          onClick={handleEvaluate}
          disabled={evaluating}
        >
          {evaluating ? (
            <>
              <LoaderCircle className="ai-interview-spinner" size={18} />
              Evaluating Answer...
            </>
          ) : (
            <>
              <Send size={18} />
              Evaluate My Answer
            </>
          )}
        </button>

        {evaluationError && (
          <div className="ai-interview-error">
            {evaluationError}
          </div>
        )}

        {feedback && (
          <div className="ai-interview-feedback">
            <h3>AI Evaluation Feedback</h3>
            <div className="ai-interview-question-text">
              {feedback}
            </div>
          </div>
        )}

      </div>

    </div>
  );
}

export default AIInterviewPreparation;
