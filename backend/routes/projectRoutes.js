// backend/routes/projectRoutes.js

const express = require('express');
const {
  getProjects,
  createProject,
  deleteProject
} = require('../controllers/projectController');

const router = express.Router();

// GET all projects iyo POST new project
router.route('/').get(getProjects).post(createProject);

// DELETE project by ID
router.route('/:id').delete(deleteProject);

module.exports = router;