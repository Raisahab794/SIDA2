// In-memory data store for tasks
class TaskStore {
  constructor() {
    this.tasks = [];
    this.currentId = 1;
  }

  // Generate next ID
  getNextId() {
    return this.currentId++;
  }

  // Add a task
  addTask(task) {
    task.id = this.getNextId();
    this.tasks.push(task);
    return task;
  }

  // Get all tasks
  getAllTasks() {
    return this.tasks;
  }

  // Get completed tasks only
  getCompletedTasks() {
    return this.tasks.filter(task => task.completed === true);
  }

  // Get incomplete tasks only
  getIncompleteTasks() {
    return this.tasks.filter(task => task.completed === false);
  }

  // Get task by ID
  getTaskById(id) {
    return this.tasks.find(task => task.id === parseInt(id));
  }

  // Update a task
  updateTask(id, updates) {
    const taskIndex = this.tasks.findIndex(task => task.id === parseInt(id));
    if (taskIndex === -1) {
      return null;
    }

    const task = this.tasks[taskIndex];
    
    // Update allowed fields
    if (updates.title !== undefined) task.title = updates.title;
    if (updates.description !== undefined) task.description = updates.description;
    if (updates.completed !== undefined) task.completed = updates.completed;
    
    task.updatedAt = new Date();
    
    return task;
  }

  // Delete a task
  deleteTask(id) {
    const taskIndex = this.tasks.findIndex(task => task.id === parseInt(id));
    if (taskIndex === -1) {
      return null;
    }

    const deletedTask = this.tasks.splice(taskIndex, 1);
    return deletedTask[0];
  }

  // Mark task as complete
  markAsComplete(id) {
    return this.updateTask(id, { completed: true });
  }

  // Mark task as incomplete
  markAsIncomplete(id) {
    return this.updateTask(id, { completed: false });
  }
}

// Create a singleton instance
const taskStore = new TaskStore();

module.exports = taskStore;
