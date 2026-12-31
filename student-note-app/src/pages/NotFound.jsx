import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="page">
      <div className="empty-state">
        <h1>404 — Page Not Found</h1>
        <p>The page you are looking for doesn&apos;t exist.</p>
        <Link to="/" className="btn btn-primary">
          Go Home
        </Link>
      </div>
    </section>
  );
}

export default NotFound;
