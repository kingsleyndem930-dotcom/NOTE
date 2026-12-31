import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Home() {
  const { user } = useAuth();

  return (
    <section className="hero">
      <div className="hero-card">
        <span className="hero-badge">Student Learning Project</span>
        <h1>Organize your study notes in one simple place.</h1>
        <p className="hero-subtitle">
          Create notes by subject, search instantly, and keep track of what you
          are learning with a clean, responsive dashboard.
        </p>

        <div className="hero-actions">
          {user ? (
            <Link to="/dashboard" className="btn btn-primary">
              Go to Dashboard
            </Link>
          ) : (
            <>
              <Link to="/register" className="btn btn-primary">
                Create Free Demo Account
              </Link>
              <Link to="/login" className="btn btn-secondary">
                Sign In
              </Link>
            </>
          )}
        </div>

        <p className="demo-notice">
          Demo mode: notes and session info are stored in your browser&apos;s
          LocalStorage. No passwords are saved.
        </p>
      </div>
    </section>
  );
}

export default Home;
