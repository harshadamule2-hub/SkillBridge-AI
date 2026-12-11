
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  UserCircle,
  Mail,
  Phone,
  GraduationCap,
  Building2,
  BookOpen,
  Calendar
} from "lucide-react";

import API from "../services/api";

function StudentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const response = await API.get(`/admin/students/${id}`);
        setStudent(response.data.student);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load student details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchStudent();
  }, [id]);

  if (loading) {
    return <div className="admin-loading">Loading Student Details...</div>;
  }

  if (error || !student) {
    return (
      <div className="admin-dashboard">
        <button className="admin-refresh-btn" onClick={() => navigate("/admin-dashboard")}>
          <ArrowLeft size={17} /> Back to Dashboard
        </button>
        <p className="admin-error">{error || "Student not found."}</p>
      </div>
    );
  }

  const details = [
    { label: "Full Name", value: student.name, icon: <UserCircle /> },
    { label: "Email Address", value: student.email, icon: <Mail /> },
    { label: "Phone Number", value: student.phone, icon: <Phone /> },
    { label: "Education", value: student.education, icon: <GraduationCap /> },
    { label: "College", value: student.college, icon: <Building2 /> },
    { label: "Branch", value: student.branch, icon: <BookOpen /> },
    { label: "Graduation Year", value: student.graduationYear, icon: <Calendar /> }
  ];

  return (
    <div className="admin-dashboard student-details-page">
      <button
        className="admin-refresh-btn"
        onClick={() => navigate("/admin-dashboard")}
      >
        <ArrowLeft size={17} />
        Back to Dashboard
      </button>

      <div className="admin-header">
        <div>
          <h1>Student Profile</h1>
          <p>View complete student information.</p>
        </div>
      </div>

      <div className="student-details-card">
        <div className="student-details-heading">
          <UserCircle size={55} />
          <div>
            <h2>{student.name || "Student"}</h2>
            <p>{student.email}</p>
          </div>
        </div>

        <div className="student-details-grid">
          {details.map((item) => (
            <div className="student-detail-item" key={item.label}>
              <div className="student-detail-icon">{item.icon}</div>
              <div>
                <span>{item.label}</span>
                <strong>{item.value || "Not added"}</strong>
              </div>
            </div>
          ))}
        </div>

        <div className="student-skills-section">
          <h3>Technical Skills</h3>
          <div className="student-skills-list">
            {student.skills?.length > 0 ? (
              student.skills.map((skill, index) => (
                <span key={index}>{skill}</span>
              ))
            ) : (
              <p>No skills added yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentDetails;
