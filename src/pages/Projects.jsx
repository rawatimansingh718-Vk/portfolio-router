import { useState } from "react";
import projects from "../data/projects";
import ProjectCard from "../components/ProjectCard";

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const technologies = ["All", ...new Set(projects.flatMap(p => p.tech))];

  const filteredProjects = filter === "All"
    ? projects
    : projects.filter(p => p.tech.includes(filter));

  return (
    <section className="page">
      <h1>My Projects</h1>
      <p>Here are some projects I have worked on.</p>
      <div className="filters">
        {technologies.map(tech => (
          <button key={tech}
            className={filter === tech ? "selected" : ""}
            onClick={() => setFilter(tech)}>
            {tech}
          </button>
        ))}
      </div>
      <div className="project-grid">
        {filteredProjects.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
