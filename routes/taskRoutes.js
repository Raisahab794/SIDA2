const express = require('express');
const router = express.Router();
const {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  markTaskAsComplete,
  markTaskAsIncomplete,
  deleteTask
} = require('../controllers/taskController');

// GET /api/tasks - Get all tasks (supports ?status=completed or ?status=incomplete)
router.get('/', getTasks);

// GET /api/tasks/:id - Get a single task by ID
router.get('/:id', getTaskById);

// POST /api/tasks - Create a new task
router.post('/', createTask);

// PUT /api/tasks/:id - Update a task (title, description, or completed status)
router.put('/:id', updateTask);

// PATCH /api/tasks/:id/complete - Mark a task as complete
router.patch('/:id/complete', markTaskAsComplete);

// PATCH /api/tasks/:id/incomplete - Mark a task as incomplete
router.patch('/:id/incomplete', markTaskAsIncomplete);

// DELETE /api/tasks/:id - Delete a task
router.delete('/:id', deleteTask);

module.exports = router;
