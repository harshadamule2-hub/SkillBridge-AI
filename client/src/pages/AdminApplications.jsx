
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  ArrowLeft,
  FileText,
  RefreshCw,
  Search,
  ClipboardList
} from "lucide-react";

import API from "../services/api";

function AdminApplications() {
  const [applications, setApplications] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const statuses = [
    "Applied",
    "Shortlisted",
    "Interview",
    "Selected",
    "Rejected"
  ];

  const fetchApplications = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/admin/applications");

      setApplications(response.data.applications || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to fetch applications."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  
const handleStatusChange = async (applicationId, newStatus) => {
  try {
    const response = await API.put(
      `/admin/applications/${applicationId}/status`,
      { status: newStatus }
    );

    console.log("Status Update Response:", response.data);

    if (response.data.success) {
      setApplications((previous) =>
        previous.map((application) =>
          application._id === applicationId
            ? {
                ...application,
                status: response.data.application.status
              }
            : application
        )
      );
    }
  } catch (err) {
    console.error("Status Update Error:", err.response?.data || err);

    alert(
      err.response?.data?.message ||
      "Unable to update application status."
    );
  }
};


  const filteredApplications = applications.filter((application) => {
    const student = application.student || {};

    const searchText = [
      student.name,
      student.email,
      application.jobTitle,
      application.company
    ].join(" ").toLowerCase();

    const matchesSearch = searchText.includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" ||
      application.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  if (loading) {
    return (
      <div className="admin-loading">
        Loading Applications...
      </div>
    );
  }

  return (
    <div className="admin-dashboard admin-applications-page">

      <Link to="/admin-dashboard" className="admin-refresh-btn">
        <ArrowLeft size={17} />
        Back to Dashboard
      </Link>

      <div className="admin-header">
        <div>
          <h1>Manage Applications</h1>
          <p>View and manage student job applications.</p>
        </div>

        <button
          className="admin-refresh-btn"
          onClick={fetchApplications}
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      {error && (
        <div className="admin-error">
          {error}
          <button onClick={fetchApplications}>
            Try Again
          </button>
        </div>
      )}

      {!error && (
        <>

          {/* Application Status Summary */}

          <div className="admin-extra-stats">

            <div className="admin-extra-card">
              <FileText size={25} />
              <div>
                <h3>{applications.length}</h3>
                <p>Total Applications</p>
              </div>
            </div>

            {statuses.map((status) => (
              <div className="admin-extra-card" key={status}>
                <ClipboardList size={25} />
                <div>
                  <h3>
                    {applications.filter(
                      (app) => app.status === status
                    ).length}
                  </h3>
                  <p>{status}</p>
                </div>
              </div>
            ))}

          </div>

          {/* Search and Status Filter */}

          <div className="admin-search-box">

            <Search size={18} />

            <input
              type="text"
              placeholder="Search student, email, job or company..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>

              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>

          </div>

          {/* Applications Table Heading */}

          <div className="admin-section-header">
            <div>
              <h2>Student Applications</h2>
              <p>Update application status from the table.</p>
            </div>

            <span className="admin-student-count">
              {filteredApplications.length} Applications
            </span>
          </div>

          {/* Applications Table */}

          {filteredApplications.length === 0 ? (
            <div className="admin-empty">
              <FileText size={40} />
              <h3>No applications found.</h3>
              <p>Try changing your search or status filter.</p>
            </div>
          ) : (

            <div className="admin-table-wrapper">

              <table className="admin-students-table">

                <thead>
                  <tr>
                    <th>Student</th>
                    <th>Job Title</th>
                    <th>Company</th>
                    <th>Location</th>
                    <th>Application Date</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>

                  {filteredApplications.map((application) => (
                    <tr key={application._id}>

                      <td>
                        <strong>
                          {application.student?.name || "Deleted Student"}
                        </strong>
                        <br />
                        {application.student?.email || "Unavailable"}
                      </td>

                      <td>{application.jobTitle}</td>

                      <td>{application.company}</td>

                      <td>{application.location || "Not added"}</td>

                      <td>
                        {application.applicationDate
                          ? new Date(
                              application.applicationDate
                            ).toLocaleDateString("en-IN")
                          : "Not available"}
                      </td>

                      <td>
                        <select
                          className="application-status-select"
                          value={application.status}
                          onChange={(e) =>
                            handleStatusChange(
                              application._id,
                              e.target.value
                            )
                          }
                        >
                          {statuses.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>
                      </td>

                    </tr>
                  ))}

                </tbody>

              </table>

            </div>
          )}

        </>
      )}

    </div>
  );
}

export default AdminApplications;
