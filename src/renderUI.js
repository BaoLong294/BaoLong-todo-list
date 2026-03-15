import { getRelativeDate } from "./date.js";

export function sidebarNavigation(onViewChange) {
  const sidebarList = document.querySelector(".sidebar-list");

  sidebarList.addEventListener("click", (e) => {
    const item = e.target.closest(".sidebar-item[data-view]");

    if (!item) return;

    onViewChange(item.dataset.view);
  });
}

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

  document.addEventListener("click", (e) => {
    if (!addTaskPopup.classList.contains("active")) return;

    const isInside = addTaskPopup.contains(e.target);
    const isAddTaskBtn = e.target.closest(".sidebar-item.add-task");

    if (!isInside && !isAddTaskBtn) close();
  });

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

  document.addEventListener("click", (e) => {
    if (!addProjectPopup.classList.contains("active")) return;

    const isInside = addProjectPopup.contains(e.target);
    const isAddProjectBtn = e.target.closest(".add-project");

    if (!isInside && !isAddProjectBtn) close();
  });

  return { open, close };
}

export function renderSidebarTabs(currentView) {
  const tabs = document.querySelectorAll(".sidebar-item[data-view]");

  tabs.forEach((tab) => {
    tab.classList.toggle("selected", tab.dataset.view === currentView);
  });
}

export function renderProjectList(
  projects,
  selectedProjectId,
  onProjectSelect,
  onProjectDelete,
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
         <svg>
            <use href="#hashtag-icon"></use>
         </svg>
         <span>${project.name}</span>
         <div class="delete-project">     
	         <svg>
             <use href="#delete-icon"></use>
	         </svg> 
         </div>
      </button>
    `;

    projectItem.addEventListener("click", () => onProjectSelect(project.id));

    const deleteBtn = projectItem.querySelector(".delete-project");
    deleteBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      onProjectDelete(project.id);
    });

    sidebarProject.appendChild(projectItem);
  });
}

export function renderProjectContent(
  data,
  onTaskToggle,
  showProjectName = false,
) {
  if (!data) return;

  const contentWrapper = document.querySelector(".content-wrapper");
  contentWrapper.innerHTML = "";

  const header = document.createElement("h1");
  header.classList.add("content-project-header");
  header.textContent = data.name;

  const taskList = document.createElement("ul");
  taskList.classList.add("project-task-list");

  data.tasks.forEach((task) => {
    const projectTask = document.createElement("li");
    projectTask.classList.add("project-task");
    projectTask.dataset.taskId = task.id;

    const isChecked = task.completed ? "checked" : "";

    projectTask.innerHTML = `
        <label>
          <input type="checkbox" class="task-checkbox" ${isChecked}>
          <span class="checkmark"></span>
        </label>
        
        <button type="button" class="task-title">
          ${task.title}
        </button>
        
        ${
          showProjectName
            ? `<span class="task-project-name"> ${task.projectName} #</span>`
            : ""
        }
    `;

    taskList.appendChild(projectTask);
  });

  contentWrapper.append(header, taskList);
}

export function taskInforPopup(task) {
  const popup = document.querySelector(".task-infor-popup");
  popup.classList.add("active");

  const projectName = popup.querySelector(".task-infor-project-name p");
  const title = popup.querySelector(".task-infor-title");
  const description = popup.querySelector(".task-infor-description");
  const date = popup.querySelector(".task-infor-date");
  const priority = popup.querySelector(".task-infor-priority");

  projectName.textContent = task.projectName;
  title.textContent = task.title;
  description.textContent = task.description.trim()
    ? task.description
    : "No description";
  date.textContent = task.date || "No date";
  priority.textContent = task.priority || "Priority 4";
}

export function bindTaskPopupEvents() {
  const popup = document.querySelector(".task-infor-popup");
  const closeBtn = popup.querySelector(".task-infor-close");

  popup.addEventListener("click", (e) => {
    if (e.target === popup) popup.classList.remove("active");
  });

  closeBtn.addEventListener("click", () => {
    popup.classList.remove("active");
  });
}

export function bindTaskEvents(onTaskToggle, onTaskTitleClick) {
  const contentWrapper = document.querySelector(".content-wrapper");

  contentWrapper.addEventListener("change", (e) => {
    if (!e.target.matches(".task-checkbox")) return;

    const item = e.target.closest(".project-task");
    if (!item) return;

    onTaskToggle(item.dataset.taskId);
  });

  contentWrapper.addEventListener("click", (e) => {
    const title = e.target.closest(".task-title");
    if (!title) return;

    const item = title.closest(".project-task");
    if (!item) return;

    onTaskTitleClick(item.dataset.taskId);
  });
}
