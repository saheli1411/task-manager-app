require('dotenv').config()
console.log("ENV LOADED:", process.env)
console.log("MONGO_URI:", process.env.MONGO_URI)
const express = require('express');
const mongoose = require('mongoose');
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("❌ MongoDB error:", err));
const cors = require('cors');
const app = express();
const taskRoutes = require('./routes/taskRoutes');

app.use(cors());
app.use(express.json());
app.use('/api/tasks', taskRoutes);

app.get('/', (req, res) => {
  res.send('Task Manager API Running');
});

const PORT = 5000;
mongoose.connect('mongodb+srv://taskuser:task123@task-manager.vbqk0b0.mongodb.net/task-manager')
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
