function SearchBar({
  searchTerm,
  onSearchChange,
  subjects = [],
  selectedSubject = "All",
  onSubjectChange,
}) {
  return (
    <div className="search-bar">
      <div className="search-input-group">
        <label htmlFor="search-notes" className="sr-only">
          Search notes
        </label>
        <input
          id="search-notes"
          type="search"
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search by title, subject, or content..."
        />
        {searchTerm && (
          <button
            type="button"
            className="btn btn-secondary btn-small"
            onClick={() => onSearchChange("")}
          >
            Clear
          </button>
        )}
      </div>

      {onSubjectChange && (
        <div className="subject-filter-group">
          <label htmlFor="subject-filter" className="sr-only">
            Filter by subject
          </label>
          <select
            id="subject-filter"
            value={selectedSubject}
            onChange={(event) => onSubjectChange(event.target.value)}
          >
            <option value="All">All Subjects</option>
            {subjects.map((subject) => (
              <option key={subject} value={subject}>
                {subject}
              </option>
            ))}
          </select>
        </div>
      )}
    </div>
  );
}

export default SearchBar;
