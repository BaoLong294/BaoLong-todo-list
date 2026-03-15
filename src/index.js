import { loadData, saveData } from "./storage.js";
import { Task } from "./task.js";
import { Project } from "./project.js";
import { renderProjectList, renderProjectContent } from "./renderUI.js";
import {
  setProjects,
  setSelectedProjectId,
  getProjects,
  getSelectedProjectId,
  getSelectedProject,
  getState,
} from "./state.js";

let data = loadData();

if (!data) {
  const welcome = new Project("Welcome");

  const create = new Task({
    title: "Click Add task button to create task",
  });

  const check = new Task({
    title: "Tick the checkbox if you have completed the task",
  });

  welcome.addTask(create);
  welcome.addTask(check);

  setProjects([welcome]);
  setSelectedProjectId(welcome.id);

  saveData(getState());
  data = loadData();
}

setProjects(data.projects);
setSelectedProjectId(data.selectedProjectId);

renderProjectList(getProjects(), getSelectedProjectId());

const selectedProject = getSelectedProject();
if (selectedProject) {
  renderProjectContent(selectedProject);
}
