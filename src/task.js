import { createID } from "./id.js";

export class Task {
  constructor({
    title,
    description = "",
    date = "",
    priority = "Priority 4",
    projectName = "",
  }) {
    if (!title) throw new Error("Title is required");

    this.id = createID();
    this.title = title;
    this.description = description;
    this.date = date;
    this.priority = priority;
    this.projectName = projectName;
    this.completed = false;
  }

  toggleStatus() {
    this.completed = !this.completed;
  }
}
