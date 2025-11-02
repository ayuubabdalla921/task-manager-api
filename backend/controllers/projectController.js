// backend/controllers/projectController.js

const Project = require('../models/ProjectModel');

// @desc    Get all projects
// @route   GET /api/projects
const getProjects = async (req, res) => {
  try {
    // Isticmaal .find({}) si aad u soo saarto dhammaan Project-yada
    const projects = await Project.find({}).sort({ createdAt: -1 }); 
    res.status(200).json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a new project
// @route   POST /api/projects
const createProject = async (req, res) => {
  try {
    // Xaqiiji in magaca Project-ga la soo diray
    if (!req.body.name) {
        return res.status(400).json({ message: 'Fadlan ku dar magaca Project-ga' });
    }
    const project = await Project.create(req.body);
    res.status(201).json(project);
  } catch (error) {
    // Error-ka unique-ga iyo validation-ka kale
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete a project
// @route   DELETE /api/projects/:id
const deleteProject = async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);

    if (!project) {
      return res.status(404).json({ message: 'Project-gan lama helin' });
    }

    res.status(200).json({ message: 'Project-ga si guul leh ayaa loo tirtiray' });
  } catch (error) {
    res.status(404).json({ message: 'Project-gan lama helin (ID aan sax ahayn)' });
  }
};

module.exports = {
  getProjects,
  createProject,
  deleteProject
  // Halkan waxaan ku dari karnaa Update hadhow haddii loo baahdo
};