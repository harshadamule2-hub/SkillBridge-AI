
import { useState } from "react";
import { Sparkles, FileText, LoaderCircle } from "lucide-react";
import API from "../services/api";

function AIResumeImprovement() {
  const [suggestions, setSuggestions] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleImproveResume = async () => {
    try {
      setLoading(true);
      setError("");
      setSuggestions("");

      const response = await API.post("/ai-resume/improve");

      setSuggestions(response.data.suggestions);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to generate AI resume suggestions."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ai-resume-page">
      <div className="ai-resume-header">
        <div>
          <h1>AI Resume Improvement</h1>
          <p>
            Get personalized resume improvement suggestions
            powered by Google Gemini AI.
          </p>
        </div>

        <Sparkles size={40} />
      </div>

      <div className="ai-resume-card">
        <FileText size={45} />

        <h2>Improve Your Resume with AI</h2>

        <p>
          Our AI assistant will review your uploaded resume and
          suggest improvements to your professional summary,
          skills, projects and overall presentation.
        </p>

        <button
          className="ai-resume-button"
          onClick={handleImproveResume}
          disabled={loading}
        >
          {loading ? (
            <>
              <LoaderCircle className="spin-icon" size={18} />
              Analyzing Resume...
            </>
          ) : (
            <>
              <Sparkles size={18} />
              Generate AI Suggestions
            </>
          )}
        </button>

        <p className="ai-resume-privacy">
          Your resume text will be sent to Google Gemini to generate
          suggestions. Do not upload sensitive information you do not
          want processed.
        </p>
      </div>

      {error && (
        <div className="ai-resume-error">
          {error}
        </div>
      )}

      {suggestions && (
        <div className="ai-resume-results">
          <h2>
            <Sparkles size={22} />
            AI Resume Suggestions
          </h2>

          <div className="ai-resume-suggestion-text">
            {suggestions}
          </div>
        </div>
      )}
    </div>
  );
}

export default AIResumeImprovement;
