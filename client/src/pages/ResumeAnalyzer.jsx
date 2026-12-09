
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  Upload,
  FileText,
  ArrowLeft,
  CheckCircle,
  XCircle,
  Target,
  AlertCircle
} from "lucide-react";

import API from "../services/api";

function ResumeAnalyzer() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [downloading, setDownloading] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [resumeUrl, setResumeUrl] = useState("");
  const [analysis, setAnalysis] = useState(null);

  // Fetch saved resume analysis
  const fetchAnalysis = async () => {
    try {
      const response = await API.get("/resume/analysis");

      setAnalysis(response.data.analysis);
      setResumeUrl(response.data.resume);

    } catch (err) {
      if (err.response?.status !== 404) {
        setError(
          err.response?.data?.message ||
          "Unable to load resume analysis."
        );
      }
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    fetchAnalysis();
  }, []);

  // Handle PDF selection
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];

    setMessage("");
    setError("");

    if (!selectedFile) {
      setFile(null);
      return;
    }

    if (
      selectedFile.type !== "application/pdf" ||
      !selectedFile.name.toLowerCase().endsWith(".pdf")
    ) {
      setFile(null);
      setError("Please select a PDF file only.");
      e.target.value = "";
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setFile(null);
      setError("File size must be less than 5 MB.");
      e.target.value = "";
      return;
    }

    setFile(selectedFile);
  };

  // Upload and analyze resume
  const handleUpload = async (e) => {
    e.preventDefault();

    if (!file) {
      setError("Please select a resume first.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setMessage("");

      const formData = new FormData();
      formData.append("resume", file);

      const response = await API.post(
        "/resume/upload",
        formData
      );

      setMessage(response.data.message);
      setAnalysis(response.data.analysis);
      setResumeUrl(response.data.resume);

      setFile(null);
      e.target.reset();

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Resume upload failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Open resume through protected API
  const handleViewResume = async () => {
    try {
      setDownloading(true);
      setError("");

      const response = await API.get("/resume/download", {
        responseType: "blob"
      });

      const fileURL = window.URL.createObjectURL(response.data);

      const newWindow = window.open(fileURL, "_blank");

      if (!newWindow) {
        const link = document.createElement("a");
        link.href = fileURL;
        link.download = "MyResume.pdf";
        document.body.appendChild(link);
        link.click();
        link.remove();
      }

      setTimeout(() => {
        window.URL.revokeObjectURL(fileURL);
      }, 60000);

    } catch (err) {
      setError(
        "Unable to open your resume. Please try again."
      );
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="resume-page">
      <div className="resume-container">

        <Link to="/dashboard" className="resume-back">
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        <div className="resume-heading">
          <FileText size={42} />

          <div>
            <h1>AI Resume Analyzer</h1>
            <p>
              Upload your resume and check its ATS compatibility.
            </p>
          </div>
        </div>

        <div className="resume-card">

          <div className="resume-icon">
            <Upload size={40} />
          </div>

          <h2>Upload Your Resume</h2>

          <p>Select your latest resume in PDF format.</p>

          <form onSubmit={handleUpload}>

            <label className="resume-upload-box">
              <Upload size={28} />

              <span>
                {file
                  ? file.name
                  : "Click here to select your PDF resume"}
              </span>

              <small>
                PDF format · Maximum file size: 5 MB
              </small>

              <input
                type="file"
                accept=".pdf,application/pdf"
                onChange={handleFileChange}
              />
            </label>

            {file && (
              <div className="selected-file">
                <FileText size={20} />

                <div>
                  <b>{file.name}</b>

                  <small>
                    {(file.size / (1024 * 1024)).toFixed(2)} MB
                  </small>
                </div>
              </div>
            )}

            {message && (
              <div className="resume-success">
                <CheckCircle size={18} />
                {message}
              </div>
            )}

            {error && (
              <div className="resume-error">
                <XCircle size={18} />
                {error}
              </div>
            )}

            <button
              type="submit"
              className="resume-upload-button"
              disabled={loading || !file}
            >
              <Upload size={18} />

              {loading
                ? "Analyzing Resume..."
                : "Upload & Analyze"}
            </button>

          </form>

          {resumeUrl && (
            <button
              type="button"
              onClick={handleViewResume}
              className="resume-view-link"
              disabled={downloading}
            >
              <FileText size={18} />

              {downloading
                ? "Opening Resume..."
                : "View Uploaded Resume"}
            </button>
          )}

        </div>

        {fetching ? (
          <p className="resume-loading">
            Loading your analysis...
          </p>
        ) : analysis ? (

          <div className="ats-results">

            <div className="ats-score-card">
              <Target size={30} />

              <h2>ATS Compatibility Score</h2>

              <div className="ats-score">
                {analysis.score}
                <span>/100</span>
              </div>

              <p>
                Your resume's estimated compatibility score
              </p>
            </div>

            <div className="ats-details-card">

              <h2>Resume Section Analysis</h2>

              {analysis.results?.map((item, index) => (
                <div
                  className="ats-result-row"
                  key={index}
                >
                  <div>
                    {item.status === "Found" ? (
                      <CheckCircle color="green" size={20} />
                    ) : (
                      <XCircle color="red" size={20} />
                    )}

                    <span>{item.section}</span>
                  </div>

                  <b>{item.status}</b>
                </div>
              ))}

            </div>

            <div className="ats-details-card">

              <h2>
                <AlertCircle size={22} />
                Improvement Suggestions
              </h2>

              {analysis.suggestions?.length > 0 ? (
                <ul className="ats-suggestions">
                  {analysis.suggestions.map(
                    (suggestion, index) => (
                      <li key={index}>
                        {suggestion}
                      </li>
                    )
                  )}
                </ul>
              ) : (
                <p>No missing sections were detected.</p>
              )}

            </div>

            <div className="ats-details-card">

              <h2>Resume Statistics</h2>

              <p>
                Total words: <b>{analysis.wordCount}</b>
              </p>

            </div>

          </div>

        ) : (

          <div className="resume-info">
            <h3>What happens next?</h3>

            <ul>
              <li>Upload your PDF resume.</li>
              <li>Our system extracts text from the document.</li>
              <li>Get an ATS compatibility score and suggestions.</li>
            </ul>
          </div>

        )}

      </div>
    </div>
  );
}

export default ResumeAnalyzer;
