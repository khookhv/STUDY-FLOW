function Footer({ setPage }) {
  return (
    <footer className="footer">

      <h2>StudyFlow ✨</h2>

      <p>Your space to learn, grow and achieve.</p>

      <div className="footer-links">
        <button onClick={() => setPage("Home")}>
          Home
        </button>

        <button onClick={() => setPage("Exams")}>
          Exams
        </button>
      </div>

      <p className="copyright">
        © 2026 StudyFlow. Made with 💜 for your dreams.
      </p>

    </footer>
  );
}

export default Footer;