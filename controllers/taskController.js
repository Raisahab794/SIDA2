const Task = require('../models/Task');
const taskStore = require('../models/TaskStore');

// Get all tasks or filter by completion status
const getTasks = (req, res) => {
  try {
    const { status } = req.query;

    let tasks;
    if (status === 'completed') {
      tasks = taskStore.getCompletedTasks();
    } else if (status === 'incomplete') {
      tasks = taskStore.getIncompleteTasks();
    } else {
      tasks = taskStore.getAllTasks();
    }

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

// Get a single task by ID
const getTaskById = (req, res) => {
  try {
    const { id } = req.params;
    const task = taskStore.getTaskById(id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: `Task with ID ${id} not found`
      });
    }

    res.status(200).json({
      success: true,
      data: task
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

// Create a new task
const createTask = (req, res) => {
  try {
    const { title, description } = req.body;

    // Validation
    if (!title || title.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Title is required'
      });
    }

    const newTask = new Task(title, description || '');
    const savedTask = taskStore.addTask(newTask);

    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      data: savedTask
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

// Update a task
const updateTask = (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, completed } = req.body;

    // Check if task exists
    const existingTask = taskStore.getTaskById(id);
    if (!existingTask) {
      return res.status(404).json({
        success: false,
        message: `Task with ID ${id} not found`
      });
    }

    // Prepare updates
    const updates = {};
    if (title !== undefined) updates.title = title;
    if (description !== undefined) updates.description = description;
    if (completed !== undefined) updates.completed = completed;

    // Validate that at least one field is being updated
    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No fields to update'
      });
    }

    const updatedTask = taskStore.updateTask(id, updates);

    res.status(200).json({
      success: true,
      message: 'Task updated successfully',
      data: updatedTask
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

// Mark task as complete
const markTaskAsComplete = (req, res) => {
  try {
    const { id } = req.params;

    const existingTask = taskStore.getTaskById(id);
    if (!existingTask) {
      return res.status(404).json({
        success: false,
        message: `Task with ID ${id} not found`
      });
    }

    const updatedTask = taskStore.markAsComplete(id);

    res.status(200).json({
      success: true,
      message: 'Task marked as complete',
      data: updatedTask
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

// Mark task as incomplete
const markTaskAsIncomplete = (req, res) => {
  try {
    const { id } = req.params;

    const existingTask = taskStore.getTaskById(id);
    if (!existingTask) {
      return res.status(404).json({
        success: false,
        message: `Task with ID ${id} not found`
      });
    }

    const updatedTask = taskStore.markAsIncomplete(id);

    res.status(200).json({
      success: true,
      message: 'Task marked as incomplete',
      data: updatedTask
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

// Delete a task
const deleteTask = (req, res) => {
  try {
    const { id } = req.params;

    const deletedTask = taskStore.deleteTask(id);

    if (!deletedTask) {
      return res.status(404).json({
        success: false,
        message: `Task with ID ${id} not found`
      });
    }

    res.status(200).json({
      success: true,
      message: 'Task deleted successfully',
      data: deletedTask
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

module.exports = {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  markTaskAsComplete,
  markTaskAsIncomplete,
  deleteTask
};
