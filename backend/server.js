// backend/server.js

const express = require('express');
const dotenv = require('dotenv');
const cors=require('cors');
const connectDB = require('./config/db');
const taskRoutes = require('./routes/taskRoutes');
const projectRoutes = require('./routes/projectRoutes');




// Connect to MongoDB



// Configure environmental variables from .env file
dotenv.config();
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(cors()); // Allows us to get data from request body

// Simple Route Test
app.get('/', (req, res) => {
  res.send('Task Manager API Running...');
});

// Use Routes
app.use('/api/tasks', taskRoutes);
app.use('/api/projects', projectRoutes);

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});