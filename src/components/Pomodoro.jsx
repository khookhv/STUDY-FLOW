import { useEffect, useState } from "react";

function Pomodoro() {
  const [mode, setMode] = useState("Focus");
  const [seconds, setSeconds] = useState(25 * 60);
  const [running, setRunning] = useState(false);

  const durations = {
    Focus: 25 * 60,
    "Short Break": 5 * 60,
    "Long Break": 15 * 60
  };

  useEffect(() => {
    if (!running) return;

    const timer = setInterval(() => {
      setSeconds(prev => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [running]);

  function changeMode(newMode) {
    setRunning(false);
    setMode(newMode);
    setSeconds(durations[newMode]);
  }

  function resetTimer() {
    setRunning(false);
    setSeconds(durations[mode]);
  }

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  return (
    <section className="pomodoro">

      <p className="subtitle">TIME TO FOCUS</p>
      <h2>Pomodoro Timer 🍅</h2>

      <div className="timer-modes">
        {Object.keys(durations).map(item => (
          <button
            key={item}
            className={mode === item ? "active" : ""}
            onClick={() => changeMode(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="timer-display">
        {String(minutes).padStart(2, "0")}:
        {String(remainingSeconds).padStart(2, "0")}
      </div>

      {seconds === 0 && (
        <p className="timer-message">
          Time is up! Take a moment for yourself. 🌷
        </p>
      )}

      <div className="timer-actions">
        <button onClick={() => setRunning(!running)}>
          {running ? "Pause" : "Start"}
        </button>

        <button className="reset-btn" onClick={resetTimer}>
          Reset
        </button>
      </div>

    </section>
  );
}

export default Pomodoro;