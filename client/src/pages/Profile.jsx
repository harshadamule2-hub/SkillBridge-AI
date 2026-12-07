
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, UserCircle, Save } from "lucide-react";
import API from "../services/api";

function Profile() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    education: "",
    college: "",
    branch: "",
    graduationYear: "",
    skills: ""
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Fetch profile from MongoDB
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await API.get("/profile");

        const user = response.data.user;

        setFormData({
          name: user.name || "",
          email: user.email || "",
          phone: user.phone || "",
          education: user.education || "",
          college: user.college || "",
          branch: user.branch || "",
          graduationYear: user.graduationYear || "",
          skills: (user.skills || []).join(", ")
        });
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load profile."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Save profile to MongoDB
  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    try {
      setSaving(true);

      const updatedData = {
        name: formData.name,
        phone: formData.phone,
        education: formData.education,
        college: formData.college,
        branch: formData.branch,
        graduationYear: formData.graduationYear
          ? Number(formData.graduationYear)
          : null,
        skills: formData.skills
          .split(",")
          .map((skill) => skill.trim())
          .filter(Boolean)
      };

      const response = await API.put(
        "/profile/update",
        updatedData
      );

      setMessage(response.data.message);

      localStorage.setItem("username", response.data.user.name);

      setFormData((previous) => ({
        ...previous,
        name: response.data.user.name
      }));
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to update profile."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="profile-loading">Loading profile...</div>;
  }

  return (
    <div className="profile-page">

      <div className="profile-container">

        <Link to="/dashboard" className="profile-back">
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        <div className="profile-heading">
          <UserCircle size={42} />
          <div>
            <h1>Student Profile</h1>
            <p>Manage your personal and educational information.</p>
          </div>
        </div>

        {message && (
          <div className="profile-success">{message}</div>
        )}

        {error && (
          <div className="profile-error">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="profile-form">

          <section className="profile-section">
            <h2>Personal Information</h2>

            <div className="profile-form-grid">

              <div className="profile-field">
                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="profile-field">
                <label>Email Address</label>
                <input
                  type="email"
                  value={formData.email}
                  readOnly
                />
              </div>

              <div className="profile-field">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                />
              </div>

            </div>
          </section>

          <section className="profile-section">
            <h2>Education Information</h2>

            <div className="profile-form-grid">

              <div className="profile-field">
                <label>Education</label>
                <input
                  type="text"
                  name="education"
                  value={formData.education}
                  onChange={handleChange}
                  placeholder="Example: B.Tech"
                />
              </div>

              <div className="profile-field">
                <label>College Name</label>
                <input
                  type="text"
                  name="college"
                  value={formData.college}
                  onChange={handleChange}
                  placeholder="Enter college name"
                />
              </div>

              <div className="profile-field">
                <label>Branch</label>
                <input
                  type="text"
                  name="branch"
                  value={formData.branch}
                  onChange={handleChange}
                  placeholder="Example: Computer Science"
                />
              </div>

              <div className="profile-field">
                <label>Graduation Year</label>
                <input
                  type="number"
                  name="graduationYear"
                  value={formData.graduationYear}
                  onChange={handleChange}
                  placeholder="Example: 2027"
                  min="2000"
                  max="2100"
                />
              </div>

            </div>
          </section>

          <section className="profile-section">
            <h2>Technical Skills</h2>

            <div className="profile-field">
              <label>Skills</label>
              <textarea
                name="skills"
                value={formData.skills}
                onChange={handleChange}
                placeholder="Example: HTML, CSS, JavaScript, React, Python"
                rows="4"
              />
              <small>Enter skills separated by commas.</small>
            </div>
          </section>

          <button
            type="submit"
            className="profile-save"
            disabled={saving}
          >
            <Save size={18} />
            {saving ? "Saving..." : "Save Profile"}
          </button>

        </form>

      </div>

    </div>
  );
}

export default Profile;
