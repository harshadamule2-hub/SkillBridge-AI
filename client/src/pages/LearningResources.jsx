
import { useState } from "react";
import {
  BookOpen,
  Search,
  ExternalLink,
  Clock,
  GraduationCap
} from "lucide-react";

const courses = [
  {
    title: "HTML & CSS Fundamentals",
    technology: "HTML/CSS",
    difficulty: "Beginner",
    duration: "4 Weeks",
    description: "Learn webpage structure, styling, layouts and responsive web design.",
    skills: ["HTML", "CSS", "Responsive Design"],
    link: "https://developer.mozilla.org/en-US/docs/Learn_web_development"
  },
  {
    title: "JavaScript for Beginners",
    technology: "JavaScript",
    difficulty: "Beginner",
    duration: "6 Weeks",
    description: "Understand variables, functions, arrays, objects and modern JavaScript.",
    skills: ["JavaScript", "ES6", "DOM"],
    link: "https://javascript.info/"
  },
  {
    title: "React.js Complete Guide",
    technology: "React",
    difficulty: "Intermediate",
    duration: "5 Weeks",
    description: "Learn React components, props, hooks, state and routing.",
    skills: ["React", "Components", "Hooks"],
    link: "https://react.dev/learn"
  },
  {
    title: "Node.js and Express.js",
    technology: "Node.js",
    difficulty: "Intermediate",
    duration: "5 Weeks",
    description: "Build backend applications and REST APIs using Node.js and Express.",
    skills: ["Node.js", "Express.js", "REST API"],
    link: "https://nodejs.org/en/learn"
  },
  {
    title: "MongoDB Database Basics",
    technology: "MongoDB",
    difficulty: "Beginner",
    duration: "3 Weeks",
    description: "Learn document databases, collections, queries and CRUD operations.",
    skills: ["MongoDB", "Database", "CRUD"],
    link: "https://www.mongodb.com/docs/manual/"
  },
  {
    title: "Python Programming",
    technology: "Python",
    difficulty: "Beginner",
    duration: "6 Weeks",
    description: "Learn Python syntax, data structures, functions and object-oriented programming.",
    skills: ["Python", "Programming", "OOP"],
    link: "https://docs.python.org/3/tutorial/"
  },
  {
    title: "Data Structures and Algorithms",
    technology: "DSA",
    difficulty: "Intermediate",
    duration: "8 Weeks",
    description: "Practice arrays, strings, linked lists, stacks, queues and algorithms.",
    skills: ["DSA", "Problem Solving", "Algorithms"],
    link: "https://www.geeksforgeeks.org/data-structures/"
  },
  {
    title: "SQL and Database Management",
    technology: "SQL",
    difficulty: "Beginner",
    duration: "4 Weeks",
    description: "Learn SQL queries, joins, database design and data management.",
    skills: ["SQL", "Queries", "DBMS"],
    link: "https://www.w3schools.com/sql/"
  }
];

function LearningResources() {
  const [search, setSearch] = useState("");
  const [technology, setTechnology] = useState("All");
  const [difficulty, setDifficulty] = useState("All");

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

  return (
    <div className="learning-page">

      <div className="learning-header">
        <div>
          <span className="learning-eyebrow">CAREER DEVELOPMENT</span>
          <h1>Learning Resources</h1>
          <p>
            Explore courses and improve your technical skills for placements.
          </p>
        </div>

        <div className="learning-header-icon">
          <GraduationCap size={42} />
        </div>
      </div>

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
            <h2>{new Set(courses.map((course) => course.technology)).size}</h2>
            <p>Technology Areas</p>
          </div>
        </div>
      </div>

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
          {[...new Set(courses.map((course) => course.technology))].map((item) => (
            <option key={item} value={item}>{item}</option>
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

      <div className="learning-results-heading">
        <h2>Explore Courses</h2>
        <span>{filteredCourses.length} courses found</span>
      </div>

      {filteredCourses.length === 0 ? (
        <div className="learning-empty">
          <BookOpen size={35} />
          <h3>No courses found</h3>
          <p>Try another search or change your filters.</p>
        </div>
      ) : (
        <div className="learning-course-grid">

          {filteredCourses.map((course) => (
            <div className="learning-course-card" key={course.title}>

              <div className="learning-course-top">
                <div className="learning-course-icon">
                  <BookOpen size={25} />
                </div>

                <span className={`learning-level ${course.difficulty.toLowerCase()}`}>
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
                {course.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>

              <div className="learning-course-footer">
                <span>
                  <Clock size={15} />
                  {course.duration}
                </span>

                <a
                  href={course.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Start Learning
                  <ExternalLink size={15} />
                </a>
              </div>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default LearningResources;
