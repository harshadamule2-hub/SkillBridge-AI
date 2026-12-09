
import {
  LayoutDashboard,
  FileText,
  Target,
  ClipboardList,
  BrainCircuit,
  BriefcaseBusiness,
  BookOpen,
  MessageSquareText,
  Settings,
  Bell,
  Search,
  UserCircle,
  TrendingUp,
  CheckCircle,
  Clock,
  ArrowUpRight,
  LogOut,
  Sparkles
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import { useEffect, useState } from "react";

function Dashboard() {
  const navigate = useNavigate();

  const [userData, setUserData] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dashboardError, setDashboardError] = useState("");

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setDashboardError("");

        const [userResponse, jobsResponse] = await Promise.all([
          API.get("/auth/me"),
          API.get("/jobs/recommendations")
        ]);

        setUserData(userResponse.data.user);

        setJobs(
          jobsResponse.data.recommendations || []
        );

      } catch (error) {
        console.error(
          "Dashboard Data Error:",
          error.response?.data || error.message
        );

        setDashboardError(
          "Unable to load some dashboard information. Please refresh the page."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const username =
    userData?.name ||
    localStorage.getItem("username") ||
    "Student";

  const skills = Array.isArray(userData?.skills)
    ? userData.skills
    : [];

  const atsScore = userData?.atsScore;

  const hasResume = Boolean(userData?.resume);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("username");
    localStorage.removeItem("email");

    navigate("/login", { replace: true });
  };

  const recommendedJobs = jobs.slice(0, 3);

  return (
    <div className="dashboard-layout">

      {/* Sidebar */}
      <aside className="sidebar">

        <Link to="/" className="dashboard-brand">
          <BrainCircuit size={27} />
          <span>
            SkillBridge <b>AI</b>
          </span>
        </Link>

        <p className="sidebar-label">MAIN MENU</p>

        <div className="sidebar-menu">

          <a className="side-link active" href="#overview">
            <LayoutDashboard size={19} />
            Dashboard
          </a>

          <Link to="/resume-analyzer" className="side-link">
            <FileText size={19} />
            Resume Analyzer
          </Link>

          <Link to="/ai-resume-improvement" className="side-link">
            <Sparkles size={19} />
            AI Resume Improvement
          </Link>

          <Link to="/profile" className="side-link">
            <UserCircle size={19} />
            My Profile
          </Link>

          <Link to="/skill-gap-analysis" className="side-link">
            <Target size={19} />
            Skill Gap Analysis
          </Link>

          <Link to="/job-recommendations" className="side-link">
            <BriefcaseBusiness size={19} />
            Job Recommendations
          </Link>

          <Link to="/interview-preparation" className="side-link">
            <BrainCircuit size={19} />
            Interview Preparation
          </Link>

          <Link to="/ai-interview-preparation" className="side-link">
            <Sparkles size={19} />
            AI Interview Preparation
          </Link>

          <Link to="/learning-resources" className="side-link">
            <BookOpen size={19} />
            Learning Resources
          </Link>

          <Link to="/application-tracking" className="side-link">
            <ClipboardList size={19} />
            Application Tracking
          </Link>

        </div>

        {/* Sidebar Bottom */}
        <div className="sidebar-bottom">

          <a className="side-link" href="#settings">
            <Settings size={19} />
            Settings
          </a>

          <button
            type="button"
            className="side-link"
            onClick={handleLogout}
            style={{
              width: "100%",
              border: "none",
              background: "transparent",
              cursor: "pointer",
              textAlign: "left"
            }}
          >
            <LogOut size={19} />
            Logout
          </button>

          <Link to="/" className="side-link">
            <LayoutDashboard size={19} />
            Back to Home
          </Link>

        </div>

      </aside>

      {/* Main Dashboard */}
      <main className="dashboard-main">

        {/* Header */}
        <header className="dashboard-header">

          <div>
            <h2>Student Dashboard</h2>
            <p>Welcome back! Track your career progress here.</p>
          </div>

          <div className="header-actions">

            <button className="icon-button" type="button">
              <Search size={19} />
            </button>

            <button className="icon-button" type="button">
              <Bell size={19} />
            </button>

            <div className="profile">
              <UserCircle size={36} />

              <div>
                <b>{username}</b>
                <span>Student Account</span>
              </div>
            </div>

          </div>

        </header>

        {/* Welcome Banner */}
        <section className="welcome-banner" id="overview">

          <div>
            <span>YOUR CAREER JOURNEY STARTS HERE</span>

            <h1>Welcome to SkillBridge AI!</h1>

            <p>
              Build your skills, improve your resume and get
              ready for your dream placement.
            </p>
          </div>

          <Target size={85} />

        </section>

        {dashboardError && (
          <div className="ai-interview-error">
            {dashboardError}
          </div>
        )}

        {/* Dashboard Statistics */}
        <section className="dashboard-stats">

          <div className="dashboard-stat-card">
            <div className="stat-top">
              <span>ATS Resume Score</span>
              <FileText />
            </div>

            <h2>
              {loading
                ? "..."
                : atsScore != null
                  ? `${atsScore}/100`
                  : "Not analyzed"}
            </h2>

            <p>
              {atsScore != null
                ? "Your resume compatibility score"
                : "Upload and analyze your resume"}
            </p>
          </div>

          <div className="dashboard-stat-card">
            <div className="stat-top">
              <span>Skills Acquired</span>
              <BrainCircuit />
            </div>

            <h2>
              {loading ? "..." : skills.length}
            </h2>

            <p>Skills in your profile</p>
          </div>

          <div className="dashboard-stat-card">
            <div className="stat-top">
              <span>Recommended Jobs</span>
              <BriefcaseBusiness />
            </div>

            <h2>
              {loading ? "..." : jobs.length}
            </h2>

            <p>Available job matches</p>
          </div>

          <div className="dashboard-stat-card">
            <div className="stat-top">
              <span>Resume Status</span>
              <Target />
            </div>

            <h2>
              {loading
                ? "..."
                : hasResume
                  ? "Uploaded"
                  : "Pending"}
            </h2>

            <p>
              {hasResume
                ? "Resume available in your profile"
                : "Upload your resume to get started"}
            </p>
          </div>

        </section>

        {/* Skills and Resume */}
        <div className="dashboard-content-grid">

          {/* Technical Skills */}
          <section className="dashboard-panel" id="skills">

            <div className="panel-heading">
              <div>
                <h3>Technical Skills</h3>
                <p>Your skills added to your profile</p>
              </div>

              <BrainCircuit size={22} />
            </div>

            {loading ? (
              <p>Loading skills...</p>
            ) : skills.length > 0 ? (
              skills.map((skill, index) => (
                <div className="skill-row" key={`${skill}-${index}`}>
                  <div className="skill-info">
                    <span>{skill}</span>
                    <CheckCircle size={17} />
                  </div>
                </div>
              ))
            ) : (
              <p>No skills added yet. Update your profile.</p>
            )}

            <button
              className="text-action"
              type="button"
              onClick={() => navigate("/profile")}
            >
              Update Skills
              <ArrowUpRight size={16} />
            </button>

          </section>

          {/* Resume Overview */}
          <section className="dashboard-panel" id="resume">

            <div className="panel-heading">
              <div>
                <h3>Resume Overview</h3>
                <p>Resume compatibility report</p>
              </div>

              <FileText size={22} />
            </div>

            <div className="ats-score">
              <div className="ats-circle">
                <div>
                  <h2>
                    {loading
                      ? "..."
                      : atsScore != null
                        ? atsScore
                        : "--"}
                  </h2>
                  <span>Out of 100</span>
                </div>
              </div>
            </div>

            <div className="ats-message">
              {hasResume ? (
                <>
                  <CheckCircle size={18} />
                  Your resume has been uploaded.
                </>
              ) : (
                <>
                  <Clock size={18} />
                  Upload your resume to view its score.
                </>
              )}
            </div>

            <button
              className="text-action"
              type="button"
              onClick={() => navigate("/resume-analyzer")}
            >
              Analyze Resume
              <ArrowUpRight size={16} />
            </button>

          </section>

        </div>

        {/* Recommended Jobs */}
        <section className="dashboard-panel jobs-panel" id="jobs">

          <div className="panel-heading">
            <div>
              <h3>Recommended Jobs</h3>
              <p>Opportunities based on your profile skills</p>
            </div>

            <BriefcaseBusiness size={22} />
          </div>

          <div className="jobs-list">

            {loading ? (
              <p>Loading recommended jobs...</p>
            ) : recommendedJobs.length > 0 ? (
              recommendedJobs.map((job) => (
                <div className="job-item" key={job._id}>

                  <div className="company-icon">
                    {job.company?.[0] || "J"}
                  </div>

                  <div className="job-details">
                    <h4>{job.title}</h4>
                    <p>
                      {job.company} · {job.location || "Location not specified"}
                    </p>
                  </div>

                  <div className="job-match">
                    <span>{job.matchPercentage}% match</span>
                    <small>Based on your skills</small>
                  </div>

                  <button
                    className="job-arrow"
                    type="button"
                    onClick={() => navigate("/job-recommendations")}
                  >
                    <ArrowUpRight size={18} />
                  </button>

                </div>
              ))
            ) : (
              <p>No job recommendations available yet.</p>
            )}

          </div>

          <button
            className="text-action"
            type="button"
            onClick={() => navigate("/job-recommendations")}
          >
            View All Recommendations
            <ArrowUpRight size={16} />
          </button>

        </section>

        {/* Interview and Learning */}
        <section className="dashboard-bottom-grid">

          {/* Interview Preparation */}
          <div className="dashboard-panel" id="interview">

            <div className="panel-heading">
              <div>
                <h3>Interview Preparation</h3>
                <p>Prepare for your next interview</p>
              </div>

              <MessageSquareText />
            </div>

            <div className="activity-row">
              <Clock size={19} />

              <div>
                <b>Technical Interview</b>
                <p>Practice programming questions</p>
              </div>
            </div>

            <div className="activity-row">
              <CheckCircle size={19} />

              <div>
                <b>AI Interview Practice</b>
                <p>Get personalized questions and feedback</p>
              </div>
            </div>

            <button
              className="text-action"
              type="button"
              onClick={() => navigate("/ai-interview-preparation")}
            >
              Start AI Preparation
              <ArrowUpRight size={16} />
            </button>

          </div>

          {/* Learning Resources */}
          <div className="dashboard-panel" id="learning">

            <div className="panel-heading">
              <div>
                <h3>Learning Resources</h3>
                <p>Improve your technical skills</p>
              </div>

              <BookOpen />
            </div>

            <div className="activity-row">
              <BookOpen size={19} />

              <div>
                <b>Explore Courses</b>
                <p>Learn new technologies</p>
              </div>
            </div>

            <div className="activity-row">
              <BookOpen size={19} />

              <div>
                <b>Skill Development</b>
                <p>Improve your placement readiness</p>
              </div>
            </div>

            <button
              className="text-action"
              type="button"
              onClick={() => navigate("/learning-resources")}
            >
              Explore Courses
              <ArrowUpRight size={16} />
            </button>

          </div>

        </section>

        {/* Footer */}
        <footer className="dashboard-footer">
          SkillBridge AI © 2026 | Smart Career & Placement Platform
        </footer>

      </main>

    </div>
  );
}

export default Dashboard;
