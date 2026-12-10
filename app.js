// Connects the other three modules and handles the buttons, form, and filters
import {
  createTask,
  toggleTask,
  removeTask
} from "./domain.js";

import {
  loadState,
  saveState,
  clearSavedState
} from "./storage.js";

import { render } from "./render.js";

export function startApp({
  documentRef = document,
  storage = localStorage
} = {}) {

  const form = documentRef.querySelector("#task-form");
  const taskInput = documentRef.querySelector("#task-input");
  const priorityInput = documentRef.querySelector("#priority-input");
  const filterSelect = documentRef.querySelector("#filter-select");
  const taskList = documentRef.querySelector("#task-list");
  const clearButton = documentRef.querySelector("#clear-data");

  let state = loadState(storage);

  function update(nextState) {
    state = nextState;

    const saved = saveState(storage, state);

    if (!saved) {
      state = {
        ...state,
        message: "Could not save data."
      };
    }

    render(state, documentRef);
  }

  render(state, documentRef);



  form.addEventListener("submit", function(event) {
    event.preventDefault();

    const id = Date.now().toString();

    const result = createTask(
      taskInput.value,
      priorityInput.value,
      id
    );

    if (result.error) {
      state = {
        ...state,
        message: result.error
      };

      render(state, documentRef);
      return;
    }

    update({
      ...state,
      tasks: [...state.tasks, result.task],
      message: "Task added."
    });

    taskInput.value = "";
  });



  filterSelect.addEventListener("change", function() {
    update({
      ...state,
      preferences: {
        ...state.preferences,
        filter: filterSelect.value
      },
      message: ""
    });
  });




  taskList.addEventListener("click", function(event) {
    const button = event.target.closest("button");

    if (!button) {
      return;
    }

    const item = button.closest("li");

    if (!item || !item.dataset.id) {
      return;
    }

    const id = item.dataset.id;

    if (button.dataset.action === "toggle") {
      update({
        ...state,
        tasks: toggleTask(state.tasks, id),
        message: ""
      });
    }

    if (button.dataset.action === "remove") {
      update({
        ...state,
        tasks: removeTask(state.tasks, id),
        message: "Task removed."
      });
    }
  });



  clearButton.addEventListener("click", function() {
    clearSavedState(storage);

    state = {
      tasks: [],
      preferences: { filter: "All" },
      message: "Saved data cleared."
    };

    render(state, documentRef);
  });
}

startApp();
