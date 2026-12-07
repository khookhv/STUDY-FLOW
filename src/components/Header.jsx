function Header({ page, setPage, theme, toggleTheme }) {
  return (
    <header className="header">

      <h2 className="logo">StudyFlow ✨</h2>

      <nav>
        <button
          className={page === "Home" ? "nav-active" : ""}
          onClick={() => setPage("Home")}
        >
          Home
        </button>

        <button
          className={page === "Exams" ? "nav-active" : ""}
          onClick={() => setPage("Exams")}
        >
          Exams
        </button>
      </nav>

      <button className="theme-btn" onClick={toggleTheme}>
        {theme === "light" ? "🌙 Dark" : "☀️ Light"}
      </button>

    </header>
  );
}

export default Header;