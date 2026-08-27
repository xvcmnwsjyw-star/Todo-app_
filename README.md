# #todo — React Todo App

A small Todo app built with React + Vite, matching the assignment's 3-tab design (All / Active / Completed).

## Run it

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  main.jsx                    entry point
  App.jsx                     root component, owns all task state & logic
  App.css                     styling matching the mockups
  index.css                   global reset
  components/
    Tabs.jsx                  All / Active / Completed tab bar
    TaskForm.jsx               "add details" input + Add button
    TaskList.jsx               renders the filtered list (or empty state)
    TaskItem.jsx                a single task row (checkbox, text, optional delete)
    DeleteAllButton.jsx        "delete all" button (Completed tab)
```

## How each requirement is implemented

1. **Giao diện / UI** — `App.jsx` renders one shared layout; `Tabs` switches which
   set of tasks is shown without changing the page shell.
2. **Tab behavior** — `App.jsx` keeps `tab` state (`all` / `active` / `completed`)
   and filters the `tasks` array accordingly before passing it to `TaskList`.
3. **Add task** — `TaskForm` is only rendered when `tab` is `all` or `active`
   (`canAdd` in `App.jsx`). Submitting always creates the task with
   `active: true`.
4. **Delete task** — the delete (trash) button only appears on `TaskItem` when
   `tab === "completed"`. You can delete one task at a time, or use
   **delete all** to clear every completed task in one click.
5. **Tick done** — checking a task's checkbox flips its `active` flag
   (`true` ⇄ `false`). `active: false` renders with a strikethrough via the
   `.task-item__text--done` class, and unchecking it restores the task.

State lives entirely in `App.jsx` (no backend/persistence) — refreshing the
page resets to the seed data in `INITIAL_TASKS`. If you want it to persist,
the natural next step is to sync `tasks` to `localStorage` with a `useEffect`.
