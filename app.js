
const config = {
  supabaseUrl: "",
  supabasePublishableKey: "",
  tableName: "tasks",
  categoryTableName: "categories"
};

const elements = {
  taskForm: document.querySelector("#task-form"),
  taskTitle: document.querySelector("#task-title"),
  taskDescription: document.querySelector("#task-description"),
  taskCategory: document.querySelector("#task-category"),
  taskSubmit: document.querySelector("#task-submit"),
  categoryForm: document.querySelector("#category-form"),
  newCategory: document.querySelector("#new-category"),
  categorySubmit: document.querySelector("#category-submit"),
  categoryFilter: document.querySelector("#category-filter"),
  statusFilter: document.querySelector("#status-filter"),
  taskList: document.querySelector("#task-list"),
  taskCount: document.querySelector("#task-count"),
  statusMessage: document.querySelector("#status-message"),
  editDialog: document.querySelector("#edit-dialog"),
  editForm: document.querySelector("#edit-form"),
  editTitle: document.querySelector("#edit-title"),
  editDescription: document.querySelector("#edit-description"),
  editCategory: document.querySelector("#edit-category")
};

let tasks = [];
let categories = [];
let editingTaskId = null;

function showMessage(message, isError = false) {
  elements.statusMessage.textContent = message;
  elements.statusMessage.classList.toggle("error", isError);
}

function apiUrl(table, query = "") {
  return `${config.supabaseUrl}/rest/v1/${table}${query}`;
}

async function request(table, query = "", options = {}) {
  const response = await fetch(apiUrl(table, query), {
    ...options,
    headers: {
      apikey: config.supabasePublishableKey,
      Authorization: `Bearer ${config.supabasePublishableKey}`,
      "Content-Type": "application/json",
      Prefer: "return=representation",
      ...options.headers
    }
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || `Request failed: ${response.status}`);
  }

  if (response.status === 204) return null;

  const text = await response.text();
  return text ? JSON.parse(text) : null;
}

function createOption(value, label) {
  const option = document.createElement("option");
  option.value = value;
  option.textContent = label;
  return option;
}

function populateCategorySelects() {
  elements.taskCategory.replaceChildren(
    createOption("", "Select a category")
  );

  elements.editCategory.replaceChildren(
    createOption("", "Select a category")
  );

  elements.categoryFilter.replaceChildren(
    createOption("", "All categories")
  );

  categories.forEach(category => {
    const option = createOption(category.id, category.name);
    elements.taskCategory.append(option.cloneNode(true));
    elements.editCategory.append(option.cloneNode(true));
    elements.categoryFilter.append(option.cloneNode(true));
  });
}

async function loadCategories() {
  categories = await request(
    config.categoryTableName,
    "?select=*&order=name.asc"
  );

  populateCategorySelects();
}

async function createCategory(event) {
  event.preventDefault();

  const name = elements.newCategory.value.trim();

  if (!name) {
    showMessage("Please enter a category name.", true);
    return;
  }

  try {
    elements.categorySubmit.disabled = true;

    await request(config.categoryTableName, "", {
      method: "POST",
      body: JSON.stringify({ name })
    });

    elements.categoryForm.reset();
    await loadCategories();
    showMessage("Category added successfully.");
  } catch (error) {
    showMessage(`Could not add category: ${error.message}`, true);
  } finally {
    elements.categorySubmit.disabled = false;
  }
}

function getCategoryName(task) {
  const relation = task.categories;

  if (Array.isArray(relation)) {
    return relation[0]?.name || "Uncategorized";
  }

  return relation?.name || "Uncategorized";
}

function renderTasks() {
  elements.taskList.replaceChildren();
  elements.taskCount.textContent = tasks.length;

  if (tasks.length === 0) {
    const empty = document.createElement("li");
    empty.className = "list-placeholder";
    empty.textContent = "No tasks found. Add a task to get started.";
    elements.taskList.append(empty);
    return;
  }

  tasks.forEach(task => {
    const item = document.createElement("li");
    item.className = "task-item";

    const main = document.createElement("div");
    main.className = "task-main";

    const content = document.createElement("div");
    content.className = "task-content";

    const title = document.createElement("h3");
    title.className = "task-title";
    title.textContent = task.title;

    const description = document.createElement("p");
    description.className = "task-description";
    description.textContent = task.description || "No description";

    const category = document.createElement("span");
    category.className = "task-category";
    category.textContent = getCategoryName(task);

    const status = document.createElement("span");
    status.className = "task-status";
    status.textContent = task.completed ? "Completed" : "Incomplete";

    if (task.completed) {
      item.classList.add("is-completed");
    }

    content.append(title, description, category, status);
    main.append(content);

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const completeButton = document.createElement("button");
    completeButton.className = "button button-secondary";
    completeButton.type = "button";
    completeButton.textContent = task.completed
      ? "Undo"
      : "Complete";
    completeButton.addEventListener("click", () => {
      updateTask(task.id, { completed: !task.completed });
    });

    const editButton = document.createElement("button");
    editButton.className = "edit-task";
    editButton.type = "button";
    editButton.textContent = "Edit";
    editButton.addEventListener("click", () => openEditDialog(task));

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-task";
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => deleteTask(task.id));

    actions.append(completeButton, editButton, deleteButton);
    item.append(main, actions);
    elements.taskList.append(item);
  });
}

async function loadTasks() {
  try {
    showMessage("Loading tasks...");

    const params = new URLSearchParams();
    params.set("select", "*,categories(name)");
    params.set("order", "id.desc");

    if (elements.categoryFilter.value) {
      params.set(
        "category_id",
        `eq.${elements.categoryFilter.value}`
      );
    }

    if (elements.statusFilter.value !== "") {
      params.set("completed", `eq.${elements.statusFilter.value}`);
    }

    tasks = await request(config.tableName, `?${params.toString()}`);

    renderTasks();
    showMessage(tasks.length ? "Tasks loaded successfully." : "No tasks to display.");
  } catch (error) {
    showMessage(`Could not load tasks: ${error.message}`, true);
  }
}

async function createTask(event) {
  event.preventDefault();

  const title = elements.taskTitle.value.trim();
  const description = elements.taskDescription.value.trim();
  const categoryId = elements.taskCategory.value;

  if (!title || !categoryId) {
    showMessage("Please enter a title and select a category.", true);
    return;
  }

  try {
    elements.taskSubmit.disabled = true;

    await request(config.tableName, "", {
      method: "POST",
      body: JSON.stringify({
        title,
        description,
        completed: false,
        category_id: Number(categoryId)
      })
    });

    elements.taskForm.reset();
    await loadTasks();
    showMessage("Task created successfully.");
  } catch (error) {
    showMessage(`Could not create task: ${error.message}`, true);
  } finally {
    elements.taskSubmit.disabled = false;
  }
}

async function updateTask(id, changes) {
  try {
    await request(
      config.tableName,
      `?id=eq.${encodeURIComponent(id)}`,
      {
        method: "PATCH",
        body: JSON.stringify(changes)
      }
    );

    await loadTasks();
    showMessage("Task updated successfully.");
  } catch (error) {
    showMessage(`Could not update task: ${error.message}`, true);
  }
}

async function deleteTask(id) {
  if (!confirm("Are you sure you want to delete this task?")) {
    return;
  }

  try {
    await request(
      config.tableName,
      `?id=eq.${encodeURIComponent(id)}`,
      { method: "DELETE" }
    );

    await loadTasks();
    showMessage("Task deleted successfully.");
  } catch (error) {
    showMessage(`Could not delete task: ${error.message}`, true);
  }
}

function openEditDialog(task) {
  editingTaskId = task.id;

  elements.editTitle.value = task.title;
  elements.editDescription.value = task.description || "";
  elements.editCategory.value = task.category_id;

  elements.editDialog.showModal();
}

async function saveEditedTask(event) {
  event.preventDefault();

  const title = elements.editTitle.value.trim();
  const description = elements.editDescription.value.trim();
  const categoryId = elements.editCategory.value;

  if (!title || !categoryId) {
    showMessage("Please enter a title and select a category.", true);
    return;
  }

  try {
    await updateTask(editingTaskId, {
      title,
      description,
      category_id: Number(categoryId)
    });

    elements.editDialog.close();
    editingTaskId = null;
  } catch (error) {
    showMessage(`Could not save changes: ${error.message}`, true);
  }
}

function closeEditDialog() {
  elements.editDialog.close();
  editingTaskId = null;
}

async function start() {
  try {
    const response = await fetch("./config.json");

    if (!response.ok) {
      throw new Error("Could not load config.json");
    }

    const savedConfig = await response.json();

    config.supabaseUrl = savedConfig.supabaseUrl;
    config.supabasePublishableKey = savedConfig.supabasePublishableKey;
    config.tableName = savedConfig.tableName || "tasks";
    config.categoryTableName = savedConfig.categoryTableName || "categories";

    if (!config.supabaseUrl || !config.supabasePublishableKey) {
      throw new Error("Supabase URL or publishable key is missing in config.json");
    }

    await loadCategories();
    await loadTasks();
  } catch (error) {
    showMessage(`Application error: ${error.message}`, true);
  }
}

elements.taskForm.addEventListener("submit", createTask);
elements.categoryForm.addEventListener("submit", createCategory);
elements.editForm.addEventListener("submit", saveEditedTask);

elements.categoryFilter.addEventListener("change", loadTasks);
elements.statusFilter.addEventListener("change", loadTasks);

document.querySelector(".dialog-close")
  .addEventListener("click", closeEditDialog);

document.querySelector(".dialog-cancel")
  .addEventListener("click", closeEditDialog);

start();
