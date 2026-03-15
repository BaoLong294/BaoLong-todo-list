import { getRelativeDate } from "./date.js";

export function addTaskModal(onAddTask) {
  const addTaskSidebarButton = document.querySelector(".sidebar-item.add-task");
  const addTaskPopup = document.querySelector(".add-task-popup");
  const taskTitle = document.querySelector("#task-title");
  const taskDescription = document.querySelector("#task-description");
  const dateDisplay = document.querySelector(".date-display");
  const dateInput = document.querySelector(".date-input");
  const prioritySelect = document.querySelector(".task-priority");
  const cancelButton = document.querySelector(".cancel-button");
  const addTaskButton = document.querySelector(".add-task-button");

  function open() {
    addTaskPopup.classList.add("active");
  }

  function close() {
    addTaskPopup.reset();

    dateDisplay.textContent = "Date";
    prioritySelect.value = "";
    addTaskButton.disabled = true;

    addTaskPopup.classList.remove("active");
  }

  addTaskSidebarButton.addEventListener("click", open);

  taskTitle.addEventListener("input", () => {
    const isEmpty = taskTitle.value.trim().length === 0;
    addTaskButton.disabled = isEmpty;
  });

  addTaskPopup.addEventListener("submit", (e) => {
    e.preventDefault();

    const data = {
      title: taskTitle.value,
      description: taskDescription.value,
      date: dateInput.value,
      priority: prioritySelect.value,
    };

    onAddTask(data);
    close();
  });

  cancelButton.addEventListener("click", close);

  return { open, close };
}

export function displaySelectedDate() {
  const dateDisplay = document.querySelector(".date-display");
  const dateInput = document.querySelector(".date-input");

  dateInput.addEventListener("change", () => {
    const selectedDate = dateInput.value;
    dateDisplay.textContent = getRelativeDate(selectedDate);
  });
}

export function addProjectModal(onAddProject) {
  const sidebar = document.querySelector(".sidebar");
  const addProjectBtn = document.querySelector(".add-project");
  const addProjectPopup = document.querySelector(".add-project-popup");
  const projectName = document.querySelector("#project-name");
  const cancelBtn = document.querySelector(".add-project-cancel");
  const submitBtn = document.querySelector(".add-project-submit");

  function open() {
    addProjectPopup.classList.add("active");
  }

  function close() {
    addProjectPopup.reset();
    submitBtn.disabled = true;
    addProjectPopup.classList.remove("active");
  }

  projectName.addEventListener("input", () => {
    const isEmpty = projectName.value.trim().length === 0;
    submitBtn.disabled = isEmpty;
  });

  sidebar.addEventListener("click", (e) => {
    if (e.target.closest(".add-project")) open();
  });

  addProjectPopup.addEventListener("submit", (e) => {
    e.preventDefault();
    onAddProject(projectName.value.trim());
    close();
  });

  cancelBtn.addEventListener("click", close);

  return { open, close };
}

export function renderProjectList(
  projects,
  selectedProjectId,
  onProjectSelect,
) {
  const sidebarProject = document.querySelector(".sidebar-project");

  sidebarProject.innerHTML = `
    <li class="sidebar-project-header">
        <p class="project-title">My Projects</p>
        <button class="add-project">+</button>
    </li>
  `;

  projects.forEach((project) => {
    const projectItem = document.createElement("li");
    projectItem.classList.add("project-item");

    projectItem.dataset.projectId = project.id;
    if (project.id === selectedProjectId) {
      projectItem.classList.add("selected");
    }

    projectItem.innerHTML = `
      <button>
        <!--       
           <svg>
                <use href="./assets/icons.svg#hashtag-icon"></use>
              </svg>       
            -->
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
              <path stroke-linecap="round" stroke-linejoin="round" d="M5.25 8.25h15m-16.5 7.5h15m-1.8-13.5-3.9 19.5m-2.1-19.5-3.9 19.5" />
            </svg>
            <span>${project.name}</span>
      </button>
    `;

    projectItem.addEventListener("click", () => onProjectSelect(project.id));

    sidebarProject.appendChild(projectItem);
  });
}

export function renderProjectContent(project) {
  if (!project) return;

  const contentWrapper = document.querySelector(".content-wrapper");

  contentWrapper.innerHTML = "";

  const header = document.createElement("h1");
  header.classList.add("content-project-header");
  header.textContent = project.name;

  const taskList = document.createElement("ul");
  taskList.classList.add("project-task-list");

  project.tasks.forEach((task) => {
    const projectTask = document.createElement("li");
    projectTask.classList.add("project-task");

    projectTask.innerHTML = `
      <p>${task.title}</p>
    `;

    taskList.appendChild(projectTask);
  });

  contentWrapper.append(header, taskList);
}
