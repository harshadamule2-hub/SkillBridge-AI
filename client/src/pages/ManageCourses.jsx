
import { useEffect, useState } from "react";

import {
  Plus,
  Pencil,
  Trash2,
  X,
  BookOpen
} from "lucide-react";

import API from "../services/api";

function ManageCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    technology: "",
    difficulty: "Beginner",
    duration: "",
    description: "",
    skills: "",
    resourceUrl: ""
  });

  // Fetch all courses
  const fetchCourses = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/courses");

      setCourses(response.data.courses || []);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load courses."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      title: "",
      technology: "",
      difficulty: "Beginner",
      duration: "",
      description: "",
      skills: "",
      resourceUrl: ""
    });

    setEditingId(null);
  };

  // Add or update course
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    const skills = formData.skills
      .split(",")
      .map(skill => skill.trim())
      .filter(Boolean);

    const courseData = {
      ...formData,
      skills
    };

    try {
      if (editingId) {
        await API.put(
          `/courses/${editingId}`,
          courseData
        );

        setMessage("Course updated successfully.");

      } else {
        await API.post("/courses", courseData);

        setMessage("Course added successfully.");
      }

      resetForm();
      await fetchCourses();

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to save course."
      );
    }
  };

  // Edit course
  const handleEdit = (course) => {
    setEditingId(course._id);

    setFormData({
      title: course.title || "",
      technology: course.technology || "",
      difficulty: course.difficulty || "Beginner",
      duration: course.duration || "",
      description: course.description || "",
      skills: (course.skills || []).join(", "),
      resourceUrl: course.resourceUrl || ""
    });

    setMessage("");
    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // Delete course
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this course?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setMessage("");

      await API.delete(`/courses/${id}`);

      setMessage("Course deleted successfully.");

      await fetchCourses();

      if (editingId === id) {
        resetForm();
      }

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to delete course."
      );
    }
  };

  return (
    <div className="manage-courses-page">

      {/* Page Header */}
      <div className="manage-courses-header">
        <div>
          <h1>Manage Courses</h1>
          <p>
            Add, update and manage learning resources for students.
          </p>
        </div>

        <div className="manage-courses-count">
          <BookOpen size={20} />
          {courses.length} Courses
        </div>
      </div>

      {message && (
        <div className="manage-courses-success">
          {message}
        </div>
      )}

      {error && (
        <div className="manage-courses-error">
          {error}
        </div>
      )}

      {/* Course Form */}
      <div className="manage-courses-form-card">

        <h2>
          {editingId ? "Update Course" : "Add New Course"}
        </h2>

        <form onSubmit={handleSubmit}>

          <div className="manage-courses-form-grid">

            <div>
              <label>Course Title</label>

              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g. React.js Complete Guide"
                required
              />
            </div>

            <div>
              <label>Technology</label>

              <input
                type="text"
                name="technology"
                value={formData.technology}
                onChange={handleChange}
                placeholder="e.g. React.js"
                required
              />
            </div>

            <div>
              <label>Difficulty</label>

              <select
                name="difficulty"
                value={formData.difficulty}
                onChange={handleChange}
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>

            <div>
              <label>Duration</label>

              <input
                type="text"
                name="duration"
                value={formData.duration}
                onChange={handleChange}
                placeholder="e.g. 6 weeks"
              />
            </div>

            <div>
              <label>Skills Covered</label>

              <input
                type="text"
                name="skills"
                value={formData.skills}
                onChange={handleChange}
                placeholder="React, JavaScript, HTML"
              />

              <small>
                Separate skills using commas.
              </small>
            </div>

            <div>
              <label>Learning Resource URL</label>

              <input
                type="url"
                name="resourceUrl"
                value={formData.resourceUrl}
                onChange={handleChange}
                placeholder="https://example.com"
              />
            </div>

          </div>

          <div className="manage-courses-description">
            <label>Course Description</label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter course description..."
              rows="4"
              required
            />
          </div>

          <div className="manage-courses-actions">

            <button
              type="submit"
              className="manage-courses-submit"
            >
              <Plus size={18} />

              {editingId ? "Update Course" : "Add Course"}
            </button>

            {editingId && (
              <button
                type="button"
                className="manage-courses-cancel"
                onClick={resetForm}
              >
                <X size={18} />
                Cancel
              </button>
            )}

          </div>

        </form>
      </div>

      {/* Course List */}
      <div className="manage-courses-list-card">

        <h2>All Courses</h2>

        {loading ? (
          <p>Loading courses...</p>
        ) : courses.length === 0 ? (
          <p>No courses available yet.</p>
        ) : (

          <div className="manage-courses-list">

            {courses.map(course => (

              <div
                className="manage-course-item"
                key={course._id}
              >

                <div className="manage-course-info">

                  <h3>{course.title}</h3>

                  <p>
                    {course.technology} · {course.difficulty}
                  </p>

                  <p>{course.duration}</p>

                  <div className="manage-course-skills">

                    {(course.skills || []).map((skill, index) => (
                      <span key={`${course._id}-${index}`}>
                        {skill}
                      </span>
                    ))}

                  </div>

                </div>

                <div className="manage-course-actions">

                  <button
                    type="button"
                    onClick={() => handleEdit(course)}
                    title="Edit course"
                  >
                    <Pencil size={17} />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(course._id)}
                    title="Delete course"
                  >
                    <Trash2 size={17} />
                  </button>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
}

export default ManageCourses;
