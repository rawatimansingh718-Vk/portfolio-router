import { useParams, useNavigate, Link } from "react-router-dom";
import projects from "../data/projects";

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = projects.find((item) => item.id === Number(id));

  if (!project) {
    return (
      <section className="page">
        <h1>Project Not Found</h1>
        <Link to="/projects">Back to Projects</Link>
      </section>
    );
  }

  return (
    <section className="page">
      <h1>{project.title}</h1>
      <p>{project.description}</p>
      <h3>Project Details</h3>
      <p>{project.details}</p>
      <p><strong>Technologies:</strong> {project.tech.join(", ")}</p>
      <button onClick={() => navigate(-1)}>← Go Back</button>
    </section>
  );
}
