
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

import {
  FileText,
  BrainCircuit,
  BriefcaseBusiness,
  Target,
  BookOpen,
  MessageSquareText,
  ArrowRight,
  CheckCircle,
  TrendingUp,
  Users,
  GraduationCap
} from "lucide-react";

function Home() {
  const features = [
    {
      icon: <FileText />,
      title: "AI Resume Analyzer",
      description:
        "Upload your resume and get instant feedback with an ATS compatibility score."
    },
    {
      icon: <BrainCircuit />,
      title: "AI Skill Gap Analysis",
      description:
        "Identify missing skills and understand what you need to learn for your dream job."
    },
    {
      icon: <BriefcaseBusiness />,
      title: "Smart Job Recommendations",
      description:
        "Discover suitable job opportunities based on your skills and qualifications."
    },
    {
      icon: <Target />,
      title: "Interview Preparation",
      description:
        "Prepare for technical and HR interviews with AI-generated questions."
    },
    {
      icon: <BookOpen />,
      title: "Learning Resources",
      description:
        "Find useful courses and resources to improve your technical knowledge."
    },
    {
      icon: <MessageSquareText />,
      title: "Career Guidance",
      description:
        "Get personalized career guidance and improve your placement readiness."
    }
  ];

  return (
    <div className="home-page">
      <Navbar />

      <section className="hero-section" id="home">
        <div className="hero-content">
          <div className="hero-tag">
            <BrainCircuit size={16} />
            AI Powered Career Platform
          </div>

          <h1>
            Build Your Skills.
            <br />
            <span>Shape Your Future.</span>
          </h1>

          <p>
            Your smart career companion for placement preparation.
            Analyze your resume, improve your skills and discover
            the right career opportunities with AI.
          </p>

          <div className="hero-buttons">
            <Link to="/dashboard" className="primary-btn">
              Explore Dashboard <ArrowRight size={19} />
            </Link>

            <a href="#features" className="secondary-btn">
              Explore Features
            </a>
          </div>

          <div className="hero-points">
            <span><CheckCircle size={16} /> Resume Analysis</span>
            <span><CheckCircle size={16} /> Career Guidance</span>
            <span><CheckCircle size={16} /> Job Matching</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-card">
            <div className="visual-header">
              <div>
                <span className="small-label">Career Progress</span>
                <h3>Your Career Journey</h3>
              </div>
              <TrendingUp color="#16a34a" />
            </div>

            <div className="score-circle">
              <div>
                <h2>82%</h2>
                <span>Readiness</span>
              </div>
            </div>

            <div className="visual-stat">
              <span>Technical Skills</span>
              <b>85%</b>
            </div>
            <div className="progress-track">
              <div style={{ width: "85%" }} />
            </div>

            <div className="visual-stat">
              <span>Resume Strength</span>
              <b>78%</b>
            </div>
            <div className="progress-track">
              <div style={{ width: "78%" }} />
            </div>

            <div className="visual-stat">
              <span>Interview Preparation</span>
              <b>70%</b>
            </div>
            <div className="progress-track">
              <div style={{ width: "70%" }} />
            </div>

            <div className="visual-success">
              <CheckCircle size={18} />
              Keep improving your career profile!
            </div>
          </div>
        </div>
      </section>

      <section className="stats-section" id="about">
        <div className="stat-item">
          <Users size={27} />
          <h2>Smart</h2>
          <p>Student Career Support</p>
        </div>

        <div className="stat-item">
          <FileText size={27} />
          <h2>AI Based</h2>
          <p>Resume Analysis</p>
        </div>

        <div className="stat-item">
          <BriefcaseBusiness size={27} />
          <h2>Personalized</h2>
          <p>Job Recommendations</p>
        </div>

        <div className="stat-item">
          <GraduationCap size={27} />
          <h2>Career Ready</h2>
          <p>Placement Preparation</p>
        </div>
      </section>

      <section className="features-section" id="features">
        <div className="section-heading">
          <span>OUR FEATURES</span>
          <h2>Everything You Need to Build Your Career</h2>
          <p>
            One platform to analyze, learn, prepare and achieve
            your career goals.
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div className="feature-card" key={index}>
              <div className="feature-icon">
                {feature.icon}
              </div>

              <h3>{feature.title}</h3>
              <p>{feature.description}</p>

              <Link to="/dashboard">
                Explore <ArrowRight size={16} />
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="cta-section">
        <div>
          <h2>Ready to Prepare for Your Dream Career?</h2>
          <p>
            Start improving your resume, skills and placement readiness.
          </p>
        </div>

        <Link to="/dashboard" className="primary-btn">
          Get Started <ArrowRight size={18} />
        </Link>
      </section>

      <footer className="footer">
        <h3>SkillBridge AI</h3>
        <p>Bridging the gap between skills and opportunities.</p>
        <span>© 2026 SkillBridge AI. All Rights Reserved.</span>
      </footer>
    </div>
  );
}

export default Home;
