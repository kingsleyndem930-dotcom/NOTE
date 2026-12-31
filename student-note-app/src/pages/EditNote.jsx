import { Link, useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import NoteForm from "../components/NoteForm";
import { getNoteById, updateNote } from "../utils/storage";

function EditNote() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const note = getNoteById(id, user.id);

  if (!note) {
    return (
      <section className="page">
        <div className="empty-state">
          <h1>Note Not Found</h1>
          <p>This note does not exist or you do not have permission to edit it.</p>
          <Link to="/notes" className="btn btn-primary">
            Back to All Notes
          </Link>
        </div>
      </section>
    );
  }

  function handleUpdate(updatedData) {
    updateNote(id, updatedData, user.id);
    navigate("/notes");
  }

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <h1>Edit Note</h1>
          <p className="muted-text">Update the details for &ldquo;{note.title}&rdquo;.</p>
        </div>
        <Link to="/notes" className="btn btn-secondary">
          Cancel
        </Link>
      </div>

      <NoteForm
        initialValues={note}
        onSubmit={handleUpdate}
        submitLabel="Save Changes"
      />
    </section>
  );
}

export default EditNote;
