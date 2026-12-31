import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Home() {
  const { user } = useAuth();

  return (
    <section className="hero">
      <div className="hero-card">
        <span className="hero-badge">Full-Stack Student Project</span>
        <h1>Organize your study notes in one simple place.</h1>
        <p className="hero-subtitle">
          Create notes by subject, search instantly, and keep your data synced
          securely with a Node.js, Express, and SQLite backend.
        </p>

        <div className="hero-actions">
          {user ? (
            <Link to="/dashboard" className="btn btn-primary">
              Go to Dashboard
            </Link>
          ) : (
            <>
              <Link to="/register" className="btn btn-primary">
                Create Account
              </Link>
              <Link to="/login" className="btn btn-secondary">
                Sign In
              </Link>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

export default Home;
