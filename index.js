require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const mongoose = require('mongoose');
const connectDB = require('./db');

const app = express();

// Connect to MongoDB
connectDB();
mongoose.connection.once('open', async () => {
  console.log('✅ Connected to DB:', mongoose.connection.name);
  console.log('✅ Host:', mongoose.connection.host);

  const collections = await mongoose.connection.db.listCollections().toArray();
  console.log('✅ Collections:', collections.map((c) => c.name).slice(0, 20));

  const count = await mongoose.connection.db.collection('movies').estimatedDocumentCount();
  console.log('✅ movies count:', count);
});


// Middleware
app.use(cors({ origin: 'http://localhost:3000' }));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.send('Server running.');
});

app.get('/sample_mflix/movies', async (req, res) => {
  try {
    // ✅ Usamos la DB ya conectada por mongoose
    const db = mongoose.connection.db;
    const movies = await db
      .collection('movies')
      .find({})
      .toArray();
    
    res.json(movies);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const port = process.env.PORT || 9000;
app.listen(port, () => console.log(`Server is running on port ${port}`));
