import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import NoteCard from "../components/NoteCard";
import {
  fetchNotes,
  getUniqueSubjects,
  getNotesBySubject,
  deleteNote,
} from "../utils/storage";

function Subjects() {
  const [notes, setNotes] = useState([]);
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
  const filteredNotes = getNotesBySubject(notes, selectedSubject);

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
          <h1>Subjects</h1>
          <p className="muted-text">Browse your notes by subject category.</p>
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

      {isLoading ? (
        <p className="muted-text">Loading subjects...</p>
      ) : subjects.length === 0 ? (
        <div className="empty-state">
          <p>No subjects yet. Create a note to add your first subject.</p>
          <Link to="/notes/new" className="btn btn-primary">
            Create Note
          </Link>
        </div>
      ) : (
        <>
          <div className="subject-chips">
            <button
              type="button"
              className={`chip-button ${selectedSubject === "All" ? "chip-active" : ""}`}
              onClick={() => setSelectedSubject("All")}
            >
              All ({notes.length})
            </button>
            {subjects.map((subject) => {
              const count = getNotesBySubject(notes, subject).length;
              return (
                <button
                  key={subject}
                  type="button"
                  className={`chip-button ${selectedSubject === subject ? "chip-active" : ""}`}
                  onClick={() => setSelectedSubject(subject)}
                >
                  {subject} ({count})
                </button>
              );
            })}
          </div>

          <div className="notes-grid">
            {filteredNotes.map((note) => (
              <NoteCard key={note.id} note={note} onDelete={handleDelete} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}

export default Subjects;
