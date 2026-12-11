
import { useState } from "react";
import { Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";

export default function Projects() {
  const [username, setUsername] = useState("rawatimansingh718-Vk");
  const [searchInput, setSearchInput] = useState("rawatimansingh718-Vk");
  const [filter, setFilter] = useState("All");

  const { data: repositories, loading, error } = useFetch(
    `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=10`
  );

  function handleSearch(event) {
    event.preventDefault();

    const newUsername = searchInput.trim();

    if (newUsername) {
      setUsername(newUsername);
      setFilter("All");
    }
  }

  if (loading) {
    return (
      <section className="page">
        <h1>My GitHub Projects</h1>
        <p>Loading repositories for {username}...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="page">
        <h1>Unable to Load Projects</h1>
        <p>{error}</p>
        <p>Check the GitHub username and try again.</p>
        <form onSubmit={handleSearch}>
          <input
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            placeholder="Enter GitHub username"
          />
          <button type="submit">Search</button>
        </form>
      </section>
    );
  }

  const languages = [
    "All",
    ...new Set((repositories || []).map(repo => repo.language).filter(Boolean))
  ];

  const filteredRepositories = (repositories || []).filter(repo =>
    filter === "All" || repo.language === filter
  );

  return (
    <section className="page github-projects">
      <span className="api-label">LIVE GITHUB API</span>
      <h1>GitHub Projects</h1>
      <p>Explore repositories from any GitHub username.</p>

      <form onSubmit={handleSearch}>
        <input
          type="text"
          value={searchInput}
          onChange={(event) => setSearchInput(event.target.value)}
          placeholder="Enter GitHub username"
        />
        <button type="submit">Search</button>
      </form>

      <div className="filters">
        {languages.map(language => (
          <button
            key={language}
            className={filter === language ? "selected" : ""}
            onClick={() => setFilter(language)}
          >
            {language}
          </button>
        ))}
      </div>

      <p className="results-count">
        Showing {filteredRepositories.length} repositories for {username}
      </p>

      <div className="github-grid">
        {filteredRepositories.map(repo => (
          <article className="github-card" key={repo.id}>
            <div className="github-card-top">
              <span>📁 Repository</span>
              <span>★ {repo.stargazers_count}</span>
            </div>

            <h2>
              <Link to={`/projects/${repo.name}`}>{repo.name}</Link>
            </h2>

            <p>{repo.description || "No description provided for this repository."}</p>

            <div className="repo-stats">
              <span>● {repo.language || "Other"}</span>
              <span>⑂ {repo.forks_count} forks</span>
            </div>

            {repo.topics?.length > 0 && (
              <div className="repo-topics">
                {repo.topics.slice(0, 4).map(topic => (
                  <span key={topic}>{topic}</span>
                ))}
              </div>
            )}

            <div className="repo-actions">
              <Link to={`/projects/${repo.name}`}>View Details →</Link>
              <a href={repo.html_url} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              {repo.homepage && (
                <a href={repo.homepage} target="_blank" rel="noreferrer">
                  Live Demo ↗
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
