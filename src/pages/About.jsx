import profilePhoto from "../assets/profile.jpg";

export default function About() {
  return (
    <section className="page">
      <h1>About Me</h1>
      <div className="about-card">
        <img className="about-photo" src={profilePhoto} alt="Iman Rawat" />
        <div>
          <h2>Iman Rawat</h2>
          <p>I am a Computer Engineering student at Gachon University. I enjoy learning programming and creating useful websites.</p>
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
