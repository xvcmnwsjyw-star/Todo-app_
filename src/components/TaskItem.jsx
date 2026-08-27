export default function TaskItem({ task, showDelete, onToggle, onDelete }) {
  const isDone = !task.active;

  return (
    <li className="task-item">
      <label className="task-item__label">
        <input
          type="checkbox"
          className="task-item__checkbox"
          checked={isDone}
          onChange={() => onToggle(task.id)}
        />
        <span
          className={
            "task-item__text" + (isDone ? " task-item__text--done" : "")
          }
        >
          {task.text}
        </span>
      </label>

      {showDelete && (
        <button
          type="button"
          className="task-item__delete"
          aria-label="Delete task"
          onClick={() => onDelete(task.id)}
        >
          {/* trash icon (inline SVG, no external deps) */}
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
            <path d="M10 11v6" />
            <path d="M14 11v6" />
            <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
          </svg>
        </button>
      )}
    </li>
  );
}
