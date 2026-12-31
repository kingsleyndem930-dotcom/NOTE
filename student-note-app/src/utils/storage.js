import { apiRequest } from "./api";

export async function fetchNotes({ q = "", subject = "All" } = {}) {
  const params = new URLSearchParams();

  if (q.trim()) {
    params.set("q", q.trim());
  }

  if (subject && subject !== "All") {
    params.set("subject", subject);
  }

  const queryString = params.toString();
  const path = queryString ? `/api/notes?${queryString}` : "/api/notes";
  const data = await apiRequest(path);
  return data.notes || [];
}

export async function fetchNoteById(noteId) {
  const data = await apiRequest(`/api/notes/${noteId}`);
  return data.note;
}

export async function createNote(noteData) {
  const data = await apiRequest("/api/notes", {
    method: "POST",
    body: JSON.stringify(noteData),
  });
  return data.note;
}

export async function updateNote(noteId, updatedData) {
  const data = await apiRequest(`/api/notes/${noteId}`, {
    method: "PUT",
    body: JSON.stringify(updatedData),
  });
  return data.note;
}

export async function deleteNote(noteId) {
  return apiRequest(`/api/notes/${noteId}`, {
    method: "DELETE",
  });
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
