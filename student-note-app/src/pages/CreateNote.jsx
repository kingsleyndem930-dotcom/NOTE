import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import NoteForm from "../components/NoteForm";
import { createNote } from "../utils/storage";

function CreateNote() {
  const { user } = useAuth();
  const navigate = useNavigate();

  function handleCreate(noteData) {
    createNote(noteData, user.id);
    navigate("/notes");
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

      <NoteForm onSubmit={handleCreate} submitLabel="Create Note" />
    </section>
  );
}

export default CreateNote;
