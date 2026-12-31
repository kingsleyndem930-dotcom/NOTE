# Student Note App — Complete Development Prompt Pack

## Project overview

Build a responsive **Student Note App** using JavaScript and React. The app helps students register, sign in, organize subjects, create notes, edit notes, delete notes, and search their notes.

The project is also a practical learning project for these concepts:

- Frontend development
- Authentication
- Authorization
- Routing
- React components
- React state
- Loops and array methods
- JavaScript functions
- Data storage
- Form validation
- Basic application security

Use beginner-friendly code and explain the important parts. Build the app in stages rather than generating everything at once.

---

# Prompt 1 — Set up the project

Act as a patient senior frontend developer and JavaScript tutor. Help me create a Student Note App from scratch.

I am a beginner. I use Windows and Visual Studio Code. Explain each step clearly and do not assume I already understand the tools.

Use:
- JavaScript
- React
- Vite
- React Router
- CSS
- Browser LocalStorage for an initial learning/demo version

First, check that Node.js and npm are installed. Explain how to check their versions in the VS Code terminal.

Then guide me through creating the project:

```bash
npm create vite@latest student-note-app -- --template react
cd student-note-app
npm install
npm install react-router-dom
npm run dev
```

Explain what each command does, how to open the local development URL, and how to stop and restart the development server.

Do not continue to the next stage until I confirm that the app runs.

---

# Prompt 2 — Plan the frontend and user interface

Design a clean, modern, responsive Student Note App.

The app should have these pages:

1. Welcome or landing page
2. Registration page
3. Login page
4. Student dashboard
5. All notes page
6. Create note page or form
7. Edit note page or form
8. Subject/category page
9. Profile or account page

The dashboard should include:
- A sidebar or mobile navigation
- A top navigation bar
- A welcome message
- A count of saved notes
- A list of subjects
- Recently created or updated notes
- A button to create a note
- A search field

A note should support:
- Title
- Subject
- Note content
- Creation date
- Last updated date

Use accessible labels, readable typography, clear buttons, helpful empty states, and responsive layouts for desktop and mobile.

Create reusable components instead of repeating the same markup. Explain the purpose of each component.

---

# Prompt 3 — Create the project folder structure

Organize the React project using this structure. Adjust it only when necessary and explain any changes.

```text
student-note-app/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Sidebar.jsx
│   │   ├── NoteCard.jsx
│   │   ├── NoteForm.jsx
│   │   ├── SearchBar.jsx
│   │   └── ProtectedRoute.jsx
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Notes.jsx
│   │   ├── CreateNote.jsx
│   │   ├── EditNote.jsx
│   │   ├── Subjects.jsx
│   │   └── Profile.jsx
│   ├── utils/
│   │   ├── storage.js
│   │   └── validators.js
│   ├── App.jsx
│   ├── main.jsx
│   └── style.css
├── index.html
└── package.json
```

Explain what folders and files are for. Create files only when they are needed. Keep the project understandable for a beginner.

---

# Prompt 4 — Learn and build reusable React components

Teach me React components by building the Student Note App.

Create and explain:
- `Navbar`
- `Sidebar`
- `NoteCard`
- `NoteForm`
- `SearchBar`
- `ProtectedRoute`

For each component:
1. Explain what a component is.
2. Explain why the component is useful.
3. Show its complete code.
4. Explain its props.
5. Show where it is imported and used.
6. Give me a small exercise to try.

Use function components and JSX. Avoid unnecessary advanced patterns.

---

# Prompt 5 — Learn JavaScript functions through the app

Teach JavaScript functions using real Student Note App features.

Create and explain functions for:

```js
function createNote(note) {
  // Add a new note.
}

function updateNote(noteId, updatedData) {
  // Update an existing note.
}

function deleteNote(noteId) {
  // Delete a note.
}

function searchNotes(notes, searchTerm) {
  // Return notes matching the search term.
}

function getNotesBySubject(notes, subject) {
  // Return notes for one subject.
}
```

Use clear examples and explain:
- Function declaration
- Parameters
- Arguments
- Return values
- Calling a function
- Arrow functions
- Scope
- Why functions help avoid repeated code

Do not leave incomplete placeholder functions in the final implementation. Connect the working functions to the app.

---

# Prompt 6 — Learn loops and array methods

Teach loops using student notes.

Create sample notes and demonstrate:

## A. For loop

Loop through notes and display each note's title.

## B. For...of loop

Go through each note and show its subject.

## C. forEach()

Display each note using the `forEach()` method.

## D. map()

Use `map()` in React to display a list of NoteCard components.

Example:

```jsx
{notes.map((note) => (
  <NoteCard key={note.id} note={note} />
))}
```

## E. filter()

Filter notes by subject and search term.

Explain the difference between a loop and an array method, what `key` means in React, and why stable unique IDs are important.

Give me practice exercises using the Student Note App data.

---

# Prompt 7 — Build state management

Teach me React state using the Student Note App.

Use the `useState` hook to manage:
- Notes
- Search text
- Selected subject
- Form inputs
- Loading and error messages where needed

Demonstrate how to:
- Create a note and update the notes state
- Edit a note
- Delete a note
- Search notes
- Filter notes by subject

Explain:
- What state means
- Why state changes cause React to render again
- How to update arrays without mutating the original array
- Why controlled form inputs are useful

Use beginner-friendly examples and connect each example to a visible app feature.

---

# Prompt 8 — Build registration and login

Create registration and login screens.

For the initial learning/demo version, use LocalStorage to demonstrate the flow. Make it clear that this is **not production-grade authentication**.

Registration fields:
- Student name
- Email address
- Password
- Confirm password

Login fields:
- Email address
- Password

Include:
- Required-field validation
- Basic email-format validation
- Password confirmation
- Clear error messages
- Success feedback
- Sign-out functionality

Do not store plain-text passwords in LocalStorage or present this demo as secure. Explain that real authentication must be handled by a trusted backend or authentication provider, with secure password hashing and session/token handling.

For a safe local demo, use a clearly labelled mock sign-in or a provider/backend test environment rather than pretending browser storage securely verifies passwords.

Explain the difference between registration, login, authentication, and a user session.

---

# Prompt 9 — Implement authentication context

Use React Context to make the current authentication state available across the application.

Create `AuthContext.jsx` with:
- An authentication provider
- A current user state
- A sign-in method suitable for the selected demo or real authentication provider
- A sign-out method
- A loading state during session restoration

Wrap the application with the provider in `main.jsx`.

Explain:
- What React Context is
- Why authentication state is shared
- What a provider does
- How components read context
- Why the app should wait for session restoration before deciding whether to redirect

Do not store passwords in the context or browser storage.

---

# Prompt 10 — Set up routing

Use React Router to create these routes:

```text
/
 /register
 /login
 /dashboard
 /notes
 /notes/new
 /notes/:id/edit
 /subjects
 /profile
```

Explain:
- What a route is
- What a URL path is
- What `BrowserRouter` does
- What `Routes` and `Route` do
- What `Link` and `useNavigate` do
- What a dynamic route parameter is

Create navigation links between pages. Make sure unknown routes show a friendly Not Found page.

---

# Prompt 11 — Implement protected routes and authorization

Create a `ProtectedRoute` component.

Requirements:
- Visitors who are not signed in should be redirected to `/login` when opening private pages.
- Signed-in users should be able to open their dashboard and notes.
- Users should only be able to read, edit, or delete notes belonging to their own account.
- A user must not gain access by changing a note ID in the URL.
- Show a useful access-denied or not-found message where appropriate.

Explain the difference:

**Authentication:** Who are you? Have you signed in?

**Authorization:** What are you allowed to access or do?

Important security requirement: frontend route guards improve the user experience but do not provide real security by themselves. In a production app, enforce ownership and permissions on the backend for every protected data request.

---

# Prompt 12 — Build create, read, update, and delete notes

Implement the main notes functionality.

## Create

Students can create a note with:
- Title
- Subject
- Content

Validate required fields and show helpful messages.

## Read

Display:
- All notes belonging to the signed-in student
- Note title
- Subject
- Date created
- Updated date
- Note content when a note is opened

## Update

Allow the owner of a note to edit its title, subject, and content.

## Delete

Allow the owner to delete a note. Ask for confirmation before deletion.

Use unique note IDs and associate each note with its owner ID.

Explain CRUD:
- Create
- Read
- Update
- Delete

Use reusable functions and React state. Ensure the UI updates after every operation.

---

# Prompt 13 — Add search and subject filtering

Add a search field to the notes page.

Students should be able to search notes by:
- Title
- Subject
- Content

Add subject filtering. A student should be able to select a subject and see only notes belonging to that subject.

Include:
- A clear-search control
- An All Subjects option
- A message when no notes match
- A message when the student has not created any notes

Explain how JavaScript `filter()`, `includes()`, and `toLowerCase()` work.

---

# Prompt 14 — Add data persistence

For the learning/demo version, save non-sensitive note data in LocalStorage.

Create utility functions in `storage.js` for:
- Reading notes
- Saving notes
- Updating saved notes
- Deleting saved notes

Handle missing or invalid stored data safely.

Explain:
- What LocalStorage is
- How `JSON.stringify()` works
- How `JSON.parse()` works
- Why browser storage is not a secure database
- The difference between temporary React state and persistent storage

Do not store passwords or sensitive authentication credentials in LocalStorage.

For production, plan a backend database with user ownership enforced by server-side authorization.

---

# Prompt 15 — Improve the user experience

Improve the interface with:
- Responsive mobile navigation
- Loading states
- Empty states
- Error messages
- Success messages
- Form validation
- Confirmation before deleting
- Consistent spacing and typography
- Keyboard-accessible controls
- Accessible labels and focus indicators

Make sure the app works on mobile, tablet, and desktop.

Do not add features that make the interface unnecessarily complicated.

---

# Prompt 16 — Test the complete application

Test the following cases:

## Registration and login
- Empty registration form
- Invalid email
- Password confirmation mismatch
- Successful demo or provider registration
- Incorrect sign-in details
- Sign-out

## Routing and authorization
- Open dashboard while signed out
- Open dashboard while signed in
- Open a private route directly
- Attempt to access another user's note
- Open an unknown URL

## Notes
- Create a note
- Display notes
- Edit a note
- Delete a note
- Search notes
- Filter by subject
- Refresh the page and check saved demo notes

Fix errors before moving on.

Explain how to use the browser developer tools and console to identify errors.

---

# Prompt 17 — Prepare for production

Review the application and explain what must change before real students use it.

Plan:
- A trusted authentication provider or secure backend
- A database
- Server-side authorization
- User-specific data access rules
- Secure session management
- Input validation on the server
- HTTPS
- Appropriate backups
- Privacy policy and responsible data handling

Never claim that LocalStorage authentication is secure. Do not put secret API keys in frontend code.

Recommend a suitable beginner-friendly backend option and explain how to connect it only after the frontend demo works.

---

# Prompt 18 — Final code review and learning assessment

Review the complete Student Note App.

Check:
- All imports and exports
- Component structure
- State updates
- Functions
- Loops and array methods
- Routing
- Authentication flow
- Authorization and ownership checks
- Form validation
- Data persistence
- Responsive layout
- Console errors

Then give me a beginner-friendly explanation of how the whole app works, from opening the website to signing in, creating a note, saving it, finding it, editing it, and signing out.

Finally, give me practical exercises:

1. Add a note priority field.
2. Add a favourite-notes feature.
3. Add a subject creation feature.
4. Add a note sorting feature.
5. Add a dark mode.
6. Add a note count to the dashboard.

For each exercise, explain the concept I should practise without immediately giving away the full solution.

---

# Instructions for the AI developer/tutor

Follow these rules throughout the project:

1. I am a beginner. Explain technical terms in simple language.
2. Work one stage at a time.
3. Give complete code for each file you ask me to create or replace.
4. Always state the exact filename and folder location.
5. Explain important lines of code after showing them.
6. Tell me exactly what command to run.
7. Tell me what result I should expect.
8. Wait for my confirmation before moving to the next stage.
9. If I report an error, troubleshoot that error before continuing.
10. Do not silently skip steps.
11. Do not generate a large, unexplained codebase all at once.
12. Use JavaScript and JSX, not TypeScript, for this beginner project.
13. Use meaningful variable and function names.
14. Keep the code readable and avoid unnecessary advanced abstractions.
15. Distinguish clearly between a learning/demo implementation and production security.
16. Do not claim authentication or authorization is secure unless it is enforced by a properly configured backend or trusted provider.

**Start with Prompt 1 only. Wait for my confirmation before proceeding to Prompt 2.**
