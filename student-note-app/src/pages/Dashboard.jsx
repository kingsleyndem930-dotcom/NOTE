import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import NoteCard from "../components/NoteCard";
import SearchBar from "../components/SearchBar";
import { fetchNotes, getUniqueSubjects, deleteNote } from "../utils/storage";

function Dashboard() {
  const { user } = useAuth();
  const [notes, setNotes] = useState([]);
  const [allSubjects, setAllSubjects] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeQuery, setActiveQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadNotes(query = "") {
    setIsLoading(true);
    setError("");
    try {
      const data = await fetchNotes({ q: query });
      setNotes(data);
      if (!query) {
        setAllSubjects(getUniqueSubjects(data));
      }
      setActiveQuery(query);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadNotes("");
  }, []);

  const recentNotes = notes.slice(0, 6);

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
          <span className="stat-label">{activeQuery ? "Matching Notes" : "Saved Notes"}</span>
          <strong className="stat-value">{notes.length}</strong>
        </div>
        <div className="stat-card">
          <span className="stat-label">Subjects</span>
          <strong className="stat-value">{allSubjects.length}</strong>
        </div>
      </div>

      <div className="dashboard-section">
        <div className="section-header">
          <h2>Quick Search</h2>
        </div>
        <SearchBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          onSearchSubmit={() => loadNotes(searchTerm)}
          onClear={() => loadNotes("")}
        />
      </div>

      {allSubjects.length > 0 && (
        <div className="dashboard-section">
          <div className="section-header">
            <h2>Your Subjects</h2>
            <Link to="/subjects" className="text-link">
              View all
            </Link>
          </div>
          <div className="subject-chips">
            {allSubjects.map((subject) => (
              <span key={subject} className="subject-badge">
                {subject}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="dashboard-section">
        <div className="section-header">
          <h2>{activeQuery ? `Search Results for "${activeQuery}"` : "Recent Notes"}</h2>
          <Link to="/notes" className="text-link">
            All notes
          </Link>
        </div>

        {isLoading ? (
          <p className="muted-text">Loading notes...</p>
        ) : recentNotes.length === 0 ? (
          <div className="empty-state">
            {activeQuery ? (
              <p>No notes match &ldquo;{activeQuery}&rdquo;.</p>
            ) : (
              <>
                <p>You haven&apos;t created any notes yet.</p>
                <Link to="/notes/new" className="btn btn-primary">
                  Create Your First Note
                </Link>
              </>
            )}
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
