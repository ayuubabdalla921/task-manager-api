// backend/models/ProjectModel.js

const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Fadlan ku dar magaca Project-ga'],
    unique: true, // Magac Project kasta waa inuu gaar noqdaa
    trim: true,
  },
  description: {
    type: String,
    required: false,
  },
  // Waxaan iska daynay User-ka hadda, laakiin hadhow waxaan ku dari doonaa:
  // user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, {
  timestamps: true // Waqtiga la abuuray iyo la cusboonaysiiyay
});

module.exports = mongoose.model('Project', ProjectSchema);