import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { fetchNotes } from "../utils/storage";

function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [noteCount, setNoteCount] = useState(0);

  useEffect(() => {
    async function loadCount() {
      try {
        const notes = await fetchNotes();
        setNoteCount(notes.length);
      } catch {
        setNoteCount(0);
      }
    }

    loadCount();
  }, []);

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <h1>Profile</h1>
          <p className="muted-text">Manage your student account.</p>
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

        <div style={{ marginTop: "1.25rem" }}>
          <button type="button" className="btn btn-danger" onClick={handleLogout}>
            Sign Out
          </button>
        </div>
      </div>
    </section>
  );
}

export default Profile;
