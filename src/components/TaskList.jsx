import TaskItem from "./TaskItem.jsx";

const EMPTY_MESSAGES = {
  all: "No tasks yet — add one above.",
  active: "No active tasks. Nice work!",
  completed: "No completed tasks yet.",
};

export default function TaskList({ tasks, tab, onToggle, onDelete }) {
  const showDelete = tab === "completed";

  if (tasks.length === 0) {
    return (
      <ul className="task-list">
        <li className="task-list__empty">{EMPTY_MESSAGES[tab]}</li>
      </ul>
    );
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          showDelete={showDelete}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
