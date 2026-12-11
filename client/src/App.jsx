
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";

import ProtectedRoute from "./components/ProtectedRoute";

import Profile from "./pages/Profile";
import ResumeAnalyzer from "./pages/ResumeAnalyzer";
import SkillGapAnalysis from "./pages/SkillGapAnalysis";
import JobRecommendations from "./pages/JobRecommendations";
import InterviewPreparation from "./pages/InterviewPreparation";
import LearningResources from "./pages/LearningResources";
import ApplicationTracking from "./pages/ApplicationTracking";

import AdminDashboard from "./pages/AdminDashboard";
import AdminApplications from "./pages/AdminApplications";
import ManageJobs from "./pages/ManageJobs";
import ManageCourses from "./pages/ManageCourses";
import StudentDetails from "./pages/StudentDetails";

import AIResumeImprovement from "./pages/AIResumeImprovement";
import AIInterviewPreparation from "./pages/AIInterviewPreparation";

function App() {
  return (
    <Routes>

      {/* Public Pages */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected Student Pages */}
      <Route element={<ProtectedRoute allowedRoles={["student", "admin"]} />}>

        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/resume-analyzer" element={<ResumeAnalyzer />} />
        <Route path="/skill-gap-analysis" element={<SkillGapAnalysis />} />
        <Route path="/job-recommendations" element={<JobRecommendations />} />
        <Route path="/interview-preparation" element={<InterviewPreparation />} />
        <Route path="/learning-resources" element={<LearningResources />} />
        <Route path="/application-tracking" element={<ApplicationTracking />} />
        <Route path="/ai-resume-improvement" element={<AIResumeImprovement />} />
        <Route path="/ai-interview-preparation" element={<AIInterviewPreparation />} />

      </Route>

     {/* Admin Only Pages */}
<Route element={<ProtectedRoute allowedRoles={["admin"]} />}>

  <Route path="/admin-dashboard" element={<AdminDashboard />} />
  <Route path="/manage-jobs" element={<ManageJobs />} />
  <Route path="/manage-courses" element={<ManageCourses />} />
  <Route path="/admin/students/:id" element={<StudentDetails />} />
  <Route path="/admin-applications" element={<AdminApplications />} />

</Route>

    </Routes>
  );
}

export default App;
