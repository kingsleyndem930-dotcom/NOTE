const NOTES_KEY = "student_note_app_notes_v1";

export function readNotes() {
  try {
    const rawData = localStorage.getItem(NOTES_KEY);
    if (!rawData) {
      return [];
    }
    const parsed = JSON.parse(rawData);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveNotes(notes) {
  localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
}

export function createNote(noteData, ownerId) {
  const notes = readNotes();
  const now = new Date().toISOString();

  const newNote = {
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    ownerId,
    title: noteData.title.trim(),
    subject: noteData.subject.trim(),
    content: noteData.content.trim(),
    createdAt: now,
    updatedAt: now,
  };

  const updatedNotes = [newNote, ...notes];
  saveNotes(updatedNotes);
  return newNote;
}

export function updateNote(noteId, updatedData, ownerId) {
  const notes = readNotes();
  let updatedNote = null;

  const updatedNotes = notes.map((note) => {
    if (note.id === noteId && note.ownerId === ownerId) {
      updatedNote = {
        ...note,
        title: updatedData.title.trim(),
        subject: updatedData.subject.trim(),
        content: updatedData.content.trim(),
        updatedAt: new Date().toISOString(),
      };
      return updatedNote;
    }
    return note;
  });

  if (updatedNote) {
    saveNotes(updatedNotes);
  }

  return updatedNote;
}

export function deleteNote(noteId, ownerId) {
  const notes = readNotes();
  const updatedNotes = notes.filter(
    (note) => !(note.id === noteId && note.ownerId === ownerId)
  );
  saveNotes(updatedNotes);
  return updatedNotes;
}

export function getNotesForUser(ownerId) {
  const notes = readNotes();
  return notes.filter((note) => note.ownerId === ownerId);
}

export function getNoteById(noteId, ownerId) {
  const notes = readNotes();
  return notes.find((note) => note.id === noteId && note.ownerId === ownerId) || null;
}

export function searchNotes(notes, searchTerm) {
  const normalizedTerm = searchTerm.trim().toLowerCase();
  if (!normalizedTerm) {
    return notes;
  }

  return notes.filter((note) => {
    return (
      note.title.toLowerCase().includes(normalizedTerm) ||
      note.subject.toLowerCase().includes(normalizedTerm) ||
      note.content.toLowerCase().includes(normalizedTerm)
    );
  });
}

export function getNotesBySubject(notes, subject) {
  if (!subject || subject === "All") {
    return notes;
  }

  return notes.filter(
    (note) => note.subject.toLowerCase() === subject.toLowerCase()
  );
}

export function getUniqueSubjects(notes) {
  const subjects = notes.map((note) => note.subject.trim()).filter(Boolean);
  return [...new Set(subjects)].sort((a, b) => a.localeCompare(b));
}
