import { createID } from "./id.js";

export class Project {
  constructor(name) {
    this.name = name;
    this.id = createID();
    this.tasks = [];
  }

  addTask(task) {
    this.tasks.push(task);
  }
}
