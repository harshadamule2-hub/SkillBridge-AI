
import { useEffect, useState } from "react";
import {
  Target,
  CheckCircle,
  XCircle,
  BriefcaseBusiness,
  TrendingUp
} from "lucide-react";

import API from "../services/api";

function SkillGapAnalysis() {
  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await API.get("/jobs");
        setJobs(response.data.jobs || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load job roles."
        );
      }
    };

    fetchJobs();
  }, []);

  const handleAnalyze = async () => {
    if (!selectedJob) {
      setError("Please select a job role first.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setAnalysis(null);

      const response = await API.post("/skills/analyze", {
        jobId: selectedJob
      });

      setAnalysis(response.data);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Skill analysis failed."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="skill-gap-page">
      <div className="skill-gap-container">

        <div className="skill-gap-heading">
          <Target size={38} />
          <div>
            <h1>Skill Gap Analysis</h1>
            <p>
              Discover which skills you need to improve for your dream job.
            </p>
          </div>
        </div>

        <div className="skill-gap-card">
          <h2>Select Your Career Role</h2>
          <p>Choose a job role to compare your existing skills.</p>

          <select
            value={selectedJob}
            onChange={(e) => {
              setSelectedJob(e.target.value);
              setAnalysis(null);
              setError("");
            }}
          >
            <option value="">Choose a job role</option>

            {jobs.map((job) => (
              <option key={job._id} value={job._id}>
                {job.title} - {job.company}
              </option>
            ))}
          </select>

          <button
            onClick={handleAnalyze}
            disabled={loading || !selectedJob}
          >
            {loading ? "Analyzing..." : "Analyze My Skills"}
          </button>

          {error && (
            <p className="skill-gap-error">{error}</p>
          )}
        </div>

        {analysis && (
          <div className="skill-gap-results">

            <div className="skill-match-card">
              <TrendingUp size={30} />

              <h2>Skill Match Percentage</h2>

              <div className="skill-match-score">
                {analysis.matchPercentage}%
              </div>

              <p>
                {analysis.message}
              </p>

              <div className="skill-progress">
                <div
                  style={{
                    width: `${analysis.matchPercentage}%`
                  }}
                />
              </div>
            </div>

            <div className="skill-gap-card">
              <h2>
                <BriefcaseBusiness size={22} />
                {analysis.jobTitle}
              </h2>

              <p>{analysis.company}</p>

              <div className="skill-gap-columns">

                <div>
                  <h3>
                    <CheckCircle color="green" size={19} />
                    Matched Skills
                  </h3>

                  {analysis.matchedSkills.length > 0 ? (
                    analysis.matchedSkills.map((skill) => (
                      <span className="matched-skill" key={skill}>
                        {skill}
                      </span>
                    ))
                  ) : (
                    <p>No matching skills found.</p>
                  )}
                </div>

                <div>
                  <h3>
                    <XCircle color="red" size={19} />
                    Missing Skills
                  </h3>

                  {analysis.missingSkills.length > 0 ? (
                    analysis.missingSkills.map((skill) => (
                      <span className="missing-skill" key={skill}>
                        {skill}
                      </span>
                    ))
                  ) : (
                    <p>No missing skills found!</p>
                  )}
                </div>

              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}

export default SkillGapAnalysis;
