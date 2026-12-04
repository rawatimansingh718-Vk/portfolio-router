import { Link } from "react-router-dom";

export default function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <h2>{project.title}</h2>
      <p>{project.description}</p>
      <p className="tags">{project.tech.join(" • ")}</p>
      <Link to={`/projects/${project.id}`}>View Details →</Link>
    </article>
  );
}
