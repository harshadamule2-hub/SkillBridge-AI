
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
  LogOut
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import { useEffect, useState } from "react";

function Dashboard() {
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);

useEffect(() => {
  const fetchUser = async () => {
    try {
      const response = await API.get("/auth/me");
      setUserData(response.data.user);
      console.log("Authenticated User:", response.data);
    } catch (error) {
      console.error(
        "Authentication failed:",
        error.response?.data || error.message
      );
    }
  };

  fetchUser();
}, []);

  // Get logged-in student information
  const username =
  userData?.name ||
  localStorage.getItem("username") ||
  "Student";

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("username");
    localStorage.removeItem("email");

    navigate("/login", { replace: true });
  };

  const skills = [
    { name: "React.js", progress: 85 },
    { name: "JavaScript", progress: 90 },
    { name: "Node.js", progress: 65 },
    { name: "MongoDB", progress: 70 },
    { name: "Python", progress: 55 }
  ];

  const jobs = [
    {
      company: "Infosys",
      role: "Frontend Developer",
      location: "Pune",
      match: "92%"
    },
    {
      company: "TCS",
      role: "Software Developer",
      location: "Mumbai",
      match: "88%"
    },
    {
      company: "Wipro",
      role: "Web Developer",
      location: "Bangalore",
      match: "84%"
    }
  ];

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

        {/* Dashboard Statistics */}
        <section className="dashboard-stats">

          <div className="dashboard-stat-card">
            <div className="stat-top">
              <span>ATS Resume Score</span>
              <FileText />
            </div>

            <h2>82/100</h2>

            <p className="positive">
              <TrendingUp size={15} />
              Good resume compatibility
            </p>
          </div>

          <div className="dashboard-stat-card">
            <div className="stat-top">
              <span>Skills Acquired</span>
              <BrainCircuit />
            </div>

            <h2>12</h2>
            <p>Skills in your profile</p>
          </div>

          <div className="dashboard-stat-card">
            <div className="stat-top">
              <span>Recommended Jobs</span>
              <BriefcaseBusiness />
            </div>

            <h2>24</h2>
            <p>Potential job matches</p>
          </div>

          <div className="dashboard-stat-card">
            <div className="stat-top">
              <span>Career Readiness</span>
              <Target />
            </div>

            <h2>78%</h2>

            <p className="positive">
              <TrendingUp size={15} />
              Keep improving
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
                <p>Your current skill development progress</p>
              </div>

              <BrainCircuit size={22} />
            </div>

            {skills.map((skill) => (
              <div className="skill-row" key={skill.name}>

                <div className="skill-info">
                  <span>{skill.name}</span>
                  <b>{skill.progress}%</b>
                </div>

                <div className="skill-track">
                  <div
                    style={{ width: `${skill.progress}%` }}
                  />
                </div>

              </div>
            ))}

            <button
  className="text-action"
  type="button"
  onClick={() => navigate("/skill-gap-analysis")}
>
  View Skill Analysis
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
                  <h2>82</h2>
                  <span>Out of 100</span>
                </div>
              </div>
            </div>

            <div className="ats-message">
              <CheckCircle size={18} />
              Your sample resume score is good!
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
              <p>Job opportunities based on your sample profile</p>
            </div>

            <BriefcaseBusiness size={22} />
          </div>

          <div className="jobs-list">

            {jobs.map((job) => (
              <div className="job-item" key={job.company}>

                <div className="company-icon">
                  {job.company[0]}
                </div>

                <div className="job-details">
                  <h4>{job.role}</h4>
                  <p>
                    {job.company} · {job.location}
                  </p>
                </div>

                <div className="job-match">
                  <span>{job.match} match</span>
                  <small>Sample match</small>
                </div>

                <button className="job-arrow" type="button">
                  <ArrowUpRight size={18} />
                </button>

              </div>
            ))}

          </div>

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
                <b>HR Interview</b>
                <p>Prepare common HR questions</p>
              </div>
            </div>

            <button
  className="text-action"
  type="button"
  onClick={() => navigate("/interview-preparation")}
>
  Start Preparation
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
                <b>Advanced React.js</b>
                <p>Frontend development</p>
              </div>
            </div>

            <div className="activity-row">
              <BookOpen size={19} />

              <div>
                <b>Data Structures</b>
                <p>Technical interview preparation</p>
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
