
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Users,
  BriefcaseBusiness,
  FileText,
  CheckCircle,
  MessageSquare,
  ShieldCheck,
  RefreshCw,
  GraduationCap,
  BookOpen,
  Trash2
} from "lucide-react";

import API from "../services/api";

function AdminDashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState({});
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [searchLoading, setSearchLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch dashboard data and search students
  const fetchAdminData = async (searchValue = search) => {
    try {
      setSearchLoading(true);
      setError("");

      const [statsResponse, studentsResponse] = await Promise.all([
        API.get("/admin/stats"),
        API.get(
          `/admin/students?search=${encodeURIComponent(searchValue)}`
        )
      ]);

      setStats(statsResponse.data.stats || {});
      setStudents(studentsResponse.data.students || []);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load admin dashboard."
      );
    } finally {
      setLoading(false);
      setSearchLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData("");
  }, []);

const handleDeleteStudent = async (student) => {
  const confirmed = window.confirm(
    `Are you sure you want to delete ${student.name}'s account? This action cannot be undone.`
  );

  if (!confirmed) return;

  try {
    await API.delete(`/admin/students/${student._id}`);

    alert("Student account deleted successfully.");

    await fetchAdminData();
  } catch (err) {
    alert(
      err.response?.data?.message ||
      "Unable to delete student account."
    );
  }
};


  const statCards = [
    {
      title: "Total Students",
      value: stats.totalStudents || 0,
      icon: <Users size={25} />,
      className: "admin-blue"
    },
    {
      title: "Total Jobs",
      value: stats.totalJobs || 0,
      icon: <BriefcaseBusiness size={25} />,
      className: "admin-purple"
    },
    {
      title: "Total Applications",
      value: stats.totalApplications || 0,
      icon: <FileText size={25} />,
      className: "admin-orange"
    },
    {
      title: "Selected Students",
      value: stats.selectedStudents || 0,
      icon: <CheckCircle size={25} />,
      className: "admin-green"
    },
    {
      title: "Shortlisted Students",
      value: stats.shortlistedStudents || 0,
      icon: <GraduationCap size={25} />,
      className: "admin-pink"
    },
    {
  title: "Interview Applications",
  value: stats.interviewApplications || 0,
  icon: <MessageSquare size={25} />,
  className: "admin-cyan"
},
{
  title: "Applied Applications",
  value: stats.appliedApplications || 0,
  icon: <FileText size={25} />,
  className: "admin-orange"
},
{
  title: "Rejected Applications",
  value: stats.rejectedApplications || 0,
  icon: <ShieldCheck size={25} />,
  className: "admin-pink"
}
  ];

  if (loading) {
    return (
      <div className="admin-loading">
        Loading Admin Dashboard...
      </div>
    );
  }

  return (
    <div className="admin-dashboard">

      <div className="admin-header">
        <div>
          <h1>Admin Dashboard</h1>
          <p>
            Monitor students, jobs and placement activities.
          </p>
        </div>

        <div className="admin-header-actions">
          <button
            className="admin-refresh-btn"
            onClick={() => fetchAdminData()}
            disabled={searchLoading}
          >
            <RefreshCw size={17} />
            Refresh
          </button>

          <button
            className="admin-manage-btn"
            onClick={() => navigate("/manage-jobs")}
          >
            <BriefcaseBusiness size={17} />
            Manage Jobs
          </button>

          <button
            className="admin-manage-btn"
            onClick={() => navigate("/manage-courses")}
          >
            <BookOpen size={17} />
            Manage Courses
          </button>
          <button
  className="admin-manage-btn"
  onClick={() => navigate("/admin-applications")}
>
  <FileText size={17} />
  Manage Applications
</button>
        </div>
      </div>

      {error && (
        <div className="admin-error">
          {error}
          <button onClick={() => fetchAdminData()}>
            Try Again
          </button>
        </div>
      )}

      {!error && (
        <>
          <div className="admin-stats-grid">
            {statCards.map((card, index) => (
              <div className="admin-stat-card" key={index}>
                <div className={`admin-stat-icon ${card.className}`}>
                  {card.icon}
                </div>

                <div>
                  <h2>{card.value}</h2>
                  <p>{card.title}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="admin-extra-stats">
            <div className="admin-extra-card">
              <BookOpen size={25} />
              <div>
                <h3>{stats.totalInterviewQuestions || 0}</h3>
                <p>Interview Questions</p>
              </div>
            </div>

            <div className="admin-extra-card">
              <ShieldCheck size={25} />
              <div>
                <h3>{stats.totalAdmins || 0}</h3>
                <p>Total Administrators</p>
              </div>
            </div>
          </div>

          <div className="admin-students-section">

            <div className="admin-search-box">
              <input
                type="text"
                placeholder="Search by name, email, college or branch..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    fetchAdminData();
                  }
                }}
              />

              <button
                onClick={() => fetchAdminData()}
                disabled={searchLoading}
              >
                {searchLoading ? "Searching..." : "Search"}
              </button>
            </div>

            <div className="admin-section-header">
              <div>
                <h2>Registered Students</h2>
                <p>
                  View all students registered on SkillBridge AI.
                </p>
              </div>

              <span className="admin-student-count">
                {students.length} Students
              </span>
            </div>

            {students.length === 0 ? (
              <div className="admin-empty">
                <Users size={40} />
                <h3>No students found.</h3>
                <p>
                  Try another search or check registered student accounts.
                </p>
              </div>
            ) : (
              <div className="admin-table-wrapper">
                <table className="admin-students-table">
                  <thead>
                    <tr>
                      <th>Student Name</th>
                      <th>Email</th>
                      <th>College</th>
                      <th>Branch</th>
                      <th>Graduation Year</th>
                      <th>Skills</th>
                      <th>Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {students.map((student) => (
                      <tr key={student._id}>
                        <td>
  <button
    className="student-name-link"
    onClick={() => navigate(`/admin/students/${student._id}`)}
  >
    {student.name || "Not added"}
  </button>
</td>
                        <td>{student.email}</td>
                        <td>{student.college || "Not added"}</td>
                        <td>{student.branch || "Not added"}</td>
                        <td>{student.graduationYear || "Not added"}</td>
                        <td>
                          {student.skills?.length > 0
                            ? student.skills.join(", ")
                            : "No skills added"}
                        </td>
                        <td>
  <button
    className="student-delete-btn"
    onClick={() => handleDeleteStudent(student)}
  >
    <Trash2 size={16} />
    Delete
  </button>
</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

          </div>
        </>
      )}
    </div>
  );
}

export default AdminDashboard;
