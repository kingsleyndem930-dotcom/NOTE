import { useState, useEffect } from "react";

function NoteForm({ initialValues, onSubmit, submitLabel = "Save Note", error }) {
  const [title, setTitle] = useState(initialValues?.title || "");
  const [subject, setSubject] = useState(initialValues?.subject || "");
  const [content, setContent] = useState(initialValues?.content || "");
  const [localError, setLocalError] = useState("");

  useEffect(() => {
    if (initialValues) {
      setTitle(initialValues.title || "");
      setSubject(initialValues.subject || "");
      setContent(initialValues.content || "");
    }
  }, [initialValues]);

  function handleSubmit(event) {
    event.preventDefault();

    if (!title.trim() || !subject.trim() || !content.trim()) {
      setLocalError("Please fill in the title, subject, and content.");
      return;
    }

    setLocalError("");
    onSubmit({
      title: title.trim(),
      subject: subject.trim(),
      content: content.trim(),
    });
  }

  return (
    <form className="form-card" onSubmit={handleSubmit} noValidate>
      {(localError || error) && (
        <p className="alert alert-error" role="alert">
          {localError || error}
        </p>
      )}

      <div className="form-group">
        <label htmlFor="note-title">Title</label>
        <input
          id="note-title"
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="e.g., Quadratic Formula Review"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="note-subject">Subject</label>
        <input
          id="note-subject"
          type="text"
          value={subject}
          onChange={(event) => setSubject(event.target.value)}
          placeholder="e.g., Mathematics"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="note-content">Note Content</label>
        <textarea
          id="note-content"
          rows="7"
          value={content}
          onChange={(event) => setContent(event.target.value)}
          placeholder="Write your notes here..."
          required
        />
      </div>

      <button type="submit" className="btn btn-primary">
        {submitLabel}
      </button>
    </form>
  );
}

export default NoteForm;
