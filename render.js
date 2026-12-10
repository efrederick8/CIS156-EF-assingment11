// Displays the tasks on the webpage
import { getVisibleTasks } from "./domain.js";

export function render(state, documentRef) {
  const list = documentRef.querySelector("#task-list");
  const message = documentRef.querySelector("#message");
  const filterSelect = documentRef.querySelector("#filter-select");

  list.innerHTML = "";

  filterSelect.value = state.preferences.filter;

  const visibleTasks = getVisibleTasks(
    state.tasks,
    state.preferences.filter
  );

  if (visibleTasks.length === 0) {
    const emptyItem = documentRef.createElement("li");

    if (state.tasks.length === 0) {
      emptyItem.textContent =
        "No tasks yet. Add a task to get started.";
    } else {
      emptyItem.textContent =
        "No tasks match this filter.";
    }

    list.appendChild(emptyItem);
  }

  visibleTasks.forEach(function(task) {
    const item = documentRef.createElement("li");

    item.className = task.completed
      ? "task completed"
      : "task";

    item.dataset.id = task.id;

    const toggle = documentRef.createElement("button");
    toggle.type = "button";
    toggle.dataset.action = "toggle";
    toggle.textContent = task.completed ? "Undo" : "Complete";

    const title = documentRef.createElement("span");
    title.textContent = task.title;

    const priority = documentRef.createElement("small");
    priority.className = "priority";
    priority.textContent = task.priority;

    const remove = documentRef.createElement("button");
    remove.type = "button";
    remove.dataset.action = "remove";
    remove.textContent = "Remove";

    item.append(toggle, title, priority, remove);

    list.appendChild(item);
  });

  message.textContent = state.message || "";
}
