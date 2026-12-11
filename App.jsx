
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState(() => {
    return JSON.parse(localStorage.getItem("tasks")) || [];
  });

  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("all");

  // Save tasks
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Add task
  const addTask = () => {
    if (!input.trim()) return;

    const newTask = {
      id: Date.now(),
      text: input.trim(),
      completed: false,
      priority: "Medium",
    };

    setTasks([...tasks, newTask]);
    setInput("");
  };

  // Delete task
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // Complete task
  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  // Change priority
  const changePriority = (id, priority) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, priority: priority }
          : task
      )
    );
  };

  // Filter tasks
  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  const completedCount = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingCount = tasks.length - completedCount;

  const progress = tasks.length
    ? (completedCount / tasks.length) * 100
    : 0;

  return (
    <div className="app">

      {/* Header */}
      <header>
        <h1>TaskFlow<span>.</span></h1>
        <p>Your productivity, simplified.</p>
      </header>

      <main className="container">

        {/* Welcome */}
        <div className="welcome">
          <div>
            <h2>My Tasks</h2>
            <p>Make today count. One task at a time.</p>
          </div>

          <div className="task-count">
            {tasks.length} Tasks
          </div>
        </div>

        {/* Statistics */}
        <div className="stats">

          <div className="stat-card">
            <span>Total Tasks</span>
            <h2>{tasks.length}</h2>
          </div>

          <div className="stat-card">
            <span>Completed</span>
            <h2>{completedCount}</h2>
          </div>

          <div className="stat-card">
            <span>Pending</span>
            <h2>{pendingCount}</h2>
          </div>

        </div>

        {/* Progress */}
        <div className="progress-section">

          <div className="progress-info">
            <span>Overall Progress</span>
            <span>{Math.round(progress)}%</span>
          </div>

          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            ></div>
          </div>

        </div>

        {/* Input */}
        <div className="input-section">

          <input
            type="text"
            placeholder="What needs to be done?"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") addTask();
            }}
          />

          <button className="add-btn" onClick={addTask}>
            + Add Task
          </button>

        </div>

        {/* Filters */}
        <div className="filters">

          {["all", "active", "completed"].map((item) => (
            <button
              key={item}
              className={filter === item ? "selected" : ""}
              onClick={() => setFilter(item)}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </button>
          ))}

        </div>

        {/* Task List */}
        <div className="task-list">

          {filteredTasks.length === 0 ? (

            <div className="empty">
              <h3>No tasks found</h3>
              <p>Add a task to get started!</p>
            </div>

          ) : (

            filteredTasks.map((task) => (

              <div className="task-item" key={task.id}>

                <div className="task-left">

                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                  />

                  <span className={task.completed ? "done" : ""}>
                    {task.text}
                  </span>

                </div>

                <div className="task-actions">

                  <select
                    value={task.priority}
                    onChange={(e) =>
                      changePriority(task.id, e.target.value)
                    }
                    className={`priority ${task.priority.toLowerCase()}`}
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>

                  <button
                    className="delete-btn"
                    onClick={() => deleteTask(task.id)}
                  >
                    Delete
                  </button>

                </div>

              </div>

            ))

          )}

        </div>

        <footer>
          Keep going. You're doing great!
        </footer>

      </main>

    </div>
  );
}

export default App;
