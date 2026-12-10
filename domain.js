// Handles the task logic
export function createTask(title, priority, id) {
  const cleanTitle = title.trim();

  if (cleanTitle === "") {
    return { error: "Enter a task name." };
  }

  if (cleanTitle.length > 80) {
    return { error: "Task name is too long." };
  }

  if (!["low", "medium", "high"].includes(priority)) {
    return { error: "Choose a valid priority." };
  }

  return {
    task: {
      id: id,
      title: cleanTitle,
      priority: priority,
      completed: false
    }
  };
}

export function toggleTask(tasks, id) {
  return tasks.map(function(task) {
    if (task.id === id) {
      return {
        ...task,
        completed: !task.completed
      };
    }

    return task;
  });
}

export function removeTask(tasks, id) {
  return tasks.filter(function(task) {
    return task.id !== id;
  });
}

export function getVisibleTasks(tasks, filter) {
  if (filter === "Active") {
    return tasks.filter(function(task) {
      return !task.completed;
    });
  }

  if (filter === "Completed") {
    return tasks.filter(function(task) {
      return task.completed;
    });
  }

  return tasks;
}
