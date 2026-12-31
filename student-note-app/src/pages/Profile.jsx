import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getNotesForUser } from "../utils/storage";

function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const noteCount = getNotesForUser(user.id).length;

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <h1>Profile</h1>
          <p className="muted-text">Manage your student demo account.</p>
        </div>
      </div>

      <div className="form-card profile-card">
        <div className="profile-row">
          <span className="profile-label">Name</span>
          <strong>{user.name}</strong>
        </div>
        <div className="profile-row">
          <span className="profile-label">Email</span>
          <strong>{user.email}</strong>
        </div>
        <div className="profile-row">
          <span className="profile-label">Saved Notes</span>
          <strong>{noteCount}</strong>
        </div>

        <p className="demo-notice">
          This account uses browser LocalStorage for learning purposes only and
          should not be used for sensitive data.
        </p>

        <button type="button" className="btn btn-danger" onClick={handleLogout}>
          Sign Out
        </button>
      </div>
    </section>
  );
}

export default Profile;
