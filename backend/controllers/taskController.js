// backend/controllers/taskController.js

const Task = require('../models/TaskModel');

// @desc    Get all tasks
// @route   GET /api/tasks
// @access  Public (Haddii aanan authentication ku darin)
const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({})
      // 🆕 NEW: Isticmaal .populate() si aad u soo qaadato magaca Project-ga
      .populate('project', 'name') // Soo saar field-ka 'project' oo kaliya 'name' ka soo qaad
      .sort({ createdAt: -1 }); 
      
    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a new task
// @route   POST /api/tasks
const createTask = async (req, res) => {
  try {
    const task = await Task.create(req.body);
    res.status(201).json(task);
  } catch (error) {
    // Validation Errors
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get a single task
// @route   GET /api/tasks/:id
const getTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: 'Hawshan lama helin' });
    }

    res.status(200).json(task);
  } catch (error) {
    res.status(404).json({ message: 'Hawshan lama helin (ID aan sax ahayn)' });
  }
};

// @desc    Update a task
// @route   PUT /api/tasks/:id
const updateTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true } // 'new: true' wuxuu soo celinayaa hawsha la cusboonaysiiyay
    );

    if (!task) {
      return res.status(404).json({ message: 'Hawshan lama helin' });
    }

    res.status(200).json(task);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      return res.status(404).json({ message: 'Hawshan lama helin' });
    }

    res.status(200).json({ message: 'Hawsha si guul leh ayaa loo tirtiray' });
  } catch (error) {
    res.status(404).json({ message: 'Hawshan lama helin (ID aan sax ahayn)' });
  }
};

module.exports = {
  getTasks,
  createTask,
  getTask,
  updateTask,
  deleteTask
};