const express = require('express');
const mongoose = require('mongoose');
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
mongoose.connect('mongodb+srv://aarushiroy13_db_user:WmGDz7x51dGfpyNX@task-manager.vbqk0b0.mongodb.net/?appName=task-manager')
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
