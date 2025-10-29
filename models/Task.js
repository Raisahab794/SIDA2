class Task {
  constructor(title, description) {
    this.id = null; // Will be set by the data store
    this.title = title;
    this.description = description;
    this.completed = false;
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }
}

module.exports = Task;
