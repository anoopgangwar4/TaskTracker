const express = require('express');
const router = express.Router();

const { getTasks, getTaskById, createTask, updateTask, deleteTask } = require('../controllers/taskController');
const { taskValidationRules, validateRequest } = require('../middleware/validateRequest');

// GET  /api/tasks        — list with filtering, search, pagination
// POST /api/tasks        — create new task
router
  .route('/')
  .get(getTasks)
  .post(taskValidationRules, validateRequest, createTask);

// GET    /api/tasks/:id  — get single task
// PUT    /api/tasks/:id  — update task
// DELETE /api/tasks/:id  — delete task
router
  .route('/:id')
  .get(getTaskById)
  .put(taskValidationRules, validateRequest, updateTask)
  .delete(deleteTask);

module.exports = router;
