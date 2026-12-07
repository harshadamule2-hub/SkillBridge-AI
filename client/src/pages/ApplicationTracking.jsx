
import { useEffect, useState } from "react";
import {
  Plus,
  Trash2,
  BriefcaseBusiness,
  Clock,
  CheckCircle,
  XCircle
} from "lucide-react";

import API from "../services/api";

function ApplicationTracking() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    jobTitle: "",
    company: "",
    location: "",
    applicationDate: new Date().toISOString().split("T")[0],
    notes: ""
  });

  const fetchApplications = async () => {
    try {
      setLoading(true);
      const response = await API.get("/applications");
      setApplications(response.data.applications || []);
      setError("");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load applications."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      await API.post("/applications", formData);

      setSuccess("Job application added successfully!");

      setFormData({
        jobTitle: "",
        company: "",
        location: "",
        applicationDate: new Date().toISOString().split("T")[0],
        notes: ""
      });

      fetchApplications();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to add application."
      );
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await API.put(`/applications/${id}`, { status });
      setSuccess("Application status updated!");
      fetchApplications();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to update status."
      );
    }
  };

  const deleteApplication = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/applications/${id}`);
      setSuccess("Application deleted successfully!");
      fetchApplications();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to delete application."
      );
    }
  };

  const getStatusClass = (status) => {
    return status.toLowerCase().replace(/\s+/g, "-");
  };

  const appliedCount = applications.filter(
    (app) => app.status === "Applied"
  ).length;

  const interviewCount = applications.filter(
    (app) => app.status === "Interview"
  ).length;

  const selectedCount = applications.filter(
    (app) => app.status === "Selected"
  ).length;

  return (
    <div className="application-page">
      <div className="application-header">
        <div>
          <h1>Application Tracking</h1>
          <p>Track and manage your job applications in one place.</p>
        </div>
      </div>

      {error && <div className="application-message error">{error}</div>}
      {success && <div className="application-message success">{success}</div>}

      <div className="application-stats">
        <div className="application-stat-card">
          <BriefcaseBusiness />
          <div>
            <h3>{applications.length}</h3>
            <p>Total Applications</p>
          </div>
        </div>

        <div className="application-stat-card">
          <Clock />
          <div>
            <h3>{appliedCount}</h3>
            <p>Applied</p>
          </div>
        </div>

        <div className="application-stat-card">
          <CheckCircle />
          <div>
            <h3>{interviewCount}</h3>
            <p>Interviews</p>
          </div>
        </div>

        <div className="application-stat-card">
          <XCircle />
          <div>
            <h3>{selectedCount}</h3>
            <p>Selected</p>
          </div>
        </div>
      </div>

      <div className="application-form-card">
        <h2><Plus size={21} /> Add Job Application</h2>

        <form onSubmit={handleSubmit} className="application-form">
          <div className="application-form-grid">
            <div>
              <label>Job Title</label>
              <input
                type="text"
                name="jobTitle"
                placeholder="e.g. Frontend Developer"
                value={formData.jobTitle}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>Company Name</label>
              <input
                type="text"
                name="company"
                placeholder="e.g. Google"
                value={formData.company}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>Location</label>
              <input
                type="text"
                name="location"
                placeholder="e.g. Pune"
                value={formData.location}
                onChange={handleChange}
              />
            </div>

            <div>
              <label>Application Date</label>
              <input
                type="date"
                name="applicationDate"
                value={formData.applicationDate}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div>
            <label>Notes</label>
            <textarea
              name="notes"
              placeholder="Add any notes about this application..."
              value={formData.notes}
              onChange={handleChange}
              rows="3"
            />
          </div>

          <button type="submit" className="application-submit-btn">
            <Plus size={18} />
            Add Application
          </button>
        </form>
      </div>

      <div className="application-list-card">
        <h2>My Applications</h2>

        {loading ? (
          <p>Loading applications...</p>
        ) : applications.length === 0 ? (
          <div className="application-empty">
            <BriefcaseBusiness size={40} />
            <h3>No applications yet</h3>
            <p>Add your first job application using the form above.</p>
          </div>
        ) : (
          <div className="application-table-wrapper">
            <table className="application-table">
              <thead>
                <tr>
                  <th>Job Details</th>
                  <th>Applied Date</th>
                  <th>Status</th>
                  <th>Notes</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {applications.map((app) => (
                  <tr key={app._id}>
                    <td>
                      <strong>{app.jobTitle}</strong>
                      <p>{app.company}</p>
                      <small>{app.location}</small>
                    </td>

                    <td>
                      {new Date(app.applicationDate).toLocaleDateString()}
                    </td>

                    <td>
                      <select
                        className={`application-status ${getStatusClass(app.status)}`}
                        value={app.status}
                        onChange={(e) =>
                          updateStatus(app._id, e.target.value)
                        }
                      >
                        <option value="Applied">Applied</option>
                        <option value="Shortlisted">Shortlisted</option>
                        <option value="Interview">Interview</option>
                        <option value="Selected">Selected</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                    </td>

                    <td>{app.notes || "No notes"}</td>

                    <td>
                      <button
                        type="button"
                        className="application-delete-btn"
                        onClick={() => deleteApplication(app._id)}
                        title="Delete application"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default ApplicationTracking;
