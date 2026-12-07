function Dashboard({ total, completed, remaining }) {
  return (
    <section className="dashboard">

      <div className="stat-card">
        <span>📚</span>
        <h3>Total Tasks</h3>
        <p>{total}</p>
      </div>

      <div className="stat-card">
        <span>🌸</span>
        <h3>Completed</h3>
        <p>{completed}</p>
      </div>

      <div className="stat-card">
        <span>⏳</span>
        <h3>Remaining</h3>
        <p>{remaining}</p>
      </div>

    </section>
  );
}

export default Dashboard;