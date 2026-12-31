import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import NoteCard from "../components/NoteCard";
import SearchBar from "../components/SearchBar";
import { fetchNotes, getUniqueSubjects, deleteNote } from "../utils/storage";

function Notes() {
  const [notes, setNotes] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("All");
  const [activeQuery, setActiveQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadNotes(query = "", subject = "All") {
    setIsLoading(true);
    setError("");
    try {
      const data = await fetchNotes({ q: query, subject });
      setNotes(data);
      if (!query && subject === "All") {
        setSubjects(getUniqueSubjects(data));
      }
      setActiveQuery(query);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadNotes("", "All");
  }, []);

  function handleSubjectChange(nextSubject) {
    setSelectedSubject(nextSubject);
    loadNotes(searchTerm, nextSubject);
  }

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
          <h1>All Notes</h1>
          <p className="muted-text">
            {notes.length} {notes.length === 1 ? "note" : "notes"} found
          </p>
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

      <SearchBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onSearchSubmit={() => loadNotes(searchTerm, selectedSubject)}
        onClear={() => loadNotes("", selectedSubject)}
        subjects={subjects}
        selectedSubject={selectedSubject}
        onSubjectChange={handleSubjectChange}
      />

      {isLoading ? (
        <p className="muted-text">Loading notes...</p>
      ) : notes.length === 0 ? (
        <div className="empty-state">
          {activeQuery || selectedSubject !== "All" ? (
            <>
              <p>No notes match your current search or subject filter.</p>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setSearchTerm("");
                  setSelectedSubject("All");
                  loadNotes("", "All");
                }}
              >
                Reset Filters
              </button>
            </>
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
          {notes.map((note) => (
            <NoteCard key={note.id} note={note} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </section>
  );
}

export default Notes;
