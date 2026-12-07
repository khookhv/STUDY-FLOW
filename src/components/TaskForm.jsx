function TaskForm({ task, setTask, steps, setSteps, addTask }) {
  return (
    <form
      className="task-form task-form-expanded"
      onSubmit={e => {
        e.preventDefault();
        addTask();
      }}
    >
      <input
        type="text"
        placeholder="Task title (e.g. Prepare React Exam)"
        value={task}
        onChange={e => setTask(e.target.value)}
      />

      <textarea
        placeholder={"Add your steps, one per line:\nReview Components\nPractice Props\nStudy useState"}
        value={steps}
        onChange={e => setSteps(e.target.value)}
        rows="4"
      />

      <p className="form-hint">
        Tip: Write each step on a separate line.
      </p>

      <button type="submit">+ Add Task</button>
    </form>
  );
}

export default TaskForm;