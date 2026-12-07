import { useParams, Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";

const USERNAME = "rawatimansingh718-Vk";

export default function ProjectDetail() {
  const { name } = useParams();

  const { data: repo, loading, error } = useFetch(
    `https://api.github.com/repos/${USERNAME}/${encodeURIComponent(name)}`
  );

  const { data: commits, loading: commitsLoading, error: commitsError } = useFetch(
    `https://api.github.com/repos/${USERNAME}/${encodeURIComponent(name)}/commits?per_page=3`
  );

  if (loading) {
    return <section className="page"><h1>Loading Repository...</h1></section>;
  }

  if (error || !repo) {
    return (
      <section className="page">
        <h1>Repository Not Found</h1>
        <p>{error || "This repository could not be found."}</p>
        <Link to="/projects">← Back to Projects</Link>
      </section>
    );
  }

  return (
    <section className="page repo-detail">
      <span className="api-label">GITHUB REPOSITORY DETAILS</span>
      <h1>{repo.name}</h1>
      <p>{repo.description || "No repository description available."}</p>

      <div className="detail-stats">
        <div><strong>★ {repo.stargazers_count}</strong><span>Stars</span></div>
        <div><strong>⑂ {repo.forks_count}</strong><span>Forks</span></div>
        <div><strong>{repo.language || "N/A"}</strong><span>Language</span></div>
        <div><strong>{repo.open_issues_count}</strong><span>Open Issues</span></div>
      </div>

      <h2>Repository Information</h2>
      <p><strong>Full Name:</strong> {repo.full_name}</p>
      <p><strong>Created:</strong> {new Date(repo.created_at).toLocaleDateString()}</p>
      <p><strong>Last Updated:</strong> {new Date(repo.updated_at).toLocaleDateString()}</p>

      {repo.topics?.length > 0 && (
        <>
          <h3>Topics</h3>
          <div className="repo-topics">
            {repo.topics.map(topic => <span key={topic}>{topic}</span>)}
          </div>
        </>
      )}

      <div className="repo-actions">
        <a href={repo.html_url} target="_blank" rel="noreferrer">Open on GitHub ↗</a>
        {repo.homepage && <a href={repo.homepage} target="_blank" rel="noreferrer">Live Demo ↗</a>}
      </div>

      <div className="commit-history">
        <h2>Latest 3 Git Commits</h2>

        {commitsLoading && <p>Loading commit history...</p>}
        {commitsError && <p>Unable to load commits: {commitsError}</p>}

        {commits && commits.map(commit => (
          <article className="commit-item" key={commit.sha}>
            <div className="commit-dot"></div>
            <div className="commit-content">
              <h4>{commit.commit.message}</h4>
              <div className="commit-meta">
                <span>{commit.commit.author?.name || "Unknown author"}</span>
                <span>{new Date(commit.commit.author?.date).toLocaleDateString()}</span>
              </div>
              <a href={commit.html_url} target="_blank" rel="noreferrer">
                {commit.sha.slice(0, 7)} ↗
              </a>
            </div>
          </article>
        ))}
      </div>

      <Link to="/projects">← Back to Projects</Link>
    </section>
  );
}
