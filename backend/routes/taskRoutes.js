// backend/routes/taskRoutes.js

const express = require('express');
const {
  getTasks,
  createTask,
  getTask,
  updateTask,
  deleteTask
} = require('../controllers/taskController');

const router = express.Router();

// GET all tasks iyo POST new task
router.route('/').get(getTasks).post(createTask);

// GET single task, PUT update task, iyo DELETE task
router.route('/:id').get(getTask).put(updateTask).delete(deleteTask);

module.exports = router;