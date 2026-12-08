
async function loadStatistics() {
  const message = document.querySelector("#statistics-message");
  const totalElement = document.querySelector("#total-tasks");
  const completedElement = document.querySelector("#completed-tasks");
  const incompleteElement = document.querySelector("#incomplete-tasks");
  const rateElement = document.querySelector("#completion-rate");
  const categoryContainer = document.querySelector("#category-statistics");
  const refreshButton = document.querySelector("#refresh-statistics");

  refreshButton.disabled = true;
  message.textContent = "Loading statistics...";
  message.classList.remove("error");

  try {
    const configResponse = await fetch("./config.json");

    if (!configResponse.ok) {
      throw new Error("Could not load config.json");
    }

    const config = await configResponse.json();

    if (!config.supabaseUrl || !config.supabasePublishableKey) {
      throw new Error("Supabase configuration is incomplete.");
    }

    const baseUrl = config.supabaseUrl.replace(/\/+$/, "");

    const headers = {
      apikey: config.supabasePublishableKey
    };

    const taskTable = config.tableName || "tasks";
    const categoryTable = config.categoryTableName || "categories";

    const tasksUrl =
      `${baseUrl}/rest/v1/${encodeURIComponent(taskTable)}?select=id,completed,category_id`;

    const categoriesUrl =
      `${baseUrl}/rest/v1/${encodeURIComponent(categoryTable)}?select=*`;

    const [tasksResponse, categoriesResponse] = await Promise.all([
      fetch(tasksUrl, { headers }),
      fetch(categoriesUrl, { headers })
    ]);

    if (!tasksResponse.ok) {
      throw new Error(
        `Tasks request failed: ${tasksResponse.status} ${await tasksResponse.text()}`
      );
    }

    if (!categoriesResponse.ok) {
      throw new Error(
        `Categories request failed: ${categoriesResponse.status} ${await categoriesResponse.text()}`
      );
    }

    const [tasks, categories] = await Promise.all([
      tasksResponse.json(),
      categoriesResponse.json()
    ]);

    if (!Array.isArray(tasks) || !Array.isArray(categories)) {
      throw new Error("Unexpected data received from Supabase.");
    }

    const total = tasks.length;

    const completed = tasks.filter(
      task => task.completed === true
    ).length;

    const incomplete = total - completed;

    const rate = total === 0
      ? 0
      : Math.round((completed / total) * 100);

    totalElement.textContent = total;
    completedElement.textContent = completed;
    incompleteElement.textContent = incomplete;
    rateElement.textContent = `${rate}%`;

    categoryContainer.replaceChildren();

    if (categories.length === 0) {
      categoryContainer.textContent = "No categories available.";
    } else {
      categories.forEach(category => {
        const categoryTasks = tasks.filter(
          task => String(task.category_id) === String(category.id)
        );

        const categoryCompleted = categoryTasks.filter(
          task => task.completed === true
        ).length;

        const categoryIncomplete =
          categoryTasks.length - categoryCompleted;

        const categoryRate = categoryTasks.length === 0
          ? 0
          : Math.round(
              (categoryCompleted / categoryTasks.length) * 100
            );

        const card = document.createElement("div");
        card.className = "category-stat-card";

        const heading = document.createElement("div");
        heading.className = "category-stat-heading";

        const name = document.createElement("strong");
        name.textContent = category.name;

        const count = document.createElement("span");
        count.textContent =
          `${categoryTasks.length} tasks`;

        heading.append(name, count);

        const progressTrack = document.createElement("div");
        progressTrack.className = "progress-track";

        const progressBar = document.createElement("div");
        progressBar.className = "progress-bar";
        progressBar.style.width = `${categoryRate}%`;

        progressTrack.append(progressBar);

        const details = document.createElement("p");
        details.className = "category-stat-details";

        details.textContent =
          `${categoryCompleted} completed · ${categoryIncomplete} incomplete · ${categoryRate}%`;

        card.append(heading, progressTrack, details);

        categoryContainer.append(card);
      });
    }

    message.textContent = "Statistics loaded successfully.";

  } catch (error) {
    console.error("Statistics error:", error);

    message.textContent = `Error: ${error.message}`;
    message.classList.add("error");

  } finally {
    refreshButton.disabled = false;
  }
}

document
  .querySelector("#refresh-statistics")
  .addEventListener("click", loadStatistics);

loadStatistics();
