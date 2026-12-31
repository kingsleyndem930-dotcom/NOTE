import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import NoteCard from "../components/NoteCard";
import SearchBar from "../components/SearchBar";
import {
  fetchNotes,
  getUniqueSubjects,
  searchNotes,
  deleteNote,
} from "../utils/storage";

function Dashboard() {
  const { user } = useAuth();
  const [notes, setNotes] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadNotes() {
      try {
        const data = await fetchNotes();
        setNotes(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }

    loadNotes();
  }, []);

  const subjects = getUniqueSubjects(notes);
  const filteredNotes = searchNotes(notes, searchTerm);
  const recentNotes = filteredNotes.slice(0, 6);

  async function handleDelete(noteId) {
    const confirmed = window.confirm("Are you sure you want to delete this note?");
    if (!confirmed) return;

    try {
      await deleteNote(noteId);
      setNotes((prev) => prev.filter((note) => note.id !== noteId));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <h1>Welcome, {user.name}</h1>
          <p className="muted-text">Here is an overview of your study notes.</p>
        </div>
        <Link to="/notes/new" className="btn btn-primary">
          + Create Note
        </Link>
      </div>

      {error && (
        <p className="alert alert-error" role="alert">
          {error}
        </p>
      )}

      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-label">Saved Notes</span>
          <strong className="stat-value">{notes.length}</strong>
        </div>
        <div className="stat-card">
          <span className="stat-label">Subjects</span>
          <strong className="stat-value">{subjects.length}</strong>
        </div>
      </div>

      <div className="dashboard-section">
        <div className="section-header">
          <h2>Quick Search</h2>
        </div>
        <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      </div>

      {subjects.length > 0 && (
        <div className="dashboard-section">
          <div className="section-header">
            <h2>Your Subjects</h2>
            <Link to="/subjects" className="text-link">
              View all
            </Link>
          </div>
          <div className="subject-chips">
            {subjects.map((subject) => (
              <span key={subject} className="subject-badge">
                {subject}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="dashboard-section">
        <div className="section-header">
          <h2>Recent Notes</h2>
          <Link to="/notes" className="text-link">
            All notes
          </Link>
        </div>

        {isLoading ? (
          <p className="muted-text">Loading notes...</p>
        ) : notes.length === 0 ? (
          <div className="empty-state">
            <p>You haven&apos;t created any notes yet.</p>
            <Link to="/notes/new" className="btn btn-primary">
              Create Your First Note
            </Link>
          </div>
        ) : recentNotes.length === 0 ? (
          <div className="empty-state">
            <p>No notes match &ldquo;{searchTerm}&rdquo;.</p>
          </div>
        ) : (
          <div className="notes-grid">
            {recentNotes.map((note) => (
              <NoteCard key={note.id} note={note} onDelete={handleDelete} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Dashboard;
