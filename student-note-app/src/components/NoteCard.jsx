import { Link } from "react-router-dom";

function NoteCard({ note, onDelete }) {
  const formattedDate = note.updatedAt
    ? new Date(note.updatedAt).toLocaleDateString()
    : new Date(note.createdAt).toLocaleDateString();

  return (
    <article className="note-card">
      <div className="note-card-header">
        <span className="subject-badge">{note.subject}</span>
        <span className="note-date">Updated {formattedDate}</span>
      </div>

      <h3 className="note-title">{note.title}</h3>
      <p className="note-content">{note.content}</p>

      <div className="note-actions">
        <Link to={`/notes/${note.id}/edit`} className="btn btn-secondary btn-small">
          Edit
        </Link>
        {onDelete && (
          <button
            type="button"
            className="btn btn-danger btn-small"
            onClick={() => onDelete(note.id)}
          >
            Delete
          </button>
        )}
      </div>
    </article>
  );
}

export default NoteCard;
