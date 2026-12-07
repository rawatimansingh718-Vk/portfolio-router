import profilePhoto from "../assets/profile.jpg";
import useFetch from "../hooks/useFetch";

const USERNAME = "rawatimansingh718-Vk";

export default function About() {
  const { data: profile, loading, error } = useFetch(
    `https://api.github.com/users/${USERNAME}`
  );

  return (
    <section className="page">
      <span className="api-label">ABOUT ME</span>
      <h1>About Me</h1>

      <div className="about-card">
        <img
          className="about-photo"
          src={profile?.avatar_url || profilePhoto}
          alt="GitHub profile avatar"
        />

        <div>
          <h2>{profile?.name || "Iman Rawat"}</h2>
          <p>
            I am a Computer Engineering student at Gachon University.
            I enjoy learning programming and creating useful websites.
          </p>

          {loading && <p>Loading GitHub profile...</p>}
          {error && <p>GitHub profile information is temporarily unavailable.</p>}

          {profile && (
            <div className="profile-stats">
              <div><strong>{profile.public_repos}</strong><span>Repositories</span></div>
              <div><strong>{profile.followers}</strong><span>Followers</span></div>
              <div><strong>{profile.following}</strong><span>Following</span></div>
            </div>
          )}

          <h3>GitHub Bio</h3>
          <p>{profile?.bio || "Computer Engineering student and aspiring developer."}</p>

          <a href={`https://github.com/${USERNAME}`} target="_blank" rel="noreferrer">
            Visit My GitHub Profile ↗
          </a>

          <h3>Education</h3>
          <p>Computer Engineering - Gachon University</p>

          <h3>My Skills</h3>
          <ul>
            <li>HTML and CSS</li>
            <li>JavaScript and React</li>
            <li>Java and Python basics</li>
            <li>Git and GitHub</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
