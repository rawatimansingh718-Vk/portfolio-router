import { NavLink, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <>
      <header>
        <nav className="navbar">
          <h2>Iman's Portfolio</h2>
          <div className="nav-links">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/projects">Projects</NavLink>
            <NavLink to="/contact">Contact</NavLink>
            <NavLink to="/fetch-api-exercises">API Exercises</NavLink>
          </div>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
      <footer>© 2026 Iman's Portfolio | Built with React</footer>
    </>
  );
}
