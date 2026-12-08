
async function loadStatistics() {
  const message = document.querySelector("#statistics-message");
  const totalElement = document.querySelector("#total-tasks");
  const completedElement = document.querySelector("#completed-tasks");
  const incompleteElement = document.querySelector("#incomplete-tasks");
  const rateElement = document.querySelector("#completion-rate");
  const categoryContainer = document.querySelector("#category-statistics");

  try {
    message.textContent = "Loading statistics...";

    const configResponse = await fetch("./config.json");

    if (!configResponse.ok) {
      throw new Error("Could not load config.json");
    }

    const config = await configResponse.json();

    const headers = {
      apikey: config.supabasePublishableKey,
      Authorization: `Bearer ${config.supabasePublishableKey}`
    };

    const tasksUrl =
      `${config.supabaseUrl}/rest/v1/${config.tableName || "tasks"}?select=*`;

    const categoriesUrl =
      `${config.supabaseUrl}/rest/v1/${config.categoryTableName || "categories"}?select=*`;

    const [tasksResponse, categoriesResponse] = await Promise.all([
      fetch(tasksUrl, { headers }),
      fetch(categoriesUrl, { headers })
    ]);

    if (!tasksResponse.ok || !categoriesResponse.ok) {
      throw new Error("Could not retrieve data from Supabase.");
    }

    const [tasks, categories] = await Promise.all([
      tasksResponse.json(),
      categoriesResponse.json()
    ]);

    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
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
          task => task.completed
        ).length;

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
        count.textContent = `${categoryTasks.length} tasks`;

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
          `${categoryCompleted} completed · ${categoryTasks.length - categoryCompleted} incomplete · ${categoryRate}%`;

        card.append(heading, progressTrack, details);
        categoryContainer.append(card);
      });
    }

    message.textContent = "Statistics loaded successfully.";
  } catch (error) {
    console.error("Statistics error:", error);
    message.textContent = `Error: ${error.message}`;
    message.classList.add("error");
  }
}

document
  .querySelector("#refresh-statistics")
  .addEventListener("click", loadStatistics);

loadStatistics();
