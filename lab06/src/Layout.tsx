import { Link, Outlet } from 'react-router-dom';
import './App.css';

function Layout() {
  return (
    <>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/courses">Courses</Link>
        <Link to="/about">About</Link>
      </nav>
      <main>
        <Outlet /> {/* Child route renders here */}
      </main>
      <footer>Student Portal 2026</footer>
    </>
  );
}

export default Layout;