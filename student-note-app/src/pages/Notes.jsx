import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import NoteCard from "../components/NoteCard";
import SearchBar from "../components/SearchBar";
import {
  fetchNotes,
  getUniqueSubjects,
  getNotesBySubject,
  searchNotes,
  deleteNote,
} from "../utils/storage";

function Notes() {
  const [notes, setNotes] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("All");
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
  const bySubject = getNotesBySubject(notes, selectedSubject);
  const filteredNotes = searchNotes(bySubject, searchTerm);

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
            {filteredNotes.length} of {notes.length} notes shown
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
        subjects={subjects}
        selectedSubject={selectedSubject}
        onSubjectChange={setSelectedSubject}
      />

      {isLoading ? (
        <p className="muted-text">Loading notes...</p>
      ) : notes.length === 0 ? (
        <div className="empty-state">
          <p>You haven&apos;t created any notes yet.</p>
          <Link to="/notes/new" className="btn btn-primary">
            Create Your First Note
          </Link>
        </div>
      ) : filteredNotes.length === 0 ? (
        <div className="empty-state">
          <p>No notes match your current search or subject filter.</p>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              setSearchTerm("");
              setSelectedSubject("All");
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="notes-grid">
          {filteredNotes.map((note) => (
            <NoteCard key={note.id} note={note} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </section>
  );
}

export default Notes;
