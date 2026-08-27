import { useState } from "react";

export default function TaskForm({ onAdd }) {
  const [value, setValue] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const text = value.trim();
    if (!text) return;
    onAdd(text);
    setValue("");
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="task-form__input"
        placeholder="add details"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button type="submit" className="task-form__submit">
        Add
      </button>
    </form>
  );
}
