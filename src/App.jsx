import { useState, useEffect } from "react";

import Header from "./components/Header";
import Dashboard from "./components/Dashboard";
import TaskForm from "./components/TaskForm";
import TaskCard from "./components/TaskCard";
import Exams from "./components/Exams";
import Pomodoro from "./components/Pomodoro";
import Gallery from "./components/Gallery";
import MiniGame from "./components/MiniGame";
import Footer from "./components/Footer";

import "./App.css";

function App() {
  const [tasks, setTasks] = useState(() => {
    return JSON.parse(localStorage.getItem("tasks") || "[]");
  });

  const [exams, setExams] = useState(() => {
    return JSON.parse(localStorage.getItem("exams") || "[]");
  });

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });

  const [task, setTask] = useState("");
  const [steps, setSteps] = useState("");
  const [filter, setFilter] = useState("All");
  const [page, setPage] = useState("Home");

  // Save data
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem("exams", JSON.stringify(exams));
  }, [exams]);

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  // Theme
  function toggleTheme() {
    setTheme(theme === "light" ? "dark" : "light");
  }

  // Add Task with Steps
  function addTask() {
    if (!task.trim()) return;

    const newSteps = steps
      .split("\n")
      .map(step => step.trim())
      .filter(step => step !== "")
      .map(step => ({
        id: crypto.randomUUID(),
        title: step,
        completed: false
      }));

    const newTask = {
      id: crypto.randomUUID(),
      title: task,
      completed: false,
      steps: newSteps
    };

    setTasks([...tasks, newTask]);
    setTask("");
    setSteps("");
  }

  // Delete Task
  function deleteTask(id) {
    setTasks(tasks.filter(item => item.id !== id));
  }

  // Complete whole Task
  function toggleTask(id) {
    setTasks(tasks.map(item =>
      item.id === id
        ? { ...item, completed: !item.completed }
        : item
    ));
  }

  // Complete one Step
  function toggleStep(taskId, stepId) {
    setTasks(tasks.map(item => {
      if (item.id !== taskId) return item;

      const updatedSteps = (item.steps || []).map(step =>
        step.id === stepId
          ? { ...step, completed: !step.completed }
          : step
      );

      const allStepsCompleted =
        updatedSteps.length > 0 &&
        updatedSteps.every(step => step.completed);

      return {
        ...item,
        steps: updatedSteps,
        completed: allStepsCompleted
      };
    }));
  }

  // Dashboard statistics
  const total = tasks.length;
  const completed = tasks.filter(item => item.completed).length;
  const remaining = total - completed;

  // Filter Tasks
  const filteredTasks = tasks.filter(item => {
    if (filter === "Completed") return item.completed;
    if (filter === "Pending") return !item.completed;
    return true;
  });

  return (
    <div className={`app-container ${theme}`}>

      <Header
        page={page}
        setPage={setPage}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      <main className="main-content">

        {page === "Home" && (
          <>
            <section className="welcome-section">
              <p className="subtitle">YOUR PERSONAL STUDY SPACE</p>
              <h1>Welcome back! ✨</h1>
              <p>Small steps every day lead to big results.</p>
            </section>

            <Dashboard
              total={total}
              completed={completed}
              remaining={remaining}
            />

            <section className="tasks-section">
              <h2>My Tasks 📝</h2>

              <TaskForm
                task={task}
                setTask={setTask}
                steps={steps}
                setSteps={setSteps}
                addTask={addTask}
              />

              <div className="filters">
                {["All", "Pending", "Completed"].map(item => (
                  <button
                    key={item}
                    className={filter === item ? "active" : ""}
                    onClick={() => setFilter(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>

              {filteredTasks.length === 0 ? (
                <p className="empty-message">
                  No tasks here yet! 🌷
                </p>
              ) : (
                filteredTasks.map(item => (
                  <TaskCard
                    key={item.id}
                    task={item}
                    deleteTask={() => deleteTask(item.id)}
                    toggleTask={() => toggleTask(item.id)}
                    toggleStep={(stepId) =>
                      toggleStep(item.id, stepId)
                    }
                  />
                ))
              )}
            </section>

            <Pomodoro />
            <Gallery />
          </>
        )}

        {page === "Exams" && (
          <Exams exams={exams} setExams={setExams} />
        )}

      </main>
      <MiniGame />

      <Footer setPage={setPage} />

    </div>
  );
}

export default App;