import { useState } from "react";
import "./App.css";
import Tabs from "./components/Tabs.jsx";
import TaskForm from "./components/TaskForm.jsx";
import TaskList from "./components/TaskList.jsx";
import DeleteAllButton from "./components/DeleteAllButton.jsx";

// Seed data mirrors the mockup: two pending, one completed.
const INITIAL_TASKS = [
  { id: 1, text: "Do coding challenges", active: true },
  { id: 2, text: "Do coding challenges", active: true },
  { id: 3, text: "Do coding challenges", active: false },
];

let nextId = INITIAL_TASKS.length + 1;

export default function App() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [tab, setTab] = useState("all"); // "all" | "active" | "completed"

  // Requirement 3: Add is only usable on the All and Active tabs.
  const canAdd = tab === "all" || tab === "active";
  // Requirement 4: Delete is only usable on the Completed tab.
  const canDelete = tab === "completed";

  // Requirement 2: filter tasks per active tab.
  const visibleTasks = tasks.filter((task) => {
    if (tab === "active") return task.active;
    if (tab === "completed") return !task.active;
    return true;
  });

  const completedCount = tasks.filter((task) => !task.active).length;

  // Requirement 3: new tasks are added with active: true by default.
  function handleAddTask(text) {
    setTasks((prev) => [...prev, { id: nextId++, text, active: true }]);
  }

  // Requirement 5: ticking the checkbox flips active <-> completed
  // (active: true -> false shows strikethrough, and back again).
  function handleToggleTask(id) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, active: !task.active } : task
      )
    );
  }

  // Requirement 4: delete a single completed task.
  function handleDeleteTask(id) {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }

  // Requirement 4: delete all completed tasks at once.
  function handleDeleteAllCompleted() {
    setTasks((prev) => prev.filter((task) => task.active));
  }

  return (
    <div className="app">
      <div className="app__inner">
        <h1 className="app__title">#todo</h1>

        <Tabs activeTab={tab} onChange={setTab} />

        {canAdd && <TaskForm onAdd={handleAddTask} />}

        <TaskList
          tasks={visibleTasks}
          tab={tab}
          onToggle={handleToggleTask}
          onDelete={handleDeleteTask}
        />

        {canDelete && completedCount > 0 && (
          <DeleteAllButton onClick={handleDeleteAllCompleted} />
        )}
      </div>
    </div>
  );
}
