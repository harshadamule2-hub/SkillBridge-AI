
import { useEffect, useState } from "react";

import {
  BookOpen,
  Search,
  ExternalLink,
  Clock,
  GraduationCap
} from "lucide-react";

import API from "../services/api";

function LearningResources() {
  const [courses, setCourses] = useState([]);

  const [search, setSearch] = useState("");
  const [technology, setTechnology] = useState("All");
  const [difficulty, setDifficulty] = useState("All");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch courses from MongoDB
  const fetchCourses = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/courses");

      setCourses(response.data.courses || []);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load learning resources."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  // Filter courses
  const filteredCourses = courses.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(search.toLowerCase()) ||
      course.description.toLowerCase().includes(search.toLowerCase()) ||
      course.skills.some((skill) =>
        skill.toLowerCase().includes(search.toLowerCase())
      );

    const matchesTechnology =
      technology === "All" || course.technology === technology;

    const matchesDifficulty =
      difficulty === "All" || course.difficulty === difficulty;

    return matchesSearch && matchesTechnology && matchesDifficulty;
  });

  // Get available technology areas
  const technologies = [
    ...new Set(courses.map((course) => course.technology))
  ];

  return (
    <div className="learning-page">

      {/* Page Header */}
      <div className="learning-header">
        <div>
          <span className="learning-eyebrow">
            CAREER DEVELOPMENT
          </span>

          <h1>Learning Resources</h1>

          <p>
            Explore courses and improve your technical skills for placements.
          </p>
        </div>

        <div className="learning-header-icon">
          <GraduationCap size={42} />
        </div>
      </div>

      {/* Statistics */}
      <div className="learning-stats">

        <div className="learning-stat-card">
          <BookOpen size={25} />

          <div>
            <h2>{courses.length}</h2>
            <p>Available Courses</p>
          </div>
        </div>

        <div className="learning-stat-card">
          <GraduationCap size={25} />

          <div>
            <h2>{technologies.length}</h2>
            <p>Technology Areas</p>
          </div>
        </div>

      </div>

      {/* Search and Filters */}
      <div className="learning-filters">

        <div className="learning-search">
          <Search size={19} />

          <input
            type="text"
            placeholder="Search courses or skills..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          value={technology}
          onChange={(e) => setTechnology(e.target.value)}
        >
          <option value="All">All Technologies</option>

          {technologies.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
        >
          <option value="All">All Levels</option>
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
        </select>

      </div>

      {/* Course Results */}
      <div className="learning-results-heading">
        <h2>Explore Courses</h2>
        <span>{filteredCourses.length} courses found</span>
      </div>

      {/* Loading */}
      {loading ? (
        <div className="learning-empty">
          <BookOpen size={35} />
          <h3>Loading courses...</h3>
          <p>Please wait while we fetch learning resources.</p>
        </div>

      ) : error ? (

        /* Error */
        <div className="learning-empty">
          <h3>Unable to load courses</h3>
          <p>{error}</p>

          <button onClick={fetchCourses}>
            Try Again
          </button>
        </div>

      ) : filteredCourses.length === 0 ? (

        /* Empty State */
        <div className="learning-empty">
          <BookOpen size={35} />
          <h3>No courses found</h3>
          <p>Try another search or change your filters.</p>
        </div>

      ) : (

        /* Course Cards */
        <div className="learning-course-grid">

          {filteredCourses.map((course) => (

            <div
              className="learning-course-card"
              key={course._id}
            >

              <div className="learning-course-top">

                <div className="learning-course-icon">
                  <BookOpen size={25} />
                </div>

                <span
                  className={`learning-level ${course.difficulty.toLowerCase()}`}
                >
                  {course.difficulty}
                </span>

              </div>

              <span className="learning-technology">
                {course.technology}
              </span>

              <h3>{course.title}</h3>

              <p className="learning-description">
                {course.description}
              </p>

              <div className="learning-skills">
                {(course.skills || []).map((skill, index) => (
                  <span key={`${course._id}-${index}`}>
                    {skill}
                  </span>
                ))}
              </div>

              <div className="learning-course-footer">

                <span>
                  <Clock size={15} />
                  {course.duration || "Self-paced"}
                </span>

                {course.resourceUrl && (
                  <a
                    href={course.resourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Start Learning
                    <ExternalLink size={15} />
                  </a>
                )}

              </div>

            </div>

          ))}

        </div>
      )}

    </div>
  );
}

export default LearningResources;
