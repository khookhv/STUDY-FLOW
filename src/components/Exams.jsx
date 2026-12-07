import { useState } from "react";

function Exams({ exams, setExams }) {
  const [subject, setSubject] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  function addExam(e) {
    e.preventDefault();

    if (!subject.trim() || !date || !time) return;

    const newExam = {
      id: crypto.randomUUID(),
      subject,
      date,
      time
    };

    setExams([...exams, newExam]);

    setSubject("");
    setDate("");
    setTime("");
  }

  function deleteExam(id) {
    setExams(exams.filter(exam => exam.id !== id));
  }

  function getTimeLeft(exam) {
    const examDate = new Date(`${exam.date}T${exam.time}`);
    const difference = examDate.getTime() - Date.now();

    if (difference <= 0) return "Exam time reached!";

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
      (difference / (1000 * 60 * 60)) % 24
    );

    return `${days} days and ${hours} hours left`;
  }

  const sortedExams = [...exams].sort((a, b) =>
    new Date(`${a.date}T${a.time}`) -
    new Date(`${b.date}T${b.time}`)
  );

  return (
    <section className="exams-page">

      <div className="welcome-section">
        <p className="subtitle">BE READY FOR YOUR SUCCESS</p>
        <h1>Exams Planner 📅</h1>
        <p>Plan ahead. Prepare well. Do your best.</p>
      </div>

      <form className="exam-form" onSubmit={addExam}>

        <h2>Add New Exam</h2>

        <input
          type="text"
          placeholder="Subject name"
          value={subject}
          onChange={e => setSubject(e.target.value)}
          required
        />

        <label>Exam Date</label>
        <input
          type="date"
          value={date}
          onChange={e => setDate(e.target.value)}
          required
        />

        <label>Exam Time</label>
        <input
          type="time"
          value={time}
          onChange={e => setTime(e.target.value)}
          required
        />

        <button type="submit">+ Add Exam</button>

      </form>

      <h2>Upcoming Exams 🎓</h2>

      {sortedExams.length === 0 ? (
        <p className="empty-message">No exams added yet.</p>
      ) : (
        sortedExams.map(exam => (
          <div className="exam-card" key={exam.id}>

            <div>
              <h3>{exam.subject}</h3>

              <p>📅 {exam.date}</p>
              <p>🕒 {exam.time}</p>

              <span className="countdown">
                {getTimeLeft(exam)}
              </span>
            </div>

            <button
              className="delete-btn"
              onClick={() => deleteExam(exam.id)}
            >
              Delete
            </button>

          </div>
        ))
      )}

    </section>
  );
}

export default Exams;