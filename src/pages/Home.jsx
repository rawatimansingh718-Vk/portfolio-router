import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="hero">
      <p className="eyebrow">WELCOME TO MY PORTFOLIO</p>
      <h1>Hello, I'm Iman Rawat</h1>
      <h2>Computer Engineering Student</h2>
      <p>I am learning web development and building projects with HTML, CSS, JavaScript, and React.</p>
      <Link className="button" to="/projects">View My Projects</Link>

      <div className="stats">
        <div><strong>4+</strong><span>Projects</span></div>
        <div><strong>5+</strong><span>Technologies</span></div>
        <div><strong>1+</strong><span>Years Learning</span></div>
      </div>
    </section>
  );
}
