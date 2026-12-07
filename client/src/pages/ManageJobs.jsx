
import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X, BriefcaseBusiness } from "lucide-react";
import API from "../services/api";

function ManageJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    description: "",
    requiredSkills: ""
  });

  const fetchJobs = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/jobs");
      setJobs(response.data.jobs || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load jobs."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const resetForm = () => {
    setFormData({
      title: "",
      company: "",
      location: "",
      description: "",
      requiredSkills: ""
    });
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    const skills = formData.requiredSkills
      .split(",")
      .map(skill => skill.trim())
      .filter(Boolean);

    if (skills.length === 0) {
      setError("Please enter at least one required skill.");
      return;
    }

    const jobData = {
      ...formData,
      requiredSkills: skills
    };

    try {
      if (editingId) {
        await API.put(`/jobs/${editingId}`, jobData);
        setMessage("Job updated successfully.");
      } else {
        await API.post("/jobs", jobData);
        setMessage("Job added successfully.");
      }

      resetForm();
      await fetchJobs();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to save job."
      );
    }
  };

  const handleEdit = (job) => {
    setEditingId(job._id);

    setFormData({
      title: job.title || "",
      company: job.company || "",
      location: job.location || "",
      description: job.description || "",
      requiredSkills: (job.requiredSkills || []).join(", ")
    });

    setMessage("");
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this job?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setMessage("");

      await API.delete(`/jobs/${id}`);
      setMessage("Job deleted successfully.");
      await fetchJobs();

      if (editingId === id) {
        resetForm();
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to delete job."
      );
    }
  };

  return (
    <div className="manage-jobs-page">
      <div className="manage-jobs-header">
        <div>
          <h1>Manage Jobs</h1>
          <p>Add, update and manage job opportunities for students.</p>
        </div>

        <div className="manage-jobs-count">
          <BriefcaseBusiness size={20} />
          {jobs.length} Jobs
        </div>
      </div>

      {message && (
        <div className="manage-jobs-success">{message}</div>
      )}

      {error && (
        <div className="manage-jobs-error">{error}</div>
      )}

      <div className="manage-jobs-form-card">
        <h2>
          {editingId ? "Update Job" : "Add New Job"}
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="manage-jobs-form-grid">
            <div>
              <label>Job Title</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g. Frontend Developer"
                required
              />
            </div>

            <div>
              <label>Company Name</label>
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="e.g. Infosys"
                required
              />
            </div>

            <div>
              <label>Location</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g. Pune"
              />
            </div>

            <div>
              <label>Required Skills</label>
              <input
                type="text"
                name="requiredSkills"
                value={formData.requiredSkills}
                onChange={handleChange}
                placeholder="React, JavaScript, HTML, CSS"
                required
              />
              <small>Separate skills with commas.</small>
            </div>
          </div>

          <div className="manage-jobs-description">
            <label>Job Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter job description..."
              rows="4"
            />
          </div>

          <div className="manage-jobs-actions">
            <button type="submit" className="manage-jobs-submit">
              <Plus size={18} />
              {editingId ? "Update Job" : "Add Job"}
            </button>

            {editingId && (
              <button
                type="button"
                className="manage-jobs-cancel"
                onClick={resetForm}
              >
                <X size={18} />
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="manage-jobs-list-card">
        <h2>All Job Listings</h2>

        {loading ? (
          <p>Loading jobs...</p>
        ) : jobs.length === 0 ? (
          <p>No jobs available yet.</p>
        ) : (
          <div className="manage-jobs-list">
            {jobs.map(job => (
              <div className="manage-job-item" key={job._id}>
                <div className="manage-job-info">
                  <h3>{job.title}</h3>
                  <p>{job.company} · {job.location || "Location not specified"}</p>

                  <div className="manage-job-skills">
                    {(job.requiredSkills || []).map((skill, index) => (
                      <span key={`${job._id}-${index}`}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="manage-job-actions">
                  <button
                    type="button"
                    onClick={() => handleEdit(job)}
                    title="Edit job"
                  >
                    <Pencil size={17} />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(job._id)}
                    title="Delete job"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ManageJobs;
