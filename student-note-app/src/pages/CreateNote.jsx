import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import NoteForm from "../components/NoteForm";
import { createNote } from "../utils/storage";

function CreateNote() {
  const navigate = useNavigate();
  const [error, setError] = useState("");

  async function handleCreate(noteData) {
    try {
      setError("");
      await createNote(noteData);
      navigate("/notes");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <h1>Create Note</h1>
          <p className="muted-text">Add a new study note to your collection.</p>
        </div>
        <Link to="/notes" className="btn btn-secondary">
          Back to Notes
        </Link>
      </div>

      <NoteForm onSubmit={handleCreate} submitLabel="Create Note" error={error} />
    </section>
  );
}

export default CreateNote;
