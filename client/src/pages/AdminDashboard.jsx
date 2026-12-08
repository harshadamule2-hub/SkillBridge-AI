
import { useEffect, useState } from "react";

import {
  Users,
  BriefcaseBusiness,
  FileText,
  CheckCircle,
  GraduationCap,
  Clock,
  RefreshCw,
  PlusCircle,
   BookOpen
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import API from "../services/api";

function AdminDashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState(null);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch admin dashboard data
  const fetchAdminData = async () => {
    try {
      setLoading(true);
      setError("");

      const [statsResponse, studentsResponse] = await Promise.all([
        API.get("/admin/stats"),
        API.get("/admin/students")
      ]);

      setStats(statsResponse.data.stats);
      setStudents(studentsResponse.data.students || []);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load admin dashboard."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  // Loading state
  if (loading) {
    return (
      <div className="admin-page">
        <p>Loading admin dashboard...</p>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="admin-page">
        <div className="admin-error">{error}</div>

        <button onClick={fetchAdminData}>
          Try Again
        </button>
      </div>
    );
  }

  // Dashboard statistics
  const statCards = [
    {
      title: "Total Students",
      value: stats?.totalStudents || 0,
      icon: Users
    },
    {
      title: "Total Jobs",
      value: stats?.totalJobs || 0,
      icon: BriefcaseBusiness
    },
    {
      title: "Applications",
      value: stats?.totalApplications || 0,
      icon: FileText
    },
    {
      title: "Selected Applications",
      value: stats?.selectedStudents || 0,
      icon: CheckCircle
    },
    {
      title: "Shortlisted",
      value: stats?.shortlistedStudents || 0,
      icon: GraduationCap
    },
    {
      title: "Interview Stage",
      value: stats?.interviewApplications || 0,
      icon: Clock
    }
  ];

  return (
    <div className="admin-page">

      {/* Dashboard Header */}
      <div className="admin-header">
        <div>
          <h1>Admin Dashboard</h1>
          <p>
            Monitor students, jobs and placement activities.
          </p>
        </div>

        <div className="admin-header-actions">

         {/* Manage Jobs Button */}
<button
  className="admin-manage-jobs-btn"
  onClick={() => navigate("/manage-jobs")}
>
  <PlusCircle size={17} />
  Manage Jobs
</button>

{/* Manage Courses Button */}
<button
  className="admin-manage-jobs-btn"
  onClick={() => navigate("/manage-courses")}
>
  <BookOpen size={17} />
  Manage Courses
</button>

{/* Refresh Button */}
<button
  className="admin-refresh-btn"
  onClick={fetchAdminData}
>
  <RefreshCw size={17} />
  Refresh
</button>

        </div>
      </div>

      {/* Statistics Cards */}
      <div className="admin-stats-grid">
        {statCards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              className="admin-stat-card"
              key={card.title}
            >
              <div className="admin-stat-icon">
                <Icon size={24} />
              </div>

              <div>
                <h3>{card.value}</h3>
                <p>{card.title}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Additional Statistics */}
      <div className="admin-extra-stats">
        <div>
          <h3>{stats?.totalInterviewQuestions || 0}</h3>
          <p>Interview Questions</p>
        </div>

        <div>
          <h3>{stats?.totalAdmins || 0}</h3>
          <p>Admin Accounts</p>
        </div>
      </div>

      {/* Registered Students */}
      <div className="admin-students-card">

        <div className="admin-section-heading">
          <div>
            <h2>Registered Students</h2>
            <p>
              Student accounts registered on SkillBridge AI
            </p>
          </div>

          <span>{students.length} Students</span>
        </div>

        {students.length === 0 ? (
          <div className="admin-empty">
            No students registered yet.
          </div>
        ) : (
          <div className="admin-table-wrapper">
            <table className="admin-table">

              <thead>
                <tr>
                  <th>Student Name</th>
                  <th>Email</th>
                  <th>College</th>
                  <th>Branch</th>
                  <th>Graduation Year</th>
                  <th>Skills</th>
                </tr>
              </thead>

              <tbody>
                {students.map((student) => (
                  <tr key={student._id}>
                    <td>{student.name}</td>

                    <td>{student.email}</td>

                    <td>
                      {student.college || "Not added"}
                    </td>

                    <td>
                      {student.branch || "Not added"}
                    </td>

                    <td>
                      {student.graduationYear || "Not added"}
                    </td>

                    <td>
                      {student.skills?.length
                        ? student.skills.join(", ")
                        : "No skills added"}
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

export default AdminDashboard;
