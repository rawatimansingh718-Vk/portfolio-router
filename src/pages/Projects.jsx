import { useState } from "react";
import { Link } from "react-router-dom";
import projects from "../data/projects";

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const technologies = ["All", ...new Set(projects.flatMap((project) => project.tech))];
  const filteredProjects = filter === "All"
    ? projects
    : projects.filter((project) => project.tech.includes(filter));

  return (
    <section className="page">
      <h1>My Projects</h1>
      <p>Here are some projects I have worked on.</p>
      <div className="filters">
        {technologies.map((tech) => (
          <button
            key={tech}
            className={filter === tech ? "selected" : ""}
            onClick={() => setFilter(tech)}
          >
            {tech}
          </button>
        ))}
      </div>
      <div className="project-grid">
        {filteredProjects.map((project) => (
          <article className="project-card" key={project.id}>
            <h2>{project.title}</h2>
            <p>{project.description}</p>
            <p className="tags">{project.tech.join(" • ")}</p>
            <Link to={`/projects/${project.id}`}>View Details →</Link>
          </article>
        ))}
      </div>
    </section>
  );
}
