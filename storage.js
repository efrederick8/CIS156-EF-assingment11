// Saves, loads, and clears the tasks using localStorage
export const STORAGE_KEY = "persistentStudyQueue_v1";

const DATA_VERSION = 1;

export function loadState(storage) {
  const saved = storage.getItem(STORAGE_KEY);

  if (saved === null) {
    return {
      tasks: [],
      preferences: { filter: "All" }
    };
  }

  try {
    const data = JSON.parse(saved);

    if (
      !data ||
      typeof data !== "object" ||
      data.version !== DATA_VERSION ||
      !Array.isArray(data.tasks) ||
      !data.preferences ||
      typeof data.preferences !== "object"
    ) {
      return {
        tasks: [],
        preferences: { filter: "All" }
      };
    }

    const tasks = data.tasks.filter(function(task) {
      return (
        task &&
        typeof task.id === "string" &&
        task.id.length > 0 &&
        typeof task.title === "string" &&
        task.title.trim() !== "" &&
        task.title.length <= 80 &&
        ["low", "medium", "high"].includes(task.priority) &&
        typeof task.completed === "boolean"
      );
    });

    let filter = data.preferences.filter;

    if (!["All", "Active", "Completed"].includes(filter)) {
      filter = "All";
    }

    return {
      tasks: tasks,
      preferences: { filter: filter }
    };

  } catch {
    return {
      tasks: [],
      preferences: { filter: "All" }
    };
  }
}

export function saveState(storage, state) {
  const data = {
    version: DATA_VERSION,
    tasks: state.tasks,
    preferences: state.preferences
  };

  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}

export function clearSavedState(storage) {
  try {
    storage.removeItem(STORAGE_KEY);
    return true;
  } catch {
    return false;
  }
}
