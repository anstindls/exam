const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// connect to MongoDB
const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/todooo';
mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connection established'))
  .catch(err => console.error('MongoDB connection error:', err));

// routes
const todosRouter = require('./routes/todos');
app.use('/api/todos', todosRouter);

app.get('/', (req, res) => {
  res.send('Todo backend is running');
});

app.listen(port, () => {
  console.log(`Server is listening on port ${port}`);
});