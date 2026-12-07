
import { useEffect, useState } from "react";
import {
  BriefcaseBusiness,
  MapPin,
  TrendingUp,
  CheckCircle,
  XCircle,
  Target
} from "lucide-react";

import API from "../services/api";

function JobRecommendations() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        const response = await API.get("/jobs/recommendations");

        setJobs(response.data.recommendations || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load job recommendations."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendations();
  }, []);

  if (loading) {
    return <div className="recommendation-page">Loading recommendations...</div>;
  }

  return (
    <div className="recommendation-page">
      <div className="recommendation-container">

        <div className="recommendation-heading">
          <Target size={36} />
          <div>
            <h1>Job Recommendations</h1>
            <p>Discover jobs that match your skills.</p>
          </div>
        </div>

        {error && (
          <p className="recommendation-error">{error}</p>
        )}

        {!error && jobs.length === 0 && (
          <p>No job recommendations available.</p>
        )}

        <div className="recommendation-list">
          {jobs.map((job) => (
            <div className="recommendation-card" key={job._id}>

              <div className="recommendation-card-header">
                <div>
                  <h2>{job.title}</h2>
                  <p>{job.company}</p>
                  <span>
                    <MapPin size={15} />
                    {job.location}
                  </span>
                </div>

                <div className="recommendation-score">
                  <TrendingUp size={20} />
                  <strong>{job.matchPercentage}%</strong>
                  <small>Skill Match</small>
                </div>
              </div>

              <div className="recommendation-progress">
                <div
                  style={{ width: `${job.matchPercentage}%` }}
                />
              </div>

              <div className="recommendation-skills">
                <div>
                  <h3>
                    <CheckCircle size={18} color="green" />
                    Matched Skills
                  </h3>

                  {job.matchedSkills.length > 0 ? (
                    job.matchedSkills.map((skill) => (
                      <span className="recommendation-match" key={skill}>
                        {skill}
                      </span>
                    ))
                  ) : (
                    <p>No matched skills yet.</p>
                  )}
                </div>

                <div>
                  <h3>
                    <XCircle size={18} color="red" />
                    Skills to Learn
                  </h3>

                  {job.missingSkills.length > 0 ? (
                    job.missingSkills.map((skill) => (
                      <span className="recommendation-missing" key={skill}>
                        {skill}
                      </span>
                    ))
                  ) : (
                    <p>You have all the listed required skills!</p>
                  )}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default JobRecommendations;
