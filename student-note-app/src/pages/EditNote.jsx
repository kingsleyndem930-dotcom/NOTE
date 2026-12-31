import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import NoteForm from "../components/NoteForm";
import { fetchNoteById, updateNote } from "../utils/storage";

function EditNote() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [note, setNote] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    async function loadNote() {
      try {
        const fetched = await fetchNoteById(id);
        setNote(fetched);
      } catch (err) {
        setLoadError(err.message);
      } finally {
        setIsLoading(false);
      }
    }

    loadNote();
  }, [id]);

  if (isLoading) {
    return (
      <section className="page">
        <p className="muted-text">Loading note...</p>
      </section>
    );
  }

  if (loadError || !note) {
    return (
      <section className="page">
        <div className="empty-state">
          <h1>Access Denied or Note Not Found</h1>
          <p>
            {loadError ||
              "This note does not exist or you do not have permission to edit it."}
          </p>
          <Link to="/notes" className="btn btn-primary">
            Back to All Notes
          </Link>
        </div>
      </section>
    );
  }

  async function handleUpdate(updatedData) {
    try {
      setError("");
      await updateNote(id, updatedData);
      navigate("/notes");
    } catch (err) {
      setError(err.message);
    }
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
        error={error}
      />
    </section>
  );
}

export default EditNote;
