function TaskCard({ task, deleteTask, toggleTask, toggleStep }) {
  const steps = task.steps || [];

  const completedSteps = steps.filter(
    step => step.completed
  ).length;

  const progress = steps.length > 0
    ? Math.round((completedSteps / steps.length) * 100)
    : task.completed ? 100 : 0;

  return (
    <div className={`task-card ${task.completed ? "done" : ""}`}>

      <div className="task-info">

        <div className="task-heading">
          <h3>{task.title}</h3>

          <button
            className="delete-btn"
            onClick={deleteTask}
          >
            Delete
          </button>
        </div>

        <div className="progress-info">
          <span>Progress</span>
          <span>{progress}%</span>
        </div>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

        {steps.length > 0 ? (
          <div className="steps-list">

            <p className="steps-title">
              My steps ({completedSteps}/{steps.length})
            </p>

            {steps.map(step => (
              <label className="step-item" key={step.id}>

                <input
                  type="checkbox"
                  checked={step.completed}
                  onChange={() => toggleStep(step.id)}
                />

                <span className={step.completed ? "step-done" : ""}>
                  {step.title}
                </span>

              </label>
            ))}

          </div>
        ) : (
          <p className="no-steps">
            No steps added to this task.
          </p>
        )}

        <button
          className="complete-task-btn"
          onClick={toggleTask}
        >
          {task.completed ? "Mark as Pending" : "Complete Task"}
        </button>

      </div>

    </div>
  );
}

export default TaskCard;