import { Navigate } from "react-router-dom";

function ProtectedRoute({ user, isLoading, children }) {
  if (isLoading) {
    return (
      <div className="page-center">
        <p>Checking session...</p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;
