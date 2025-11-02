// backend/models/TaskModel.js

const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Fadlan ku dar magaca hawsha (Task Title)'],
    trim: true,
    maxlength: [100, 'Magaca hawshu wuxuu ka badnaan karaa 100 xaraf'],
  },
  description: {
    type: String,
    required: false, // Sharaxaaddu maaha mid qasab ah
  },
  status: {
    type: String,
    enum: ['Pending', 'In Progress', 'Completed'], // Wuxuu ku kooban yahay doorashooyinkan
    default: 'Pending',
  },
  priority: {
    type: String,
    enum: ['Low', 'Medium', 'High'],
    default: 'Medium',
  },
  project: {
    type: mongoose.Schema.Types.ObjectId, // Nooca xogta waa object ID
    ref: 'Project', // Wuxuu la xiriiraa model-ka 'Project'
    required: [true, 'Fadlan dooro Project-ga hawshu hoos timaado'],
  },
  // Hadda user ma samaynayno, laakiin hadhow haddii aan user ku darno, waa waxa ugu horreeya ee aan ku dari lahayn.
}, {
  timestamps: true // Tani waxay si toos ah u daraysaa 'createdAt' iyo 'updatedAt'
});

module.exports = mongoose.model('Task', TaskSchema);